'use strict';
/**
 * Recordings live in S3-compatible object storage, in as many buckets as the
 * free tiers require: Cloudflare R2 and any number of others (Backblaze B2,
 * Tigris, Supabase Storage, Neon, MinIO …). Requests are signed with AWS
 * Signature V4. No SDK: the signer is ~80 lines and is checked against the
 * published AWS test vectors in scripts/verify-cloud.js.
 *
 * Each object's key says where it is: "b2:u/…" is in the store named b2, a key
 * without a name in R2 (every recording made before there were several). New
 * recordings go to STORAGE_PRIMARY; the others stay readable where they are,
 * so a store is changed or added by configuration alone.
 *
 * Env, R2:          R2_ACCOUNT_ID (or R2_ENDPOINT), R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
 * Env, a store b2:  STORAGE_B2_ENDPOINT, STORAGE_B2_BUCKET, STORAGE_B2_ACCESS_KEY_ID,
 *                   STORAGE_B2_SECRET_ACCESS_KEY (STORAGE_B2_REGION when the endpoint does not tell it)
 *                   STORAGE_PRIMARY=b2 sends new recordings there (default: r2)
 */
const crypto = require('crypto');

const hmac = (key, data) => crypto.createHmac('sha256', key).update(data, 'utf8').digest();
const sha256hex = (data) => crypto.createHash('sha256').update(data).digest('hex');

/** RFC 3986 encoding as S3 expects it; '/' is kept when encoding a key path. */
function uriEncode(str, keepSlash) {
  let out = '';
  for (const ch of Buffer.from(String(str), 'utf8')) {
    const c = String.fromCharCode(ch);
    if ((ch >= 0x41 && ch <= 0x5a) || (ch >= 0x61 && ch <= 0x7a) || (ch >= 0x30 && ch <= 0x39) || '-_.~'.includes(c)) out += c;
    else if (keepSlash && c === '/') out += c;
    else out += '%' + ch.toString(16).toUpperCase().padStart(2, '0');
  }
  return out;
}

function amzDate(d) {
  return d.toISOString().replace(/[:-]/g, '').replace(/\.\d{3}/, '');
}

function signingKey(secret, date, region, service) {
  return hmac(hmac(hmac(hmac('AWS4' + secret, date), region), service), 'aws4_request');
}

function canonicalQuery(params) {
  return Object.keys(params).sort().map((k) => `${uriEncode(k)}=${uriEncode(params[k])}`).join('&');
}

/**
 * Presigned URL (query-string auth). Only `host` is signed, so the uploader may
 * send any Content-Type; the payload is UNSIGNED-PAYLOAD.
 */
function presign({ method, host, path, accessKeyId, secretAccessKey, region = 'auto', service = 's3', expires = 900, now = new Date(), extraQuery = {} }) {
  const t = amzDate(now);
  const date = t.slice(0, 8);
  const scope = `${date}/${region}/${service}/aws4_request`;
  const q = Object.assign({}, extraQuery, {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${accessKeyId}/${scope}`,
    'X-Amz-Date': t,
    'X-Amz-Expires': String(expires),
    'X-Amz-SignedHeaders': 'host'
  });
  const cq = canonicalQuery(q);
  const canonical = [method, uriEncode(path, true), cq, `host:${host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const toSign = ['AWS4-HMAC-SHA256', t, scope, sha256hex(canonical)].join('\n');
  const sig = hmac(signingKey(secretAccessKey, date, region, service), toSign).toString('hex');
  return `https://${host}${uriEncode(path, true)}?${cq}&X-Amz-Signature=${sig}`;
}

/** Header-auth signature; returns the headers to send (including Authorization). */
function signHeaders({ method, host, path, query = {}, headers = {}, payloadHash, accessKeyId, secretAccessKey, region = 'auto', service = 's3', now = new Date() }) {
  const t = amzDate(now);
  const date = t.slice(0, 8);
  const scope = `${date}/${region}/${service}/aws4_request`;
  const h = { host, 'x-amz-date': t, 'x-amz-content-sha256': payloadHash };
  for (const [k, v] of Object.entries(headers)) h[k.toLowerCase()] = String(v).trim();
  const names = Object.keys(h).sort();
  const canonicalHeaders = names.map((k) => `${k}:${h[k]}\n`).join('');
  const signed = names.join(';');
  const canonical = [method, uriEncode(path, true), canonicalQuery(query), canonicalHeaders, signed, payloadHash].join('\n');
  const toSign = ['AWS4-HMAC-SHA256', t, scope, sha256hex(canonical)].join('\n');
  const sig = hmac(signingKey(secretAccessKey, date, region, service), toSign).toString('hex');
  const out = Object.assign({}, h);
  delete out.host;
  out.authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signed}, Signature=${sig}`;
  return out;
}

const DEFAULT_STORE = 'r2';
const STORE_RE = /^[a-z][a-z0-9]{0,15}$/;

/** A store's endpoint, bucket and keys, or null when it is not configured. */
function config(store = DEFAULT_STORE) {
  if (!STORE_RE.test(store)) return null;
  const e = process.env, P = store === DEFAULT_STORE ? 'R2_' : `STORAGE_${store.toUpperCase()}_`;
  const endpoint = e[P + 'ENDPOINT'] || (store === DEFAULT_STORE && e.R2_ACCOUNT_ID ? `https://${e.R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : '');
  const accessKeyId = e[P + 'ACCESS_KEY_ID'], secretAccessKey = e[P + 'SECRET_ACCESS_KEY'], bucket = e[P + 'BUCKET'];
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) return null;
  const url = new URL(endpoint);
  // Backblaze's endpoint names its region (s3.eu-central-003.backblazeb2.com); R2 and Tigris take "auto".
  const named = /^s3\.([a-z0-9-]+)\.(?:backblazeb2|amazonaws)\.com$/.exec(url.hostname);
  return { store, host: url.host, base: url.pathname.replace(/\/+$/, ''), bucket, accessKeyId, secretAccessKey, region: e[P + 'REGION'] || (named ? named[1] : 'auto') };
}

/** Where new recordings go. */
const primary = () => (process.env.STORAGE_PRIMARY || DEFAULT_STORE).toLowerCase();
const newKey = (path) => (primary() === DEFAULT_STORE ? path : `${primary()}:${path}`);

/** The store and the path of an object key. */
function locate(key) {
  const m = /^([a-z][a-z0-9]{0,15}):(.*)$/s.exec(key), store = m ? m[1] : DEFAULT_STORE;
  const cfg = config(store);
  if (!cfg) throw new Error(`Object storage "${store}" is not configured`);
  return { cfg, path: `${cfg.base}/${cfg.bucket}/${m ? m[2] : key}` };
}
const auth = (cfg) => ({ host: cfg.host, accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey, region: cfg.region });

function presignPut(key, expires = 900) {
  const { cfg, path } = locate(key);
  return presign({ method: 'PUT', path, expires, ...auth(cfg) });
}

function presignGet(key, expires = 900, filename) {
  const { cfg, path } = locate(key);
  const extraQuery = filename ? { 'response-content-disposition': `inline; filename="${filename.replace(/[^A-Za-z0-9._-]/g, '_')}"` } : {};
  return presign({ method: 'GET', path, expires, extraQuery, ...auth(cfg) });
}

async function request(method, key, { body, contentType } = {}) {
  const { cfg, path } = locate(key);
  const payloadHash = body ? sha256hex(body) : sha256hex('');
  const headers = contentType ? { 'content-type': contentType } : {};
  const signed = signHeaders({ method, path, headers, payloadHash, ...auth(cfg) });
  return fetch(`https://${cfg.host}${uriEncode(path, true)}`, { method, headers: signed, body });
}

/** Objects and bytes held by a store (every page of ListObjectsV2). */
async function usage(store) {
  const cfg = config(store);
  if (!cfg) throw new Error(`Object storage "${store}" is not configured`);
  const path = `${cfg.base}/${cfg.bucket}`;
  let objects = 0, bytes = 0, token = '';
  do {
    const query = { 'list-type': '2', ...(token ? { 'continuation-token': token } : {}) };
    const signed = signHeaders({ method: 'GET', path, query, payloadHash: sha256hex(''), ...auth(cfg) });
    const r = await fetch(`https://${cfg.host}${uriEncode(path, true)}?${canonicalQuery(query)}`, { headers: signed });
    const xml = await r.text();
    if (!r.ok) throw new Error(`Storage LIST ${r.status}: ${xml.slice(0, 200)}`);
    for (const m of xml.matchAll(/<Size>(\d+)<\/Size>/g)) { objects++; bytes += Number(m[1]); }
    token = (/<NextContinuationToken>([^<]+)</.exec(xml) || [])[1] || '';
  } while (token);
  return { objects, bytes };
}

/** Returns {size, contentType, etag} or null when the object does not exist. */
async function head(key) {
  const r = await request('HEAD', key);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Storage HEAD ${r.status}`);
  return { size: Number(r.headers.get('content-length')), contentType: r.headers.get('content-type'), etag: r.headers.get('etag') };
}

async function put(key, body, contentType) {
  const r = await request('PUT', key, { body, contentType });
  if (!r.ok) throw new Error(`Storage PUT ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

async function get(key) {
  const r = await request('GET', key);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Storage GET ${r.status}`);
  return { body: Buffer.from(await r.arrayBuffer()), contentType: r.headers.get('content-type') };
}

async function del(key) {
  const r = await request('DELETE', key);
  if (!r.ok && r.status !== 404) throw new Error(`Storage DELETE ${r.status}`);
}

/** The names of the configured stores. */
const stores = () => [DEFAULT_STORE, ...Object.keys(process.env).map((k) => (/^STORAGE_([A-Z][A-Z0-9]{0,15})_ENDPOINT$/.exec(k) || [])[1]).filter(Boolean).map((x) => x.toLowerCase())]
  .filter((x, i, a) => a.indexOf(x) === i && config(x));

module.exports = { presign, signHeaders, uriEncode, config, stores, primary, newKey, presignPut, presignGet, head, put, get, del, usage, configured: () => Boolean(config(primary())) };
