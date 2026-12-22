# DELF B2 五十日课程独立审核报告

审核范围：/home/user/delf50-web/course/b2/days/01–50 全部 2365 项（题目与写作任务），逐项独立作答、逐项判定，无抽样、未使用子代理，未修改源数据。逐项台账见 `ledger/DD.tsv`；`node coverage.cjs` 结果：2365 entries expected, 0 missing, 0 malformed。

## 1. 总数

| 项目 | 数量 | 占比 |
|---|---|---|
| 总条目 | 2365 | 100% |
| OK | 1649 | 69.7% |
| ISSUE | 716 | 30.3% |

## 2. ISSUE 分类表

| 类别 | 数量 | 占 ISSUE |
|---|---|---|
| A. B1 过于简单（trop facile） | 671 | 93.7% |
| B. 答案键/解析/歧义问题 | 12 | 1.7% |
| C. 与其他题/文档重复（redondance） | 24 | 3.4% |
| D. 法语错误、文本或任务（consigne/checklist）缺陷 | 9 | 1.3% |

说明：绝大多数 ISSUE 是“B1 过于简单”（按评分规则，B1 一律记 ISSUE）。真正的答案键/解析/语言硬伤集中在 B 与 D 类，数量有限但需要修订。

## 3. 难度分布（按题型）

| 题型 | 条目数 | B1 | B2 | B2+ | C1 |
|---|---|---|---|---|---|
| R-1 | 399 | 82 (20.6%) | 266 (66.7%) | 51 (12.8%) | 0 (0.0%) |
| R-2 | 399 | 54 (13.5%) | 257 (64.4%) | 87 (21.8%) | 1 (0.3%) |
| R-3 | 350 | 174 (49.7%) | 171 (48.9%) | 5 (1.4%) | 0 (0.0%) |
| L-1 | 390 | 145 (37.2%) | 205 (52.6%) | 33 (8.5%) | 1 (0.3%) |
| L-2 | 389 | 142 (36.5%) | 215 (55.3%) | 28 (7.2%) | 0 (0.0%) |
| L-3 | 388 | 74 (19.1%) | 270 (69.6%) | 40 (10.3%) | 0 (0.0%) |
| W | 50 | 0 (0.0%) | 1 (2.0%) | 49 (98.0%) | 0 (0.0%) |
| 合计 | 2365 | 671 (28.4%) | 1385 (58.6%) | 293 (12.4%) | 2 (0.1%) |

要点：
- R-3（论坛归属题，7 题/套）有近一半是 B1：大多是把论坛原句直接换成选项，只需 “找词” 即可作答。
- L-1、L-2（访谈与专栏）约 37% 为 B1：每套的第 1 题（“访谈主要谈什么”）几乎都是节目开头已点明的主题，另有大量逐字重复题。
- L-3（三段短文件）与 R-1/R-2 的 B2 为主体，R-2 的 B2+ 比例最高（21.8%），属于与官方 B2 相当或略高的推理/态度/比喻题。
- C1 几乎没有（共 2 项），整套课程的“上限”是 B2+，并未达到 DALF C1 的隐含意义题水平。
- 写作：50 项中 49 项判为 B2+（体裁正确，模范文本质量高），仅 1 项 B2。

## 4. 全部 ISSUE 清单（按类别）

### A. B1 过于简单（trop facile）（671）

- **R01-3#7**（B1）trop facile (B1): « plutôt que de pousser les gens à déménager… » repris presque mot pour mot.
- **L01-1#6**（B1）trop facile (B1): « Je regrette de ne pas avoir appris le wolof plus tôt » = repérage direct.
- **L01-2#3**（B1）trop facile (B1): « J'y allais tous les étés » repéré tel quel; distracteurs peu plausibles.
- **R02-1#6**（B1）trop facile (B1): résultat chiffré « chuté de 70 % » repris presque tel quel; distracteurs non étayés.
- **R02-2#2**（B1）trop facile (B1): « J'avoue avoir d'abord trouvé l'ensemble sympathique » -> « bienveillant », simple repérage.
- **R02-3#4**（B1）trop facile (B1): « on aurait pu nous… associer à l'aménagement » = enoncé quasi identique.
- **L02-2#4**（B1）trop facile (B1): « six sur dix… se concentrent moins bien » repéré directement.
- **L03-1#1**（B1）trop facile (B1): la profession des deux invités est donnée dans l'introduction; l'option A (« deux journalistes ») est absurde; la question ne teste pas la compréhension de l'argumentation.
- **L03-1#4**（B1）trop facile (B1): citation quasi littérale « qui parle, et comment le sait-il ? ».
- **L03-1#6**（B1）trop facile (B1): « nous expliquons désormais à la fin de chaque enquête comment nous avons travaillé » repris mot à mot.
- **L03-3#8**（B1）trop facile (B1): « Reconnaître clairement qu'on s'est trompé… conserve la confiance » ~ « Admettre franchement qu'il s'est trompé ».
- **R04-1#2**（B1）trop facile (B1): « la généralisation du télétravail a fait bondir » -> « essor du travail à domicile », simple repérage; distracteurs peu plausibles.
- **R04-2#2**（B1）trop facile et redondant (B1): teste la même phrase d'ouverture que #1 (« Cette conviction… examiner »); réponse presque littérale.
- **R04-3#2**（B1）trop facile (B1): énoncé = citation presque littérale (« Sans ce revenu, je ne pourrais ni payer les charges ni le garder dans la famille »).
- **R04-3#4**（B1）trop facile (B1): « il ne servira à rien sans contrôle » ~ « inefficace si personne ne vérifie »; repérage lexical.
- **L04-1#7**（B1）trop facile (B1): « le chantier est trop long : les premiers habitants n'arriveront pas avant 2029 » repéré tel quel. (Transcript: le thème des voitures est évoqué deux fois, redondance.)
- **L04-2#2**（B1）trop facile (B1): « seule dans un grand appartement dont je n'utilisais plus que deux pièces » = option C quasi mot à mot.
- **L04-2#3**（B1）trop facile (B1): « je suis présent le soir et je fais quelques courses » = option A.
- **R05-1#2**（B1）trop facile (B1): « deviendront la norme » -> « phénomène ordinaire », repérage lexical immédiat.
- **L05-1#4**（B1）trop facile (B1): « ils touchent aussi des espèces utiles » repris tel quel.
- **L05-2#2**（B1）trop facile (B1): « Les barrages… retiennent une partie du sable » repérage direct; distracteurs non mentionnés.
- **L05-2#7**（B1）trop facile (B1): « des maisons où des familles vivent depuis des générations » = « maisons héritées ».
- **R06-1#2**（B1）trop facile (B1): « deux fois plus de vêtements… budget resté stable » repris presque mot à mot.
- **R06-1#3**（B1）trop facile (B1): « la qualité est si médiocre que personne n'en veut » = option C; repérage.
- **R06-2#2**（B1）trop facile (B1): « un mélange de sympathie et d'agacement » repris dans l'option A.
- **R06-2#4**（B1）trop facile (B1): « ne se sent pas libéré : il se sent pauvre » -> « privation »; distracteurs absurdes.
- **R06-3#7**（B1）trop facile (B1): « à condition qu'on encadre strictement les promotions des grandes enseignes » = énoncé presque identique.
- **L06-1#2**（B1）trop facile et redondant (B1): « tout le monde paie la livraison » repris; teste la même phrase que #1.
- **L06-1#5**（B1）trop facile (B1): « payés au colis. Plus ils livrent vite, plus ils gagnent » = option A.
- **L06-1#6**（B1）trop facile (B1): « afficher clairement le coût réel… regroupement des commandes » repris à l'identique.
- **L06-2#1**（B1）trop facile (B1): « on ne possède plus, on loue l'usage » = option B.
- **L06-2#5**（B1）trop facile (B1): « elles affichent toujours le prix mensuel, rarement le total » = option C.
- **R07-1#6**（B1）trop facile (B1): « mettre fin à l'anonymat pour tout le monde » repris dans l'option C.
- **R07-3#7**（B1）trop facile (B1): « privilège de gens qui ont un secrétariat ou un conjoint » repris presque mot pour mot.
- **L07-1#2**（B1）trop facile (B1): « n'est pas obligé de lire ses messages » = option C.
- **L07-1#4**（B1）trop facile (B1): « c'est l'exemple donné par les managers qui change tout » = option B.
- **L07-1#8**（B1）trop facile (B1): « aborder la question collectivement plutôt que seul » = option B.
- **L07-2#4**（B1）trop facile (B1): « Les clients qui avaient des billets ont pu faire leurs courses » repéré.
- **L07-2#6**（B1）trop facile (B1): « les contrôles sont quasi inexistants » = option B.
- **L07-2#7**（B1）trop facile (B1): « un distributeur sur cinq a été supprimé, surtout dans les campagnes ».
- **L07-3#3**（B1）trop facile (B1): « ils comptent sur l'urgence » repris tel quel.
- **R08-1#2**（B1）trop facile (B1): « ils ignorent l'existence de neuf métiers sur dix » -> « ne connaissent qu'un très petit nombre de professions ».
- **R08-1#6**（B1）trop facile (B1): « mis fin à des pratiques plus injustes » -> « méthodes de sélection moins équitables », repérage lexical.
- **R08-2#3**（B1）trop facile (B1): « afin que l'origine sociale pèse moins sur les destins » = option A.
- **R08-2#4**（B1）trop facile (B1): « Il ne sélectionne plus ; il certifie qu'un parcours a été accompli » = option C.
- **R08-3#1**（B1）trop facile (B1): « j'ai seulement perdu confiance » = énoncé.
- **R08-3#2**（B1）trop facile (B1): « c'est lui mentir » = « revient à le tromper ».
- **L08-1#3**（B1）trop facile (B1): « dès douze ou treize ans… régulièrement » repris tel quel.
- **L08-1#4**（B1）trop facile (B1): « réseau… élèves dont les familles n'ont pas de relations » = option C.
- **L08-1#6**（B1）trop facile (B1): « le professionnel montre comment il l'utilise au quotidien » = option A. (Fait répété avec R08-1: les adolescents ne connaissent que les métiers de leurs parents et des séries.)
- **L08-2#2**（B1）trop facile (B1): « le but, c'est de susciter la curiosité » = option C.
- **L08-2#4**（B1）trop facile (B1): résultats « équivalents… légèrement supérieurs en vocabulaire » repris tels quels. (Transcript: la réticence des collègues est évoquée deux fois, question répétée.)
- **L08-2#5**（B1）trop facile (B1): « à juste titre » désigne directement la responsabilité; de plus redondant avec #7 (même passage sur les collègues, répété dans la transcription).
- **L08-3#3**（B1）trop facile (B1): « ne profitent pas à tous de la même manière » = « inégalement selon le foyer ».
- **R09-1#6**（B1）trop facile (B1): « ne pourrait ouvrir un cabinet… qu'à condition d'y remplacer un confrère » = option C quasi littérale.
- **R09-1#7**（B1）trop facile (B1): « détournerait les étudiants de la médecine générale » = option B.
- **R09-2#7**（B1）trop facile (B1): « celle qui modifie l'environnement » -> « change les conditions de vie ».
- **R09-3#5**（B1）trop facile (B1): « rien n'est obligatoire et les taux de vaccination sont excellents » = énoncé.
- **L09-1#3**（B1）trop facile (B1): « on réduirait nettement les risques de maladies… » repris tel quel.
- **L09-2#3**（B1）trop facile (B1): « en partie seulement… dérègle votre horloge interne » = option B.
- **L09-2#4**（B1）trop facile (B1): « l'horloge interne se décale de deux heures » = option A.
- **L09-2#5**（B1）trop facile (B1): « Les retards ont diminué de moitié » repéré directement.
- **L09-2#6**（B1）trop facile (B1): « l'organisation des transports scolaires a posé de tels problèmes » = option C.
- **L09-3#2**（B1）trop facile (B1): « Parce qu'ils n'ont trouvé personne d'autre » = option A.
- **R10-1#7**（B1）trop facile (B1): « demandant seulement qu'une plaque mentionne le nom de son père » repris tel quel.
- **R10-2#6**（B1）trop facile (B1): « Stendhal… Flaubert doit Madame Bovary à un drame de province » = option B; distracteurs absurdes.
- **R10-3#3**（B1）trop facile (B1): « elles permettent de retrouver les auteurs » = énoncé presque identique.
- **L10-1#3**（B1）trop facile (B1): « on aurait dû rebrousser chemin » = « faire demi-tour ».
- **L10-1#7**（B1）trop facile (B1): « il ne dit pas si ce chemin est praticable par mauvais temps » = option B.
- **L10-1#8**（B1）trop facile (B1): « on partira à l'aube, avec du matériel, et on fera demi-tour au premier doute » = option C.
- **L10-2#8**（B1）trop facile (B1): les trois questions « d'où vient l'image ? Qui la diffuse ? » = option A. (Thème et conseils répétés avec L03-2.)
- **L10-3#1**（B1）trop facile (B1): « les causes exactes restent inconnues » = option A.
- **L10-3#3**（B1）trop facile (B1): « tant d'alertes météo que nous ne les lisons plus » = option C.
- **L10-3#5**（B1）trop facile (B1): « viser plus juste : alerter une vallée » = « zones plus précises ».
- **R11-1#4**（B1）trop facile (B1): « vécu dix-huit mois sur ses économies… sans le salaire de ma femme » = option A.
- **R11-3#1**（B1）trop facile (B1): « un CV mesure surtout le milieu d'où l'on vient » = énoncé presque identique.
- **R11-3#5**（B1）trop facile (B1): « rendu les grilles publiques » -> « critères connus de tous », repérage lexical.
- **L11-2#4**（B1）trop facile (B1): « Ça paraît anodin, mais ça change tout » = option A. (Transcript: badge/ordinateur non prêts cités deux fois, redondance.)
- **L11-3#1**（B1）trop facile (B1): « ateliers… limités à vingt participants » = « places en nombre réduit ».
- **R12-1#3**（B1）trop facile (B1): « changé trois fois d'avis » = « révisé plusieurs fois sa position », repérage direct.
- **R12-1#5**（B1）trop facile (B1): « n'ayant de comptes à rendre à personne » = option A quasi littérale.
- **R12-2#5**（B1）trop facile (B1): « celui qui paie l'enquête est rarement désintéressé » = option C.
- **R12-3#1**（B1）trop facile (B1): « il a tenu parole » = « a respecté un engagement ».
- **R12-3#5**（B1）trop facile (B1): « aurait dû porter sur plusieurs scénarios » = énoncé presque identique.
- **L12-1#4**（B1）trop facile (B1): « il attendrait de voir les décisions concrètes » = « prudent ».
- **L12-1#7**（B1）trop facile (B1): « expliquent publiquement… ce qu'ils retiennent » = option A.
- **L12-2#2**（B1）trop facile (B1): « elle était pour, mais elle m'a demandé qui paierait » = option B.
- **L12-2#3**（B1）trop facile (B1): « un endroit précis, une heure précise, qui acceptent de répondre » = option C.
- **L12-2#4**（B1）trop facile (B1): « de la couleur, de la vie, des voix » = option A.
- **L12-2#5**（B1）trop facile (B1): « que deux heures… un sondage lui aurait coûté six mille euros » = « manque de temps et de moyens ».
- **L12-2#7**（B1）trop facile (B1): « un élu… a déclaré que la population réclamait la gratuité, en citant l'émission » = option B.
- **R13-1#7**（B1）trop facile (B1): « faux espoirs » = « attentes irréalistes », repérage direct.
- **R13-2#2**（B1）trop facile (B1): « neuf pistes sur dix abandonnées » = « la grande majorité n'aboutissent pas ».
- **R13-2#8**（B1）trop facile (B1): « c'est la phrase qui distingue un scientifique d'un marchand » = honnêteté, option B évidente.
- **R13-3#1**（B1）trop facile (B1): « dix fois moins cher » repris littéralement.
- **R13-3#2**（B1）trop facile (B1): « mieux employé à observer la Terre » = énoncé.
- **R13-3#3**（B1）trop facile (B1): « suscite des vocations » = « inspirent les jeunes ».
- **R13-3#5**（B1）trop facile (B1): « Cela ne se chiffre pas, mais cela compte » = énoncé.
- **R13-3#6**（B1）trop facile (B1): « relève surtout du prestige national » = énoncé.
- **R13-3#7**（B1）trop facile (B1): « reproduise là-haut ce qu'on a fait ici » = énoncé quasi littéral.
- **L13-1#3**（B1）trop facile (B1): « examens urgents repérés plus vite, placés en haut de la liste » = option B.
- **L13-1#7**（B1）trop facile (B1): « plus de temps sur les cas compliqués et avec les patients » = option B ; A et C absurdes.
- **L13-2#3**（B1）trop facile (B1): « l'étude n'a pas été lue… résumé du résumé » = option B.
- **L13-2#6**（B1）trop facile (B1): « les neuf autres ne seront jamais mentionnées » = option C ; distracteurs hors-sujet.
- **L13-3#1**（B1）trop facile (B1): « évaluées pendant deux hivers avant qu'une extension soit décidée » = option A.
- **L13-3#2**（B1）trop facile (B1): « coût d'installation élevé, dix fois plus cher » = option B.
- **L13-3#4**（B1）trop facile (B1): « sur un très grand nombre, les erreurs se compensent » = option B.
- **L13-3#5**（B1）trop facile (B1): « plantent des haies, renoncent aux pesticides » = option A.
- **R14-1#3**（B1）trop facile (B1): « plus on commence tard, moins on a de chances d'avoir le nombre d'enfants souhaité » = option C presque mot pour mot.
- **R14-1#7**（B1）trop facile (B1): « peuvent compenser » = « d'autres évolutions peuvent compenser », repérage direct.
- **R14-3#2**（B1）trop facile (B1): « Un engagement qu'on vous impose n'en est plus un » = énoncé.
- **R14-3#3**（B1）trop facile (B1): « un semestre de salaire perdu » = énoncé.
- **R14-3#4**（B1）trop facile (B1): « Qu'on commence par financer toutes les demandes » = énoncé.
- **R14-3#5**（B1）trop facile (B1): seul Léopold cite le grand-père et le service militaire.
- **R14-3#6**（B1）trop facile (B1): « ni le temps ni les moyens de les former » = énoncé.
- **R14-3#7**（B1）trop facile (B1): « ce qui coûterait des milliards » = énoncé.
- **L14-1#3**（B1）trop facile (B1): « enthousiaste, mais lucide » dit presque mot pour mot par l'invité.
- **L14-1#4**（B1）trop facile (B1): « il imaginait une simple colocation » = attentes différentes.
- **L14-1#8**（B1）trop facile (B1): « une réponse formidable à la solitude » = option B ; A est explicitement niée dans la même phrase.
- **L14-2#3**（B1）trop facile (B1): « Si les collectivités ne les soutiennent pas sur la durée… » = option C.
- **L14-2#4**（B1）trop facile (B1): « sept usagers sur dix ont fait des études supérieures » + « nuance le tableau » = option A.
- **L14-2#8**（B1）trop facile (B1): « Ils ne se seraient jamais parlé ailleurs » = option A.
- **L14-3#2**（B1）trop facile (B1): « les autres, à peine. Mais si quelqu'un avait besoin d'aide, je serais là » = option A.
- **L14-3#6**（B1）trop facile (B1): « une mission précise, dont il voit le résultat le jour même » = option C.
- **R15-1#3**（B1）trop facile (B1): « ont migré vers des plateformes en ligne » = « leur passage vers des services sur Internet ».
- **R15-1#7**（B1）trop facile (B1): « la rumeur circule sans vérification » = « la rumeur occupe la place », repérage direct.
- **R15-3#2**（B1）trop facile (B1): « a été un progrès » ; seul Théodore parle d'une suppression passée.
- **R15-3#3**（B1）trop facile (B1): « l'État avait promis… et le financement a fini par diminuer » = énoncé.
- **R15-3#6**（B1）trop facile (B1): « citoyens, pas consommateurs » = énoncé.
- **R15-3#7**（B1）trop facile (B1): « pas seulement une affaire d'argent » = énoncé.
- **L15-1#2**（B1）trop facile (B1): « dernier filet de sécurité » = « ultime protection », synonymie élémentaire.
- **L15-1#3**（B1）trop facile (B1): « le lecteur pressé doit pouvoir s'arrêter là » = option A.
- **L15-1#4**（B1）trop facile (B1): « on gagne de la place, l'information saute aux yeux » = option B.
- **L15-1#5**（B1）trop facile (B1): « il efface celui qui agit » = option C ; de plus redondant avec L15-2#5 (« quelqu'un agit et quelqu'un subit »).
- **L15-1#6**（B1）trop facile (B1): « le titre doit correspondre exactement au contenu » = option B.
- **L15-2#3**（B1）trop facile (B1): « dans les campagnes, l'absence d'alternative rend le car indispensable » = option A.
- **L15-2#4**（B1）trop facile (B1): « titre plein de nostalgie » = « regret » ; la réponse est donnée dans la phrase même.
- **L15-2#6**（B1）trop facile (B1): « Trois titres, trois lectures d'une même décision » = option B.
- **L15-3#1**（B1）trop facile (B1): « décision prise sans concertation » = « sans les consulter ».
- **L15-3#3**（B1）trop facile (B1): « Les négociations doivent reprendre demain » = option A.
- **L15-3#4**（B1）trop facile (B1): « À dire ce que personne d'autre ne dira » = option C.
- **L15-3#5**（B1）trop facile (B1): « Notre vraie fragilité, c'est l'argent » = option A.
- **R16-1#7**（B1）trop facile (B1): « un pain de mie complet et une barre chocolatée dans la même catégorie » = « catégorie trop vague », repérage direct.
- **R16-2#2**（B1）trop facile (B1): « diététicienne depuis quinze ans dans un quartier populaire » = option A littérale.
- **R16-3#1**（B1）trop facile (B1): « moins de viande, mais meilleure et locale » = énoncé.
- **R16-3#3**（B1）trop facile (B1): « quelqu'un doit veiller à l'équilibre, c'est l'adulte » = énoncé.
- **R16-3#4**（B1）trop facile (B1): « cela demande des cuisiniers formés et du temps » = énoncé.
- **R16-3#5**（B1）trop facile (B1): « le seul repas complet de la journée » = énoncé.
- **R16-3#6**（B1）trop facile (B1): « les trois quarts du poulet… de l'étranger » = énoncé.
- **L16-1#2**（B1）trop facile (B1): « il enregistre mal… une heure plus tard, on a de nouveau faim » = option B.
- **L16-1#3**（B1）trop facile (B1): « ils seraient mal vus » = « craignent d'être mal jugés ».
- **L16-2#2**（B1）trop facile (B1): « en lisant les étiquettes au dos du paquet » = option A.
- **L16-2#3**（B1）trop facile (B1): « aussi grasses et aussi salées » = « ne valent guère mieux ».
- **L16-2#5**（B1）trop facile (B1): « ils ont bonne conscience, donc ils en consomment davantage » = option B.
- **L16-2#6**（B1）trop facile (B1): « ne correspondent à aucune définition légale » = option C littérale.
- **L16-3#2**（B1）trop facile (B1): « pourrait être étendue aux communes voisines » = option B.
- **L16-3#7**（B1）trop facile (B1): « à condition que l'argent serve à rendre les fruits et légumes moins chers » = option C.
- **R17-1#4**（B1）trop facile (B1): « un musée n'a pas le droit de se séparer d'une œuvre » = option B littérale.
- **R17-1#5**（B1）trop facile (B1): « reconstituer le parcours de chaque pièce » est la définition donnée dans le texte même.
- **R17-2#2**（B1）trop facile (B1): « c'est que l'on ne sache plus dire non » = « l'incapacité à refuser », repérage direct.
- **R17-3#1**（B1）trop facile (B1): « c'est changer la nature du lieu » = énoncé.
- **R17-3#2**（B1）trop facile (B1): « on paie… et personne ne s'en offusque » = énoncé.
- **R17-3#4**（B1）trop facile (B1): « le prix d'un café en terrasse » = énoncé.
- **R17-3#5**（B1）trop facile (B1): « comment distinguera-t-on le fidèle du visiteur ? » = énoncé.
- **R17-3#6**（B1）trop facile (B1): « c'est à eux de les entretenir » = énoncé.
- **R17-3#7**（B1）trop facile (B1): « des milliers de petites églises de campagne que cet argent sauverait » = énoncé.
- **L17-1#2**（B1）trop facile (B1): « ce n'est pas seulement un bâtiment, c'est un repère » = option C.
- **L17-1#5**（B1）trop facile (B1): « reprendre la silhouette d'origine… trace de l'incendie » = option B ; A et C absurdes.
- **L17-1#7**（B1）trop facile (B1): « coûte cher, mais fait travailler des artisans » = option C.
- **L17-1#8**（B1）trop facile (B1): « des apprentis… techniques vieilles de plusieurs siècles » = option A.
- **L17-2#3**（B1）trop facile (B1): « des liens se créent entre des générations qui ne se parlaient pas » = option B.
- **L17-2#5**（B1）trop facile (B1): « Bien sûr que non. La mémoire embellit, mélange les dates » = option C.
- **L17-2#8**（B1）trop facile (B1): « retiennent beaucoup mieux… ont entendu quelqu'un la raconter » = option B.
- **L17-3#2**（B1）trop facile (B1): « le musée municipal restera fermé tout le week-end » = option B.
- **L17-3#3**（B1）trop facile (B1): « ce sont les habitués qui viennent plus souvent » = option C.
- **L17-3#4**（B1）trop facile (B1): « c'est le sentiment que ces lieux ne sont pas faits pour eux » = option B.
- **L17-3#7**（B1）trop facile (B1): « Je regarde d'abord si le bâtiment peut resservir » = option A.
- **R18-2#6**（B1）trop facile (B1): « je n'en disconviens pas pour les opérations simples » = option A, repérage direct.
- **R18-3#1**（B1）trop facile (B1): « qui vivent de nos impôts, nous doivent des comptes » = énoncé.
- **R18-3#3**（B1）trop facile (B1): « l'amabilité, le café, la peinture, non ce qui compte » = énoncé.
- **R18-3#5**（B1）trop facile (B1): « c'est la seule manière de le faire changer » = énoncé.
- **R18-3#6**（B1）trop facile (B1): « aucune information, sinon les on-dit » = énoncé.
- **R18-3#7**（B1）trop facile (B1): « appliquer… la logique du marché » = énoncé.
- **L18-1#4**（B1）trop facile (B1): « ça coûte presque aussi cher que d'en acheter un nouveau » = option B.
- **L18-1#5**（B1）trop facile (B1): « vis spéciales, éléments collés, pièces introuvables » = option B.
- **L18-2#1**（B1）trop facile (B1): « connexion coupée neuf jours… droit à un dédommagement » = option C ; A et B sans appui.
- **L18-2#3**（B1）trop facile (B1): « pas la première panne… vos concurrents » = option A.
- **L18-2#4**（B1）trop facile (B1): « forfait mobile, j'ai conservé la facture » = option B.
- **L18-2#6**（B1）trop facile (B1): « Les deux, oui » = option A.
- **L18-3#3**（B1）trop facile (B1): « si les retours devenaient payants… plus attention » = option A.
- **L18-3#7**（B1）trop facile (B1): « beaucoup de gens revendent pour racheter » = option A.
- **R19-1#5**（B1）trop facile (B1): « une équipe danoise a avancé que le basculement pourrait intervenir dès le milieu du siècle » = option B.
- **R19-1#7**（B1）trop facile (B1): « l'ouest du continent pourrait se refroidir… alors que le reste du globe se réchauffe » = option B quasi littérale.
- **R19-2#4**（B1）trop facile (B1): « il formule une hypothèse précise, propose une manière de la tester, accepte le verdict » = option B littérale.
- **R19-2#8**（B1）trop facile (B1): « il se peut aussi qu'elle soit bien pire » = option C ; A et B absurdes.
- **R19-3#1**（B1）trop facile (B1): « il faut savoir s'il fonctionne et ce qu'il risque de provoquer » = énoncé.
- **R19-3#2**（B1）trop facile (B1): « elle masquerait la fièvre » ; seule Mélisande parle de cause/symptôme.
- **R19-3#4**（B1）trop facile (B1): « Il n'existe aucune instance internationale » = énoncé.
- **R19-3#6**（B1）trop facile (B1): « apporter de la fraîcheur à une région et dérégler les pluies d'une autre » = énoncé.
- **R19-3#7**（B1）trop facile (B1): « la température remonterait brutalement » = énoncé.
- **L19-1#3**（B1）trop facile (B1): « il a peu neigé… des poussières ont noirci la neige » = option A.
- **L19-1#5**（B1）trop facile (B1): « tout dépendra de nos émissions » = option C littérale.
- **L19-1#7**（B1）trop facile (B1): « les éboulements se multiplient » = option A littérale.
- **L19-2#4**（B1）trop facile (B1): « devait être de bonne foi » = option A littérale.
- **L19-2#7**（B1）trop facile (B1): « des choses qu'ils peuvent constater eux-mêmes » = option B.
- **L19-3#1**（B1）trop facile (B1): « il se peut qu'il se prolonge… à confirmer » = option A.
- **L19-3#3**（B1）trop facile (B1): « signaler une personne isolée » = option C littérale.
- **L19-3#8**（B1）trop facile (B1): « non pas la peur, mais l'exemple » = option B.
- **R20-2#2**（B1）trop facile (B1): « j'ai pesté, les premiers jours » = « un certain agacement », repérage direct.
- **R20-2#3**（B1）trop facile (B1): « huit chances sur dix de mourir… neuf sur dix de survivre » = option A. Note de texte : « distance de freinage deux fois plus courte, choc quatre fois moindre » est inexact de 50 à 30 km/h (rapport 2,8 dans les deux cas, v²).
- **R20-3#1**（B1）trop facile (B1): « ce sont les dix-huit à vingt-quatre ans qui provoquent le plus d'accidents » = énoncé.
- **R20-3#2**（B1）trop facile (B1): « discrimination pure et simple » = énoncé.
- **R20-3#3**（B1）trop facile (B1): « aurait épargné ce déchirement à beaucoup de familles » = énoncé.
- **R20-3#4**（B1）trop facile (B1): « la condamner à ne plus sortir de chez elle » = énoncé.
- **R20-3#5**（B1）trop facile (B1): « refusait de l'admettre » = énoncé.
- **R20-3#6**（B1）trop facile (B1): « permis limité aux trajets de jour » = énoncé.
- **R20-3#7**（B1）trop facile (B1): « plus on attend, plus la décision est douloureuse » = énoncé.
- **L20-1#2**（B1）trop facile (B1): « des retraités, des jeunes sans emploi… faute de moyens » = option B.
- **L20-1#3**（B1）trop facile (B1): « marchaient ou prenaient leur vélo » = option C littérale.
- **L20-1#4**（B1）trop facile (B1): « temps de trajet et confort » = option A littérale.
- **L20-1#5**（B1）trop facile (B1): « bus gratuits, mais de moins en moins nombreux et plus bondés » = option B littérale.
- **L20-2#3**（B1）trop facile (B1): « une petite voiture d'occasion, voire pas de voiture » = option B littérale.
- **L20-2#4**（B1）trop facile (B1): « les batteries vieillissent mieux qu'on ne le craignait » = option A.
- **L20-2#5**（B1）trop facile (B1): « mauvaise nouvelle pour le vendeur, excellente pour l'acheteur » = option A littérale.
- **L20-2#8**（B1）trop facile (B1): « calculez le coût total sur cinq ans » = option B.
- **R21-1#4**（B1）trop facile (B1): « six apprentis sur dix préparent un diplôme de niveau bac + 2 ou davantage » = option B.
- **R21-2#2**（B1）trop facile (B1): « je ne me rappelais aucun de ses anniversaires » = option C ; A et B contredits par le texte.
- **R21-3#1**（B1）trop facile (B1): « sa carrière s'est arrêtée là » = énoncé.
- **R21-3#2**（B1）trop facile (B1): « ceux qui ont de l'épargne » = énoncé.
- **R21-3#3**（B1）trop facile (B1): « j'étais plus efficace qu'avant mon départ » = énoncé.
- **R21-3#5**（B1）trop facile (B1): « les entreprises qui refusent finissent par perdre ces personnes » = énoncé.
- **R21-3#6**（B1）trop facile (B1): « des semaines moins longues et de vraies vacances pour tous » = énoncé.
- **R21-3#7**（B1）trop facile (B1): « c'est signaler qu'on n'est pas indispensable » = énoncé.
- **L21-1#3**（B1）trop facile (B1): « partir de la fin, du poste visé » = option C littérale.
- **L21-1#7**（B1）trop facile (B1): « ne savent pas comment terminer » = option A littérale.
- **L21-1#8**（B1）trop facile (B1): « terminez toujours par l'avenir » = option B littérale.
- **L21-2#1**（B1）trop facile (B1): « une barre oblique entre deux métiers » = option B.
- **L21-2#4**（B1）trop facile (B1): « ce qui a changé, c'est le profil » = option B littérale.
- **L21-2#5**（B1）trop facile (B1): « revenait avec des idées et une assurance nouvelles » = option C.
- **L21-2#7**（B1）trop facile (B1): « par nécessité, faute d'un salaire suffisant » = option A littérale.
- **L21-2#8**（B1）trop facile (B1): « beaucoup se découragent » = option C.
- **L21-3#3**（B1）trop facile (B1): « un cadre se forme deux fois plus qu'un ouvrier » = option B ; distracteurs = inversions simples.
- **L21-3#4**（B1）trop facile (B1): « personne ne peut le remplacer pendant son absence » = option B littérale.
- **R22-1#3**（B1）trop facile (B1): « les racines des pins mises à nu » = « érosion », repérage direct ; distracteurs (incendie, abattage) sans appui.
- **R22-1#4**（B1）trop facile (B1): « d'abord irrités… satisfaits à plus de 90 % » = option B.
- **R22-1#6**（B1）trop facile (B1): « favorise ceux qui planifient… maîtrisent les outils numériques » = option B littérale.
- **R22-1#7**（B1）trop facile (B1): « se sont reportés sur les calanques voisines » = option A.
- **R22-2#3**（B1）trop facile (B1): « déçus quand la réalité ne ressemble pas à la photographie » = option C littérale.
- **R22-3#1**（B1）trop facile (B1): « il faudrait un fichier recensant tous les déplacements » = énoncé.
- **R22-3#2**（B1）trop facile (B1): « les plus fortunés contourneront la règle » = énoncé.
- **R22-3#4**（B1）trop facile (B1): « je n'ai pas d'autre choix que onze heures de vol » = énoncé.
- **R22-3#5**（B1）trop facile (B1): « la moitié des vols par une petite minorité » = énoncé.
- **R22-3#6**（B1）trop facile (B1): « ne distinguerait pas le loisir de la nécessité » = énoncé.
- **L22-1#2**（B1）trop facile (B1): « textes très courts, tous publiés la même semaine » = option A.
- **L22-1#3**（B1）trop facile (B1): « avis très négatifs… réservations en chute » = option B.
- **L22-1#6**（B1）trop facile (B1): « surtout les avis moyens, qui sont souvent les plus honnêtes » = option C.
- **L22-1#7**（B1）trop facile (B1): « les futurs clients lisent nos réponses » = option C littérale.
- **L22-2#3**（B1）trop facile (B1): « avaient passé leurs vacances à se demander ce qui se passait chez elles » = option B.
- **L22-2#4**（B1）trop facile (B1): « ont triplé le jour où nous nous sommes installés près de la mer » = option C.
- **L22-2#7**（B1）trop facile (B1): « nous nous sommes parlé longuement en visio » = option A.
- **L22-2#8**（B1）trop facile (B1): « je prends systématiquement une assurance annulation » = option A.
- **L22-3#1**（B1）trop facile (B1): « restent accessibles pour la promenade et le pique-nique » = option A.
- **L22-3#3**（B1）trop facile (B1): « les commerçants se sont dits inquiets » = option B.
- **R23-2#4**（B1）trop facile (B1): « il est indispensable de comprendre ce qui se passe derrière l'écran » = option C ; A et B contredites par le texte.
- **R23-2#7**（B1）trop facile (B1): « Encore faut-il des enseignants formés » = option A littérale.
- **R23-3#1**（B1）trop facile (B1): « tout ce qui compte se fait en classe » = énoncé.
- **R23-3#2**（B1）trop facile (B1): « les logiciels de détection accusent à tort » = énoncé.
- **R23-3#3**（B1）trop facile (B1): « leur apprendre à s'en servir intelligemment » = énoncé.
- **R23-3#4**（B1）trop facile (B1): « elle creusera l'écart » = énoncé.
- **R23-3#5**（B1）trop facile (B1): « en repérer les erreurs, les banalités » = énoncé.
- **R23-3#6**（B1）trop facile (B1): « ceux qui maîtrisent déjà la langue » = énoncé.
- **L23-1#2**（B1）trop facile (B1): « décomposer le problème en étapes, corriger ses erreurs » = option C littérale.
- **L23-2#2**（B1）trop facile (B1): « on a tendance à tout taper mécaniquement, sans réfléchir » = option A.
- **L23-2#5**（B1）trop facile (B1): « pour un élève qui souffre de troubles de l'écriture, le clavier est une libération » = option A.
- **L23-2#6**（B1）trop facile (B1): « la vraie question est de savoir à quel moment chacun est le plus utile » = option B littérale.
- **L23-2#8**（B1）trop facile (B1): « le stylo d'abord, le clavier ensuite » = option B littérale.
- **R24-1#4**（B1）trop facile (B1): « des horaires décalés, des contrats courts, une pénibilité… des salaires proches du minimum » = option A. Note de texte : « Je ne regrette aucun de mes collègues » est sémantiquement bizarre (suggère qu'elle ne les regrette pas).
- **R24-2#2**（B1）trop facile (B1): « Aucune de ces prophéties ne s'est réalisée » = option A.
- **R24-3#1**（B1）trop facile (B1): « près de cinq cents milliards par an » = énoncé (coût).
- **R24-3#2**（B1）trop facile (B1): « un tiers de ceux qui auraient droit ne les demandent pas » = énoncé.
- **R24-3#3**（B1）trop facile (B1): « n'ont nullement cessé de travailler » = énoncé.
- **R24-3#4**（B1）trop facile (B1): « pourquoi verser la même somme à un milliardaire qu'à un chômeur ? » = énoncé.
- **R24-3#6**（B1）trop facile (B1): « les contrôles ne servent qu'à décourager ceux qui en ont le plus besoin » = énoncé. Note de texte : « supprimerait ni plus ni moins que cette humiliation » est un emploi fautif de « ni plus ni moins que ».
- **L24-1#2**（B1）trop facile (B1): « aucune différence significative » = option B littérale.
- **L24-1#3**（B1）trop facile (B1): « ce n'est pas l'âge, c'est la formation » = option C.
- **L24-1#5**（B1）trop facile (B1): « trois fois moins de réponses à CV équivalent » = option A littérale.
- **L24-2#3**（B1）trop facile (B1): « rien ne limite le nombre d'invitations » = option C.
- **L24-2#4**（B1）trop facile (B1): « irremplaçable dès qu'il faut trancher, négocier ou se comprendre » = option A.
- **L24-2#5**（B1）trop facile (B1): « la réunion par défaut » = option B littérale.
- **L24-2#7**（B1）trop facile (B1): « ceux qui n'ont rien à dire peuvent partir » = option C littérale.
- **L24-3#3**（B1）trop facile (B1): « je n'arrivais plus à séparer le travail de la vie de famille » = option B.
- **L24-3#6**（B1）trop facile (B1): « que les jours de présence soient les mêmes pour toute l'équipe » = option B littérale.
- **R25-1#2**（B1）trop facile (B1): « 5 % du budget » = « une part réduite », simple repérage chiffré.
- **R25-1#4**（B1）trop facile (B1): la citation « elle ne pouvait pas tout faire » donne directement la réponse C.
- **R25-2#6**（B1）trop facile (B1): « on vit encore chez ses parents, on fréquente un lycée » est repris presque mot pour mot par l'option A.
- **R25-3#3**（B1）trop facile (B1): « mon bulletin est rangé avec les erreurs » = « bulletin sans valeur », repérage direct. Note de texte : l'arithmétique de Clovis (« 52 % des voix, dont il faut retrancher 15 % de blancs ») est confuse.
- **L25-1#2**（B1）trop facile (B1): « Les Français de l'étranger le font d'ailleurs déjà » est dit littéralement.
- **L25-1#4**（B1）trop facile (B1): « aucun citoyen ordinaire ne peut vérifier que sa voix a bien été comptée » = option B littérale.
- **L25-1#6**（B1）trop facile (B1): « quiconque se trouve dans la pièce peut faire pression » = option C, repérage lexical.
- **L25-1#8**（B1）trop facile (B1): « qu'on ne nous présente pas le vote en ligne comme la solution miracle contre l'abstention » est repris littéralement dans A.
- **L25-2#2**（B1）trop facile (B1): « La plupart n'ont aucun problème avec la langue française, mais avec le vocabulaire administratif » donne la réponse.
- **L25-2#4**（B1）trop facile (B1): « une lettre l'informant qu'elle avait droit … à une aide au logement qu'elle n'avait jamais demandée » = A, quasi mot pour mot.
- **L25-3#3**（B1）trop facile (B1): « les habitants acceptent très bien un refus, pourvu qu'on leur en donne les raisons » = A littéral.
- **L25-3#4**（B1）trop facile (B1): « il reste enregistré chez ses parents » = mal inscrit, repérage direct.
- **L25-3#7**（B1）trop facile (B1): « Elle a changé d'avis le jour où la mairie a réellement installé les fontaines » = A littéral.
- **L25-3#8**（B1）trop facile (B1): « presque tous de bons élèves, issus de familles déjà engagées » = B littéral.
- **R26-2#6**（B1）trop facile (B1): « n'est responsable ni des émissions mondiales ni des décisions du gouvernement » = A, reformulation minimale.
- **R26-3#1**（B1）trop facile (B1): « On a bien interdit la publicité pour le tabac » = repérage direct.
- **R26-3#4**（B1）trop facile (B1): « un tiers de nos recettes provient des annonces » : un seul locuteur parle de ses recettes, repérage immédiat.
- **R26-3#5**（B1）trop facile (B1): « Où placera-t-on la limite ? » = « difficile de fixer les limites », mot à mot.
- **R26-3#6**（B1）trop facile (B1): « elle fabrique des envies » = « crée des désirs », synonymie élémentaire.
- **L26-1#1**（B1）trop facile (B1): « On ne leur impose rien … chacun avance à son rythme » = option C littérale.
- **L26-1#2**（B1）trop facile (B1): « Souvent, ce sont les enfants » puis « l'argument économique » : les deux idées sont dites explicitement.
- **L26-1#4**（B1）trop facile (B1): « ce qui me frappe le plus » est repris tel quel dans la question, réponse littérale.
- **L26-2#2**（B1）trop facile (B1): « renoncer à faire des projets » = option C littérale.
- **L26-2#3**（B1）trop facile (B1): « réaction plutôt saine … le danger, c'est quand elle paralyse » = C, quasi mot pour mot.
- **L26-2#7**（B1）trop facile (B1): « l'aider à trouver une action à sa mesure » = option A littérale.
- **L26-3#7**（B1）trop facile (B1): « En plein hiver, par grand froid, oui » = option C littérale.
- **R27-1#4**（B1）trop facile (B1): « La dette a été annulée, et elle a reçu une lettre d'excuses » = option A littérale. Note de texte : le Défenseur des droits est décrit comme « placé au-dessus des administrations », formule inexacte (autorité indépendante, pas hiérarchiquement supérieure).
- **R27-2#2**（B1）trop facile (B1): « je dirige depuis dix-sept ans le service des relations avec la clientèle … j'ai lu plus de deux cent mille réclamations » = option A, repérage direct.
- **R27-3#2**（B1）trop facile (B1): « seule une mobilisation visible peut faire reculer l'administration » = formulation quasi identique à l'énoncé.
- **R27-3#3**（B1）trop facile (B1): « exigeant la communication des chiffres » = « demander les données », repérage direct.
- **R27-3#7**（B1）trop facile (B1): « sa maternité a obtenu un sursis de deux ans » : seule Jeanne cite un exemple de commune voisine, repérage.
- **L27-1#1**（B1）trop facile (B1): « Je ne suis pas juge : je n'impose rien. Mon travail, c'est de rétablir le dialogue » = option C littérale. Note de texte : tics de transcription (« sept… non, huit ans », « Franchement, d'abord », « Écoutez, »).
- **L27-1#2**（B1）trop facile (B1): « Le bruit, de très loin » est dit littéralement.
- **L27-1#6**（B1）trop facile (B1): « Il reste la mise en demeure, puis, en dernier recours, le tribunal » = option B mot pour mot.
- **L27-2#2**（B1）trop facile (B1): « au moins cinq retards de plus de quinze minutes » = option A (quart d'heure), chiffre repris.
- **L27-2#3**（B1）trop facile (B1): « beaucoup de clients s'y prennent trop tard » = option B littérale. Note de texte : « Auriez-vous préféré un remboursement intégral ? Alors, je le comprends » : l'interviewé se pose une question à lui-même, tour de parole incohérent.
- **L27-2#6**（B1）trop facile (B1): « le médiateur n'intervient qu'après une réclamation restée sans réponse satisfaisante » = option B, repris tel quel.
- **L27-3#2**（B1）trop facile (B1): « C'est le langage administratif qui bloque, et la peur de l'erreur » = option B mot pour mot.
- **L27-3#5**（B1）trop facile (B1): « il détecte les fuites » = option C, repérage direct.
- **R28-1#3**（B1）trop facile (B1): « croissance démographique … progrès de la scolarisation » = option C mot pour mot.
- **R28-1#4**（B1）trop facile (B1): « Elles supposent que l'école continuera d'enseigner en français, ce que rien ne garantit » = option C, repérage direct.
- **R28-1#8**（B1）trop facile (B1): « à condition qu'elle parle comme à Paris » est repris tel quel dans l'option A. Note de texte : contenu (ambiancer, essencerie, dictionnaires, langues locales) répété dans L28-1 et L28-2.
- **R28-3#1**（B1）trop facile (B1): « L'orthographe est ce qui nous relie aux autres francophones » = énoncé presque identique.
- **R28-3#2**（B1）trop facile (B1): « pourvu qu'ils soient décidés ensemble » = « décidée collectivement », synonymie élémentaire.
- **R28-3#5**（B1）trop facile (B1): « des règles que personne ne sait justifier » = « aucune justification logique », repérage direct.
- **R28-3#6**（B1）trop facile (B1): « la majorité de ceux qui écriront le français demain ne seront pas français » = énoncé presque mot pour mot.
- **R28-3#7**（B1）trop facile (B1): « Une faute d'accord ferme la porte d'un concours » = énoncé direct.
- **L28-1#2**（B1）trop facile (B1): « Tout dépendra de la scolarisation » = option A littérale.
- **L28-1#3**（B1）trop facile (B1): « Certains y voient un appauvrissement. Moi, j'y vois plutôt une compétence » = option B.
- **L28-1#5**（B1）trop facile (B1): « on peut être un écrivain de langue française à part entière sans imiter Paris » = option C copiée.
- **L28-2#2**（B1）trop facile (B1): « le dépanneur, la petite épicerie du coin, ouverte tard le soir » est donné en toutes lettres.
- **L28-2#4**（B1）trop facile (B1): « le verbe ambiancer est désormais entré dans les dictionnaires » = option A. Redondant avec R28-1 (ambiancer, essencerie dans les dictionnaires).
- **L28-2#5**（B1）trop facile (B1): « c'est le système le plus cohérent » = option A littérale.
- **L28-2#6**（B1）trop facile (B1): « plutôt rassurant … la langue vit partout » = option C copiée.
- **L28-3#1**（B1）trop facile (B1): « chacun ne peut envoyer qu'un seul texte » = option A littérale.
- **R29-1#3**（B1）trop facile (B1): « Ils n'ont pas cessé d'écouter ; ils écoutent autrement » = option A, citation recopiée.
- **R29-2#4**（B1）trop facile (B1): « les algorithmes … nous servent davantage de ce que nous avons déjà aimé » = option B, quasi mot pour mot.
- **R29-3#4**（B1）trop facile (B1): « Une culture qui ne se protège pas se dissout » = énoncé reformulé a minima.
- **R29-3#6**（B1）trop facile (B1): « obliger ces services à la mettre en avant » = « les obligations devraient viser les services en ligne », repérage direct.
- **R29-3#7**（B1）trop facile (B1): « à mieux rémunérer les artistes » est repris tel quel ; l'item se loge dans la même phrase que R29-3#6 (redondance partielle).
- **L29-1#3**（B1）trop facile (B1): « hors antenne, l'équipe lui donne les coordonnées de services d'écoute spécialisés » = option A littérale.
- **L29-1#4**（B1）trop facile (B1): « chacun peut s'exprimer, à condition de respecter les autres » = option B littérale.
- **L29-1#6**（B1）trop facile (B1): « Les auditeurs ont envoyé des centaines de messages, et la station a finalement décidé de la maintenir » = option A. Tics de transcription (« Alors, », « Bref, », « Bon, », « Euh… »).
- **L29-2#2**（B1）trop facile (B1): « on l'écoute quand on veut, en différé » explicite la formule dans la même phrase.
- **L29-2#4**（B1）trop facile (B1): « moins de un sur cent rapporterait de quoi payer un salaire » ; redondant avec R29-1#6 (peu de podcasts rapportent). Incohérence de chiffres entre textes : L29-2 « quatre internautes sur dix en écoutent chaque semaine » vs R29-1 « un Français sur trois chaque mois » (l'hebdomadaire ne peut dépasser le mensuel).
- **L29-2#5**（B1）trop facile (B1): « a brusquement changé de stratégie et abandonné leurs émissions » = option A littérale.
- **L29-3#3**（B1）trop facile (B1): « la seule station à couvrir l'actualité des villages de la haute vallée » = option A. Note de texte : tic « trente… non, quarante ans » artificiel dans un flash d'information.
- **L29-3#7**（B1）trop facile (B1): « ils se mettent aussi à douter des vraies » = option B littérale.
- **R30-1#5**（B1）trop facile (B1): « Ces mesures sauvent des vies, mais elles ne modifient pas la ville elle-même » = option A, phrase recopiée.
- **R30-2#4**（B1）trop facile (B1): « juxtapose, sans hiérarchie, une famine, un fait divers … » = « mêler sans hiérarchie le tragique et le futile », paraphrase minimale.
- **R30-3#1**（B1）trop facile (B1): « décidée en vingt-quatre heures » = « précipitée », synonymie directe.
- **R30-3#2**（B1）trop facile (B1): « Tout dépendra du contexte » : seule Séverine emploie le mot, repérage direct.
- **L30-1#4**（B1）trop facile (B1): « Les grandes nouvelles internationales, on les entend déjà partout » = option A littérale.
- **L30-1#5**（B1）trop facile (B1): « je ne m'informe presque plus … je me sens mieux » = option C littérale.
- **L30-1#6**（B1）trop facile (B1): « Ce que j'aime, c'est qu'elle a une fin » : la question reprend la phrase telle quelle. Note de texte : tics « Euh… » et concessive artificielle (« Bien qu'il soit de plus en plus cher »).
- **L30-2#2**（B1）trop facile (B1): « il faut lire, écouter des points de vue différents, laisser passer un peu de temps » = option A copiée.
- **L30-2#3**（B1）trop facile (B1): « je ne dis pas qu'il faut rester indifférent à tout » = option A, phrase reprise.
- **L30-2#4**（B1）trop facile (B1): « J'avais lu un titre, pas l'article » = option B littérale.
- **L30-2#7**（B1）trop facile (B1): « ce qui me gêne, c'est l'injonction permanente à se prononcer sur tout, tout de suite » = option C. Note de texte : concessives forcées (« Bien que mon message n'ait compté… », « Quoiqu'ils ne soient spécialistes… ») et marqueurs plaqués (« Eh bien », « Alors, les médias »).
- **L30-3#7**（B1）trop facile (B1): « la plupart marchaient ou roulaient à vélo … Très peu ont renoncé à leur voiture » = option C. Note : la doc 1 enchaîne quatre voix non identifiées, repérage difficile des « deuxième / troisième / dernière personne ».
- **R31-2#4**（B1）trop facile (B1): « sans que les intéressés aient pu y consentir » = option B littérale.
- **R31-2#7**（B1）trop facile (B1): « des parents fortunés offrant à leurs enfants des avantages biologiques » = option A, repérage direct.
- **R31-3#1**（B1）trop facile (B1): « neuf médicaments sur dix qui réussissent chez l'animal échouent ensuite chez l'être humain » = « peu fiables », seule Ursule en parle.
- **R31-3#3**（B1）trop facile (B1): « aucune culture de cellules ne reproduit la complexité d'un organisme entier » = énoncé quasi littéral.
- **R31-3#4**（B1）trop facile (B1): « la preuve qu'il est réellement utile » = « intérêt réel », synonymie directe.
- **R31-3#6**（B1）trop facile (B1): « prolonge un brevet » : seul Valère évoque l'intérêt commercial, repérage direct.
- **R31-3#7**（B1）trop facile (B1): « Ce n'est pas la science qui freine, c'est l'habitude » = « routine », synonymie élémentaire.
- **L31-1#2**（B1）trop facile (B1): « aucun endroit où trouver des réponses à la fois fiables et accessibles » = option B copiée. Note de texte : tic « quatre… non, cinq ans » et « Alors, première question ».
- **L31-1#3**（B1）trop facile (B1): « ne sont prises en compte nulle part » = option A littérale.
- **L31-1#4**（B1）trop facile (B1): « je découvre souvent des points que je n'avais pas vraiment compris moi-même » = option A.
- **L31-1#6**（B1）trop facile (B1): « créent des attentes qui seront forcément déçues … la confiance du public en souffre » = option C.
- **L31-2#5**（B1）trop facile (B1): « Tout dépend du point de départ que l'on retient » = option B littérale. Note de texte : chronique mal construite (« Puisqu'il me reste une minute… troisième piège », puis « Revenons … au deuxième piège »), et tic « cinq… non, six heures ».
- **L31-3#1**（B1）trop facile (B1): « cette confiance varie fortement selon les domaines » = option A littérale.
- **R32-1#3**（B1）trop facile (B1): « salaire … à peine neuf cents euros » et « temps passé sur la route pas rémunéré » = option B, deux repérages littéraux.
- **R32-1#7**（B1）trop facile (B1): « les démarches sont longues et les artisans manquent » = option C mot pour mot.
- **R32-2#7**（B1）trop facile (B1): « souvent écrits par des gens qui ont les moyens de ralentir » = option C littérale.
- **R32-3#1**（B1）trop facile (B1): « c'est grâce à lui que je parle à d'autres personnes » = énoncé presque identique.
- **R32-3#3**（B1）trop facile (B1): « on oublie qu'ils ont des besoins d'animaux » = énoncé reformulé a minima.
- **R32-3#5**（B1）trop facile (B1): « Notre tendresse est très sélective » = « compassion … pas de la même façon », synonymie directe.
- **R32-3#7**（B1）trop facile (B1): « les propriétaires d'animaux sont moins isolés et en meilleure santé » est recopié.
- **L32-1#1**（B1）trop facile (B1): la question du présentateur (« faut-il verser une aide financière à tous les jeunes de 18 à 25 ans ») est recopiée dans l'option A. Note de texte : tics (« Écoutez, » deux fois, « Euh… »).
- **L32-1#2**（B1）trop facile (B1): « la tranche d'âge la plus touchée par la pauvreté » + « aucun revenu minimum » = option B littérale.
- **L32-1#3**（B1）trop facile (B1): « une aide versée à tous coûterait très cher » = « le prix d'une mesure accordée à chacun », paraphrase minimale.
- **L32-2#3**（B1）trop facile (B1): « chacun met ce qu'il veut dans une boîte … les gens donnent plutôt plus » = option A.
- **L32-2#7**（B1）trop facile (B1): « Les bénévoles s'épuisent un peu, et les recettes suffisent tout juste » = option B littérale. Note de texte : tics (« Bon, », « sept… non, huit ans », « Alors ici ») et registre artificiel (« non sans émotion », « pour ne pas dire réticente »).
- **R33-1#5**（B1）trop facile (B1): « d'identifier une personne en quelques minutes » = option A, formulation reprise.
- **R33-2#2**（B1）trop facile (B1): « Magistrate pendant vingt ans, spécialisée dans les affaires de cyberharcèlement » = option B, repérage direct.
- **R33-2#4**（B1）trop facile (B1): « c'est faute d'enquêteurs, de temps, et de coopération de plateformes » = option C, quasi mot pour mot.
- **R33-3#1**（B1）trop facile (B1): « Une recommandation qui ignore les conditions réelles de vie des familles » = énoncé presque identique ; redondant avec R33-3#7 (même passage d'Arsène).
- **R33-3#3**（B1）trop facile (B1): « Le cerveau d'un tout-petit se construit dans l'échange … Aucun écran ne fournit cela » = énoncé reformulé a minima.
- **R33-3#4**（B1）trop facile (B1): « Le problème n'est pas tant l'écran de l'enfant que celui de l'adulte » = énoncé calqué.
- **R33-3#5**（B1）trop facile (B1): « les études sont concordantes » = « données scientifiques suffisamment claires », synonymie directe.
- **R33-3#7**（B1）trop facile (B1): « Ceux qui rédigent ces rapports ont souvent une personne pour les aider » = énoncé mot pour mot.
- **L33-1#2**（B1）trop facile (B1): « ils continuent le soir, la nuit, le week-end » = option A littérale. Note de texte : tics (« À onze ou onze… non, douze ans » absurde, « Vous savez » trois fois, « Écoutez », « Bon, »).
- **L33-1#3**（B1）trop facile (B1): « il faudrait vérifier l'identité de tous les utilisateurs » = option C.
- **L33-1#5**（B1）trop facile (B1): « la loi peut aider les parents, je l'admets » = option C littérale.
- **L33-1#8**（B1）trop facile (B1): « C'est indispensable, mais ça prend du temps » = option B reprise.
- **L33-2#1**（B1）trop facile (B1): « les courriels ne sont plus distribués entre vingt heures et sept heures » = option C littérale.
- **L33-2#2**（B1）trop facile (B1): « beaucoup se sentaient obligés de répondre immédiatement, de peur de passer pour peu motivés » = option B.
- **L33-2#4**（B1）trop facile (B1): « on téléphone. Chaque service a un cadre d'astreinte » = option B littérale.
- **L33-2#6**（B1）trop facile (B1): « aucun n'est parti. Plusieurs nous ont même demandé comment nous avions fait » = option A. Note de texte : incohérence entre « on ne peut plus ni lire ni envoyer de courriels » et les exceptions/compromis d'envoi différé ; tics « Euh… » à trois reprises.
- **L33-3#1**（B1）trop facile (B1): « Vous êtes mal à l'aise avec Internet ? » = option B littérale.
- **L33-3#3**（B1）trop facile (B1): « il fonctionnait pendant les pannes d'électricité » = option A littérale.
- **L33-3#4**（B1）trop facile (B1): « pensez à une personne âgée … téléassistance » = option A copiée.
- **R34-1#3**（B1）trop facile (B1): « tournent autour jusqu'à l'épuisement ; un seul réverbère en tue plusieurs centaines » = option B, repérage direct.
- **R34-1#6**（B1）trop facile (B1): « n'a constaté aucune augmentation de la délinquance » = option B, quasi mot pour mot.
- **R34-1#8**（B1）trop facile (B1): « se demander, lampe par lampe, si elle est nécessaire » = option C littérale.
- **R34-3#1**（B1）trop facile (B1): « La circulation se reportera sur les rues voisines » = « déplacer le problème vers d'autres rues », repérage direct.
- **R34-3#5**（B1）trop facile (B1): « un prix bien modeste » = « effort faible par rapport au bénéfice », synonymie élémentaire.
- **R34-3#6**（B1）trop facile (B1): « une zone de dépose rapide à proximité » = énoncé presque identique.
- **L34-1#1**（B1）trop facile (B1): « la mairie veut rendre piétonne la rue principale » = option C littérale. Note de texte : tics (« trois… non, deux ans », « Euh… », « Bon, ») et finalité plaquée (« dans le but de ne perdre aucun client »).
- **L34-1#2**（B1）trop facile (B1): « ils iront au centre commercial à la sortie de la ville » = option B littérale.
- **L34-1#3**（B1）trop facile (B1): « une idée … souvent fausse : celle selon laquelle les clients en voiture dépensent davantage » = option C.
- **L34-1#5**（B1）trop facile (B1): « un parking à l'entrée du centre et une navette gratuite » = option A, reformulation minimale.
- **L34-1#6**（B1）trop facile (B1): « présenté le projet comme une décision déjà prise » = option C copiée.
- **L34-2#2**（B1）trop facile (B1): « de manière à pouvoir citer des exemples concrets » = option B.
- **L34-2#3**（B1）trop facile (B1): « une lettre agressive met le destinataire sur la défensive » = option C, simple synonymie.
- **L34-2#4**（B1）trop facile (B1): « ce document prouvera que vous avez tenté de régler le problème à l'amiable » = option A copiée.
- **L34-2#8**（B1）trop facile (B1): « Solliciter un rendez-vous, c'est montrer qu'on cherche une solution, pas un coupable » = option C. Note de texte : doublon thématique avec R27-2, L27-1 et L27-2 (courrier factuel, courtois, recommandé, trace écrite) ; tics (« seize… non, quinze jours », « Bon, »).
- **R35-1#4**（B1）trop facile (B1): « de peur de devenir la cible suivante » = option C, formulation reprise telle quelle.
- **R35-3#1**（B1）trop facile (B1): « L'été creuse les écarts que nous tentons de réduire » = énoncé reformulé a minima.
- **R35-3#3**（B1）trop facile (B1): « Le problème n'est pas la durée des vacances, mais ce que l'on y propose » = énoncé presque identique.
- **R35-3#4**（B1）trop facile (B1): « les bâtiments ne sont pas conçus pour accueillir des enfants en plein été » = « locaux non adaptés aux fortes chaleurs ».
- **R35-3#7**（B1）trop facile (B1): « qui s'ennuie un peu et invente des jeux » = « un peu d'ennui … bénéfique », repérage direct.
- **L35-1#2**（B1）trop facile (B1): « une copie très annotée n'était pratiquement jamais relue par l'élève » = option A. Note de texte : tics (« trois… non, deux ans », « Franchement » deux fois, « En fait »).
- **L35-1#3**（B1）trop facile (B1): « et c'est le plus important, on ne lui demande rien en retour » = option A, formule reprise dans la question.
- **L35-1#5**（B1）trop facile (B1): « ont nettement progressé, surtout les plus faibles » = option C littérale.
- **L35-1#8**（B1）trop facile (B1): « Mieux vaut corriger moins, et faire travailler davantage l'élève » = option A, reformulation minimale.
- **L35-2#2**（B1）trop facile (B1): « à l'oral, on n'entend presque jamais la différence » = option B littérale.
- **L35-2#3**（B1）trop facile (B1): « certains linguistes proposent de rendre le participe invariable avec avoir » = option A copiée. Note : thème (accord du participe passé / orthographe) déjà traité en R28-3 et L28-3 (jour 28) ; doublon inter-jours.
- **L35-2#5**（B1）trop facile (B1): « près de quatre-vingts heures de classe » = « prend un temps de classe considérable ».
- **L35-3#1**（B1）trop facile (B1): « Ils ne rédigeront pas vos travaux à votre place » = option C littérale.
- **L35-3#3**（B1）trop facile (B1): « ils viennent chercher un lieu » = option C littérale.
- **L35-3#4**（B1）trop facile (B1): « le silence des autres les oblige » = option A, repérage direct.
- **L35-3#8**（B1）trop facile (B1): « l'exactitude des faits, l'honnêteté des arguments » = option C littérale.
- **R36-1#1**（B1）trop facile (B1): repérage littéral du premier paragraphe.
- **R36-1#8**（B1）trop facile (B1): la réponse reprend presque mot pour mot le texte.
- **R36-3#3**（B1）trop facile (B1): « c'est offrir ces clients à des plateformes » se repère littéralement.
- **R36-3#4**（B1）trop facile (B1): repérage littéral.
- **R36-3#5**（B1）trop facile (B1): repérage littéral.
- **R36-3#7**（B1）trop facile (B1): « Ce sont surtout des femmes » est littéral.
- **L36-1#2**（B1）trop facile (B1): « apprendre et se sentir utile » est repris tel quel.
- **L36-1#3**（B1）trop facile (B1): « prudence » est repris tel quel.
- **L36-1#4**（B1）trop facile (B1): « ne rendra pas forcément » est littéral.
- **L36-1#5**（B1）trop facile (B1): « méthodes de management n'ont pas suivi » est littéral.
- **L36-1#6**（B1）trop facile (B1): « arrêter de raisonner en termes de générations » est littéral.
- **L36-1#8**（B1）trop facile (B1): « expliquer le sens des missions » est littéral. Transcription avec tics (Bref, Alors, Bon, En fait) et « Étant donné que » forcé.
- **L36-2#1**（B1）trop facile (B1): définition donnée mot pour mot (« rester au bureau plus longtemps que nécessaire »). Artefact « trente… non, vingt heures ».
- **L36-2#2**（B1）trop facile (B1): « a peur d'être mal jugé s'il part plus tôt » repris littéralement.
- **L36-2#3**（B1）trop facile (B1): énumération littérale (erreurs, tomber malade).
- **L36-3#2**（B1）trop facile (B1): « surtout la confiance accordée aux équipes » est littéral.
- **R37-1#2**（B1）trop facile (B1): « en retard sur ses voisins » est repris presque mot pour mot.
- **R37-1#3**（B1）trop facile (B1): « plus fort et plus régulièrement » = option A littérale.
- **R37-1#4**（B1）trop facile (B1): « meilleurs lieux de pêche » = option B littérale.
- **R37-2#7**（B1）trop facile (B1): « l'opposition s'effondre » = « hostilité disparaît presque », simple repérage.
- **R37-3#5**（B1）trop facile (B1): « évacuations médicales, transports d'organes » repérage littéral.
- **L37-1#1**（B1）trop facile (B1): la question du présentateur est reprise telle quelle. Transcription : tics « Alors, » « Bref, » « Écoutez, » « Franchement » et artefact « trois… non, deux fois ».
- **L37-1#2**（B1）trop facile (B1): « ne reflète pas du tout le coût réel » littéral.
- **L37-1#3**（B1）trop facile (B1): « familles modestes… renonceraient » littéral.
- **L37-1#4**（B1）trop facile (B1): « la taxe augmenterait à chaque vol supplémentaire » littéral.
- **L37-2#2**（B1）trop facile (B1): « endettée pour des décennies » littéral. Artefact « neuf… non, dix ans ».
- **L37-3#1**（B1）trop facile (B1): « deux semaines de congé » littéral ; redondant avec L37-1#7 (Delaunay : une semaine de congé, deux jours de transport).
- **R38-1#8**（B1）trop facile (B1): « un moment partagé / en parler » reprend la phrase presque mot pour mot.
- **R38-3#2**（B1）trop facile (B1): « l'écriture d'un scénario, la composition musicale… » est repris tel quel.
- **L38-1#1**（B1）trop facile (B1): la question de l'animateur est reprise. Transcription : tics « Alors, » « Écoutez, » « Euh… » « Franchement » « Bon, » « En fait » et artefact « onze… non, douze ans ».
- **L38-1#2**（B1）trop facile (B1): « grâce à une trentaine de bénévoles » littéral.
- **L38-1#4**（B1）trop facile (B1): « sinon on ne tiendrait pas » littéral.
- **L38-2#2**（B1）trop facile (B1): « regard un peu inquiet » repris tel quel.
- **L38-2#3**（B1）trop facile (B1): « le joueur n'est pas spectateur : il agit » littéral.
- **L38-2#5**（B1）trop facile (B1): « adolescents qu'elle n'avait jamais réussi à faire entrer » littéral.
- **L38-3#1**（B1）trop facile (B1): « Nouveauté cette année » signale directement la réponse. Doc 1 : tour de lieux sans enjeu.
- **L38-3#6**（B1）trop facile (B1): « la lecture est une affaire silencieuse et privée » littéral.
- **R39-1#6**（B1）trop facile (B1): « plus diplômés et plus aisés » = « diplômé… revenus confortables », repérage littéral.
- **R39-1#7**（B1）trop facile (B1): « dépendre davantage des financements publics » repris tel quel.
- **R39-1#8**（B1）trop facile (B1): « se méfient des institutions » littéral.
- **R39-2#4**（B1）trop facile (B1): « le cerveau ne se met pas au repos… relie des idées éloignées » repris mot pour mot.
- **R39-3#2**（B1）trop facile (B1): « quinze secondes, à cinq mètres » : repérage sans reformulation.
- **R39-3#4**（B1）trop facile (B1): « Qu'on allonge plutôt les horaires » littéral.
- **R39-3#6**（B1）trop facile (B1): « Une œuvre demande du silence et du temps » littéral.
- **R39-3#7**（B1）trop facile (B1): « Un musée national appartient à tous » littéral.
- **L39-1#1**（B1）trop facile (B1): la réponse reprend « change de visage » dès la première réplique. Redondant avec R39-1 (même sujet : bénévolat stable, missions courtes, postes de président). Transcription : « Vous savez, » « Eh bien, » « Alors, » « Bon, » « En fait, » et artefact « trente… non, vingt ans ». Incohérence : « un dernier mot » est suivi d'une nouvelle question et d'un nouveau développement.
- **L39-1#6**（B1）trop facile (B1): « comptabilité de vingt associations » littéral.
- **L39-2#3**（B1）trop facile (B1): « un arbre met vingt ans à donner de l'ombre » littéral.
- **L39-3#1**（B1）trop facile (B1): « un vélo sur trois reste au garage faute d'entretien » littéral.
- **R40-1#1**（B1）trop facile (B1): la définition est donnée mot pour mot (« vendre le service qu'ils rendent »).
- **R40-1#3**（B1）trop facile (B1): « tout avantage à le rendre durable » = option A littérale.
- **R40-1#7**（B1）trop facile (B1): « dépendre d'un fournisseur » littéral.
- **R40-2#2**（B1）trop facile (B1): « a pris une nuance de condescendance » = « teinté de dédain », simple synonymie.
- **R40-2#3**（B1）trop facile (B1): « il est craintif » littéral.
- **R40-2#8**（B1）trop facile (B1): « elle ne se voit pas… ne laisse pas de trace » littéral. Texte : la citation attribuée à Alain (« la politesse est une gymnastique, et la bonté un courage ») est douteuse/non vérifiable.
- **R40-3#1**（B1）trop facile (B1): « nous savons si un cours est clair » littéral.
- **R40-3#6**（B1）trop facile (B1): « commentaires écrits, souvent plus utiles que les chiffres » littéral.
- **L40-1#2**（B1）trop facile (B1): « ne se soignaient tout simplement plus » littéral.
- **L40-1#3**（B1）trop facile (B1): « le fait de ne pas être seul » littéral.
- **L40-1#4**（B1）trop facile (B1): « c'est toute une famille qui déménage » littéral.
- **L40-2#1**（B1）trop facile (B1): « à peine douze joueuses » → « trois équipes », chiffres repris tels quels. Option A mal formulée (« effectifs passer d'une douzaine à trois équipes » mélange deux unités). Transcription : « Vous savez, tout est réglé, alors ? » incongru ; tics « Écoutez » « Euh… » « Franchement » ×2 ; artefact « cinq… non, six ans ».
- **L40-2#2**（B1）trop facile (B1): « depuis que… retransmises » littéral.
- **L40-2#3**（B1）trop facile (B1): « le principal problème, ce sont les installations » littéral.
- **L40-2#5**（B1）trop facile (B1): « que les subventions dépendent du partage » littéral.
- **L40-2#6**（B1）trop facile (B1): « les horaires se sont libérés » littéral.
- **L40-2#7**（B1）trop facile (B1): « les remarques ont disparu » littéral.
- **L40-3#5**（B1）trop facile (B1): « on nous traite comme un service » littéral. Doc. 2 redondant avec R39-1/L39-1 (bénévoles moins disponibles, engagement ponctuel).
- **R41-1#2**（B1）trop facile (B1): « abandon de terres agricoles… reconquérir » = option B littérale.
- **R41-1#3**（B1）trop facile (B1): « manque d'eau… parasites » repris tel quel.
- **R41-1#7**（B1）trop facile (B1): « la plupart possèdent moins de quatre hectares » = « propriété éclatée », simple repérage.
- **R41-2#3**（B1）trop facile (B1): « bois mort… abrite un quart des espèces » littéral.
- **R41-3#1**（B1）trop facile (B1): « le seul jour où peuvent chasser ceux qui travaillent » littéral.
- **R41-3#2**（B1）trop facile (B1): « divisé par trois en vingt ans » littéral.
- **R41-3#3**（B1）trop facile (B1): « je ne suis jamais tranquille » littéral.
- **L41-1#3**（B1）trop facile (B1): « les journées sont plus longues… mal vécu » littéral.
- **L41-1#4**（B1）trop facile (B1): « chaque équipe organise son planning » littéral.
- **L41-1#6**（B1）trop facile (B1): « il a fallu assurer des permanences » littéral.
- **L41-2#2**（B1）trop facile (B1): « l'horloge interne se décale » littéral.
- **L41-2#3**（B1）trop facile (B1): « l'absence de limite » littéral.
- **L41-2#4**（B1）trop facile (B1): la question reprend la formule du texte (« on en parle moins »).
- **L41-2#5**（B1）trop facile (B1): « Elle soulage, mais elle entretient le problème » littéral.
- **L41-2#8**（B1）trop facile (B1): « les cours commencent un peu plus tard » littéral. Transcription : « huit à neuf… non, dix heures » incohérent ; clôture « bonne nuit à tous nos auditeurs » incongrue pour une chronique « ce matin ».
- **L41-3#2**（B1）trop facile (B1): « réduire de moitié la consommation d'énergie » littéral.
- **R42-1#2**（B1）trop facile (B1): « a précédé la pandémie, qui l'a amplifiée sans la créer » est repris presque mot pour mot.
- **R42-2#7**（B1）trop facile (B1): « tout le monde lit pendant quinze minutes » = « réunir tout le monde chaque jour autour d'une lecture libre », repérage littéral.
- **R42-3#1**（B1）trop facile (B1): « c'est pénaliser les lecteurs modestes » littéral.
- **R42-3#2**（B1）trop facile (B1): « l'auteur est payé une fois, l'intermédiaire cinq » littéral.
- **R42-3#3**（B1）trop facile (B1): « moins de deux ans après leur parution » = « ouvrages récents », repérage.
- **R42-3#4**（B1）trop facile (B1): « un livre revendu est un livre qui n'est pas jeté » littéral.
- **R42-3#6**（B1）trop facile (B1): « lu par trois fois plus de personnes » littéral ; redondant avec #2 (même locuteur).
- **R42-3#7**（B1）trop facile (B1): « le prix de quatre repas » littéral ; l'énoncé (« Elle ») désigne la locutrice, repérage sans compréhension.
- **L42-1#2**（B1）trop facile (B1): « la première, c'est de ne pas répondre à toute la consigne » littéral.
- **L42-1#4**（B1）trop facile (B1): « commencent… puis glissent vers des expressions familières » littéral. Redondant avec #5 (même thème du registre traité deux fois dans le document).
- **L42-1#7**（B1）trop facile (B1): « plusieurs passages courts, chacun avec un objectif » littéral.
- **L42-2#2**（B1）trop facile (B1): « par analogie avec "avant que" » littéral.
- **L42-2#4**（B1）trop facile (B1): « elles ne se construisent pas de la même façon » littéral.
- **L42-2#5**（B1）trop facile (B1): « remplacez-le par "bien que" » littéral.
- **L42-3#2**（B1）trop facile (B1): « afin de pouvoir comparer vos erreurs » littéral. Document redondant avec L42-1 (erreurs récurrentes, correction écrite).
- **R43-1#2**（B1）trop facile (B1): « défendues avec passion… 2 % des voyageurs » repris tel quel.
- **R43-1#7**（B1）trop facile (B1): « émet davantage qu'un car bien rempli » littéral.
- **R43-2#6**（B1）trop facile (B1): « un tiers… près des deux tiers » littéral.
- **R43-3#1**（B1）trop facile (B1): « impôt sur ceux qui n'ont pas le choix » littéral.
- **R43-3#2**（B1）trop facile (B1): « a réduit la circulation d'un cinquième » littéral.
- **R43-3#3**（B1）trop facile (B1): « l'alternative existe avant, pas après » littéral.
- **R43-3#4**（B1）trop facile (B1): « ont vu leur chiffre d'affaires augmenter » littéral.
- **R43-3#6**（B1）trop facile (B1): « un essai de sept mois, puis un vote » littéral.
- **L43-1#2**（B1）trop facile (B1): « il y a d'abord une raison évidente : la prise de conscience climatique » littéral.
- **L43-1#3**（B1）trop facile (B1): « coûtaient cher et rapportaient peu » littéral.
- **L43-1#4**（B1）trop facile (B1): « les prix restent élevés… retards fréquents » littéral.
- **L43-1#5**（B1）trop facile (B1): « réseaux nationaux qui ne sont pas toujours bien coordonnés » littéral.
- **L43-2#2**（B1）trop facile (B1): « romans lus par plaisir… baisse » littéral.
- **L43-2#3**（B1）trop facile (B1): « l'écart se creuse surtout chez les garçons, après treize ans » littéral.
- **L43-2#4**（B1）trop facile (B1): « ce n'est pas le goût qui manque, c'est le temps » littéral.
- **L43-2#7**（B1）trop facile (B1): « c'est cette capacité-là qui inquiète les enseignants » littéral.
- **L43-3#3**（B1）trop facile (B1): « à condition qu'on garde au moins un point de vente physique par quartier » littéral.
- **L43-3#5**（B1）trop facile (B1): « à condition qu'on puisse les charger ailleurs » littéral.
- **R44-1#2**（B1）trop facile (B1): « devrait encore tripler d'ici 2060 » repris tel quel.
- **R44-1#3**（B1）trop facile (B1): « 9 % seulement » = « inférieure à un dixième », simple conversion de chiffre.
- **R44-1#5**（B1）trop facile (B1): « la matière neuve… coûte moins cher » littéral.
- **R44-2#4**（B1）trop facile (B1): « permettrait de protéger des dizaines de ses congénères dans leur milieu » littéral.
- **R44-2#6**（B1）trop facile (B1): « Aucun ne survivrait dans la nature » littéral.
- **R44-3#2**（B1）trop facile (B1): « une poignée de multinationales détenant les brevets » littéral.
- **R44-3#3**（B1）trop facile (B1): « pour dans cinq ans depuis quinze ans » littéral.
- **R44-3#4**（B1）trop facile (B1): « la vraie question est d'en manger moins » littéral.
- **R44-3#5**（B1）trop facile (B1): « Le naturel est une notion très relative » littéral.
- **R44-3#6**（B1）trop facile (B1): « Lentilles, pois chiches, haricots existent déjà » littéral.
- **R44-3#7**（B1）trop facile (B1): « Mes bêtes entretiennent des paysages » littéral.
- **L44-1#1**（B1）trop facile (B1): la question de l'animateur est reprise telle quelle dans l'option A. Transcription : « Bref, pour en débattre » incongru, « Alors, » « Bon, » ; artefact « deux… non, trois fois plus cher » ; incohérence : l'option « rendre le commerce plus accessible » (voitures lourdes stationnent moins longtemps) est avancée sans fondement.
- **L44-1#2**（B1）trop facile (B1): « prennent plus de place, abîment la chaussée, plus dangereuses » littéral.
- **L44-1#5**（B1）trop facile (B1): « on n'a pas vraiment consulté les automobilistes » littéral.
- **L44-1#7**（B1）trop facile (B1): « sécurisation des trajets scolaires » littéral.
- **L44-2#4**（B1）trop facile (B1): « le jargon sert à impressionner plutôt qu'à communiquer » littéral.
- **L44-2#7**（B1）trop facile (B1): « il savait parfaitement adapter sa langue à la situation » littéral.
- **L44-3#8**（B1）trop facile (B1): « Le danger… vient de l'alignement » littéral.
- **R45-1#2**（B1）trop facile (B1): « tiré au sort sur les listes électorales » = « désignée par le hasard », simple synonymie.
- **R45-1#3**（B1）trop facile (B1): « leur voix pèse autant que celle des juges » littéral.
- **R45-2#2**（B1）trop facile (B1): « J'ai dirigé pendant dix-neuf ans des établissements pénitentiaires » littéral, aucune compréhension requise.
- **R45-3#6**（B1）trop facile (B1): « elle sélectionne les affaires les plus sensationnelles » littéral.
- **R45-3#7**（B1）trop facile (B1): « archives irremplaçables » littéral.
- **L45-1#1**（B1）trop facile (B1): la question de l'animateur reprend la réponse (« comment réduire ce gaspillage »). Transcription : « Franchement » « Vous savez » « Disons que » ; artefact « trois… non, deux semaines ».
- **L45-1#3**（B1）trop facile (B1): « le temps de repas était trop court » littéral.
- **L45-1#4**（B1）trop facile (B1): « comité des menus… chaque mois » littéral.
- **L45-1#7**（B1）trop facile (B1): « l'impression qu'on critiquait leur travail » littéral.
- **L45-1#8**（B1）trop facile (B1): « Commencer par mesurer » littéral.
- **L45-2#1**（B1）trop facile (B1): « une relique… aujourd'hui les ventes progressent » littéral.
- **L45-2#7**（B1）trop facile (B1): « n'ont même pas de platine » littéral.
- **L45-3#1**（B1）trop facile (B1): « au moins dix-huit ans… deux soirées » littéral (annonce de niveau B1).
- **L45-3#2**（B1）trop facile (B1): « un accès gratuit aux concerts » littéral.
- **R46-1#3**（B1）trop facile (B1): « un cinquième… près des deux tiers » repris tel quel.
- **R46-1#7**（B1）trop facile (B1): « elles interviennent trop tard » littéral.
- **R46-2#5**（B1）trop facile (B1): « l'échec devient une faute » littéral.
- **R46-2#7**（B1）trop facile (B1): « bon critère pour attribuer les fonctions… mauvais pour mesurer la valeur » littéral. Texte : l'étude des « trente millions de mots » est contestée scientifiquement.
- **R46-3#1**（B1）trop facile (B1): « l'élève ignore ce qu'il sait faire et ce qui lui manque » littéral.
- **R46-3#2**（B1）trop facile (B1): « quarante compétences… cent cinquante élèves » littéral.
- **R46-3#3**（B1）trop facile (B1): « les quatre niveaux écrasent les différences » littéral.
- **R46-3#7**（B1）trop facile (B1): « Mais il aurait eu combien ? » littéral.
- **L46-1#2**（B1）trop facile (B1): « presque aussi fréquent chez les 18-30 ans » littéral.
- **L46-1#3**（B1）trop facile (B1): « décalage entre les relations qu'on a et celles qu'on voudrait » littéral.
- **L46-1#5**（B1）trop facile (B1): « l'écran remplace les rencontres au lieu de les prolonger » littéral.
- **L46-1#8**（B1）trop facile (B1): « relations concentrées sur le travail et sur leur conjointe » littéral.
- **L46-2#2**（B1）trop facile (B1): « familles avec enfants… personnes seules » littéral.
- **L46-2#4**（B1）trop facile (B1): « il faut du temps, de la patience et un capital » littéral.
- **L46-2#6**（B1）trop facile (B1): « Personne n'a organisé tout ça : c'est venu naturellement » littéral.
- **L46-2#8**（B1）trop facile (B1): « les banques demeurent frileuses » littéral. Transcription : « Alors, oui, alors, » « Bon, » « Eh bien, » « Disons que » ; artefact « quatre… non, cinq ans » ; registre écrit forcé (« serais-je tentée de dire », « Nul ne s'en étonnera », « hélas »). Thème (solitude, lien intergénérationnel) redondant avec L46-1 et L46-3.
- **L46-3#3**（B1）trop facile (B1): « je n'ai personne à qui parler » après « des centaines de contacts » littéral. Doc. 2 redondant avec L46-1 (jeunes seuls, comparaison sur réseaux).
- **L46-3#5**（B1）trop facile (B1): « il faut recréer des occasions » littéral.
- **R47-1#2**（B1）trop facile (B1): « présumée avoir consenti… à moins qu'elle n'ait exprimé son opposition » = option C littérale.
- **R47-1#3**（B1）trop facile (B1): « le cerveau ait cessé de fonctionner alors que le cœur bat encore » littéral.
- **R47-1#5**（B1）trop facile (B1): « ils ne savent pas ce que voulait la personne… ils refusent » littéral.
- **R47-1#6**（B1）trop facile (B1): « accueil… froid ou expéditif » = « distant ou précipité », simple synonymie.
- **R47-2#2**（B1）trop facile (B1): « la date ne peut pas être repoussée » littéral.
- **R47-2#4**（B1）trop facile (B1): « Londres a reçu moins d'étrangers » littéral.
- **R47-2#5**（B1）trop facile (B1): « précisément parce que les exemples sont rares » littéral.
- **R47-2#6**（B1）trop facile (B1): « se déclarent plus heureux pendant l'événement » littéral.
- **R47-3#2**（B1）trop facile (B1): « s'entraînent huit heures par jour » littéral.
- **R47-3#3**（B1）trop facile (B1): « un jeu vidéo est un produit commercial » littéral.
- **R47-3#6**（B1）trop facile (B1): « elles n'ont pas besoin des anneaux » littéral.
- **L47-1#2**（B1）trop facile (B1): « ne peut pas offrir des conditions de vie dignes » littéral.
- **L47-1#5**（B1）trop facile (B1): « sans lui, certains petits cirques devront fermer » littéral.
- **L47-2#1**（B1）trop facile (B1): la question de l'animateur est reprise dans la réponse. Redondant avec L45-1 (peser ce qu'on jette, convaincre l'équipe de cuisine) : même structure et mêmes conseils. Transcription : « Euh… » ×2 « En fait, » « Vous savez, » « Écoutez, » « Bon, ».
- **L47-2#4**（B1）trop facile (B1): « coûts d'approvisionnement ont baissé… plus de main-d'œuvre » littéral.
- **R48-1#4**（B1）trop facile (B1): repérage littéral.
- **R48-2#4**（B1）trop facile (B1): repérage littéral.
- **R48-2#7**（B1）trop facile (B1): repérage littéral.
- **R48-3#1**（B1）trop facile (B1): citation littérale; #1 et #2 portent sur la même personne (Ysaline).
- **R48-3#2**（B1）trop facile (B1): citation littérale.
- **R48-3#3**（B1）trop facile (B1): citation littérale.
- **R48-3#4**（B1）trop facile (B1): citation littérale; redondant avec #6/#7 (Albane).
- **R48-3#6**（B1）trop facile (B1): citation littérale; redondant avec #4/#7.
- **R48-3#7**（B1）trop facile (B1): citation littérale; redondant avec #4/#6.
- **L48-1#3**（B1）trop facile (B1): littéral.
- **L48-2#1**（B1）trop facile (B1): sujet annoncé littéralement; thème redondant avec R48-3/L48-1 (tests ADN).
- **L48-2#7**（B1）trop facile (B1): « autorisé par un juge » repris mot pour mot.
- **L48-3#1**（B1）trop facile (B1): littéral.
- **R49-1#2**（B1）trop facile (B1): énumération littérale de la phrase.
- **R49-1#3**（B1）trop facile (B1): définition reprise littéralement.
- **R49-1#4**（B1）trop facile (B1): « égaux ou supérieurs à la moyenne » repris tel quel.
- **R49-1#6**（B1）trop facile (B1): « à qui l'on avait fait honte » littéral.
- **R49-2#2**（B1）trop facile (B1): « mélange d'émerveillement et d'inquiétude » repris littéralement.
- **R49-3#1**（B1）trop facile (B1): citation littérale.
- **R49-3#4**（B1）trop facile (B1): « n'ont pas été formées » littéral.
- **R49-3#5**（B1）trop facile (B1): « deux langues n'embrouillent pas un petit » littéral.
- **R49-3#6**（B1）trop facile (B1): « de toute façon » littéral.
- **L49-1#1**（B1）trop facile (B1): sujet annoncé dans la question de l'animateur.
- **L49-1#3**（B1）trop facile (B1): « une catégorie dont on parle moins » littéral.
- **L49-1#7**（B1）trop facile (B1): « ceux qui s'engagent dans les associations » littéral. Transcription : tic « Euh… » inséré au milieu d'une réponse, « deux… non, trois jours ».
- **L49-2#1**（B1）trop facile (B1): thème annoncé littéralement. Transcription : « Eh bien, ce n'est pas une activité réservée... » maladroit, tics (Vous savez, Bon, Écoutez), « trois… non, deux fois ».
- **L49-2#2**（B1）trop facile (B1): « Personne ne passe d'audition » littéral.
- **L49-3#1**（B1）trop facile (B1): « un sur cinq » littéral. Doc 1 : artefact « onze à seize… non, quinze ans ».
- **L49-3#2**（B1）trop facile (B1): « à l'heure du déjeuner » littéral.
- **L49-3#5**（B1）trop facile (B1): « plus attentifs » littéral.
- **R50-1#1**（B1）trop facile (B1): thème de l'article donné dès l'introduction.
- **R50-1#2**（B1）trop facile (B1): énumération littérale « communes, associations, coopératives ».
- **R50-1#3**（B1）trop facile (B1): phrase « le modèle économique s'est effondré » littérale.
- **R50-2#3**（B1）trop facile (B1): fonction évidente de l'énumération, aucune inférence.
- **R50-3#2**（B1）trop facile (B1): « vote des habitants » littéral.
- **R50-3#3**（B1）trop facile (B1): « plaque » littéral.
- **R50-3#4**（B1）trop facile (B1): « sa place est au musée » littéral.
- **R50-3#7**（B1）trop facile (B1): « mes ancêtres ont été déportés », « chaque matin » littéraux.
- **L50-1#1**（B1）trop facile (B1): sujet annoncé littéralement. Transcription : tic « Franchement, pour les aider », « Écoutez », « Vous savez, un dernier conseil ? » (puis la question suivante revient après « dernier »), « deux… non, trois fois ».
- **L50-1#5**（B1）trop facile (B1): « on la laisse de côté et on y revient plus tard » littéral.
- **L50-2#1**（B1）trop facile (B1): sujet donné dans la question de l'animateur. Transcription : « trois… non, deux ans », nombreux « Franchement » / « Bon » / « Euh… ». Le doc évoque le DALF, hors périmètre B2.
- **L50-2#5**（B1）trop facile (B1): « ce qui n'est pas dit » repris littéralement.
- **L50-3#5**（B1）trop facile (B1): « il sait se corriger seul » repris littéralement.

### B. 答案键/解析/歧义问题（12）

- **R03-3#6**（B2）Ambiguïté: Apolline accepte aussi le principe du paiement mais conteste ses modalités (mur payant, accès libre à l'intérêt général); l'énoncé peut lui être attribué.
- **L05-1#3**（B2）Ambiguïté: la question porte sur ce par quoi « l'agriculture intensive nuit d'abord »; l'option B (emploi de produits tuant les nuisibles = pesticides) est aussi une atteinte de l'agriculture intensive, que l'écologue qualifie d'« important ». Seul le mot « première » sépare A de B.
- **L18-1#3**（B2）clé légèrement surinterprétée : le texte dit « souvent, c'est une pièce à trois euros » (et « sept cas sur dix » réparés), pas que « la plupart » des pannes sont minimes ; A reste la meilleure option mais le quantificateur n'est pas prouvé par la justification.
- **L21-3#8**（B2）option A mal formée en français (« Voir travailler est exigeant et plus juste » : verbe sans objet, tournure elliptique) et « plus juste » n'est pas prouvé par la justification (« on a cessé d'exiger autre chose que le métier ») ; reformuler.
- **R22-1#2**（B2）la justification (« why ») est une remarque de grammaire sur l'accord du participe, qui ne prouve pas la clé ; et l'option A (« aucune loi ne permettait… ») n'est pas écartée par le texte, qui mentionne « une loi récente » : A reste défendable comme raison de l'impossibilité d'il y a dix ans.
- **R25-2#4**（B2+）Option C défendable : le texte dit bien que le jugement « dans l'urgence » n'est stable que vers vingt-cinq ans ; C n'est donc pas franchement fausse, seule la justification (« à froid ») permet de trancher. Distracteur trop proche du texte.
- **L25-2#1**（B2+）Justification faible : parmi les exemples (personnes âgées sans ordinateur, parents) figurent bien des publics fragiles, donc « pas que des publics fragiles » n'est pas prouvé par le passage ; l'item repose sur une inférence discutable.
- **R26-1#8**（B2+）Option C défendable : « déserter est un luxe » peut se comprendre comme « seuls ceux qui ont de l'argent peuvent se le permettre » (cf. R26-1#7 : emprunt étudiant). La justification ne prouve que la conséquence (« qui restera ? »), pas le sens de « luxe » ; la clé B n'est donc pas la seule lecture.
- **L28-1#6**（B2+）Exemple mal choisi : « je suis en route » (= bientôt arrivé) n'est pas une variante qui distingue le français ivoirien du français de Paris ; l'illustration ne soutient donc pas la thèse. Tics de transcription (« seize… non, quinze ans », « Franchement, », « Bon, »).
- **R37-3#1**（B2）Ambigu: Maximilien (« Peu importe que ces vols pèsent peu ») et Octave (« politique… considérable ») défendent aussi une valeur symbolique ; seul Nadia est négative, l'énoncé neutre « valeur symbolique » admet plusieurs réponses.
- **L48-3#7**（B2）justification qui ne prouve pas la clé : elle cite « salle comble » et « coûte du temps » (inconvénients), alors que la clé repose sur « commencent par apprendre ».
- **L50-2#4**（B2）la clé B dit « une amie » alors que le texte dit « colocataire » ; imprécision mineure.

### C. 与其他题/文档重复（redondance）（24）

- **W18-1**（B2+）erreur de français dans le modèle : « un dédommagement, dont je m'en remets à vous pour fixer le montant » est agrammatical (dont + en redondants) ; corriger en « dont je vous laisse fixer le montant » ou « pour lequel je m'en remets à vous ».
- **L20-2#6**（B2）redondant avec R20-1#6 (même fait : garage/prise vs appartement) ; les deux documents du jour répètent aussi dette carbone et poids de 2,5 t.
- **L20-2#7**（B2）redondant avec R20-1#4 et R20-1#5 (même exemple du modèle lourd de 2,5 tonnes et même conclusion « de quelle voiture a-t-on besoin »).
- **L22-3#4**（B2）redondant avec R22-1#4 (même constat : réservation gratuite, visiteurs plus satisfaits que prévu, pas de révolte) ; le document 2 reprend aussi R22-1#6 (équité de la réservation en ligne).
- **L22-3#5**（B2）redondant avec R22-1#6 (la réservation en ligne désavantage les voisins qui improvisent) et avec la solution de places réservées aux riverains déjà donnée dans R22-1.
- **L23-1#3**（B2）redondant avec R23-2 (même argument « coder tôt pour l'emploi » réfuté par l'obsolescence des langages) : mêmes faits et même contre-argument dans deux documents du même jour.
- **L23-3#3**（B2）redondant avec R23-1 : le document 2 reprend le retour de la Suède aux manuels et le « retour de balancier » déjà traités par l'article R23-1.
- **L23-3#4**（B2）redondant avec R23-1 (tablette utile selon la tâche, lecture longue moins bien comprise, formation des enseignants) : même contenu, même question.
- **W25-1**（B2+）Consigne peu DELF : elle impose des « généralisations précises » (consigne métalinguistique de grammaire) ; la checklist force les indéfinis. Le modèle reprend presque tous les arguments de R25-2 (travailler/payer des impôts à seize ans, exemple autrichien, habitude du premier vote) : redondance. Modèle de bon niveau B2+, français correct.
- **W28-1**（B2+）Contenu massivement recyclé de la journée (septante, courriel, essencerie, magasiner, « les francophones d'Afrique sont les plus nombreux ») : redondance avec R28-1, R28-2 et L28-2. Texte lui-même correct et de niveau B2+. Doc 2 et 3 de L28-3 répètent aussi R28-3 (erreur d'imprimeur du XVIe siècle, tri social) et R28-2 (emprunts italiens, courriel/Québec).
- **L29-2#8**（B2）Redondant avec R29-1#8 (le direct reste propre à la radio, podcast et radio complémentaires) : même idée testée deux fois dans la journée.
- **W32-1**（B2+）Contenu recyclé : le modèle reprend presque mot pour mot les faits de L32-3 doc. 2 (jeunes qui veulent partir et ont un emploi, garants, contrats courts, bailleurs) et l'idée de la colocation entre générations (L32-3 doc. 3) ; redondance. Texte du modèle correct, B2+.
- **W33-1**（B2+）Arguments largement redondants avec L33-1 (faux âge facile à déclarer, interdiction contournée, éducation aux médias plutôt que loi, obligations aux plateformes) ; la consigne (16 ans) diverge en outre de L33-1 (15 ans). Texte du modèle correct, B2+.
- **R37-3#7**（B2）Redondant avec #2 (même idée de Maximilien) et défendable pour Octave (« perçue comme juste »).
- **R38-3#7**（B2）Redondant avec #3 (Quiterie : le jeu se pratique, il ne se contemple pas ; la vitrine en montre « le décor sans la vie ») : même idée testée deux fois.
- **L38-3#4**（B2）Redondant avec R38-1#8 : la citation de Rémi Vasseur (« deux cents personnes qui rient ou retiennent leur souffle ») est reprise presque telle quelle (« rire ou avoir peur avec deux cents inconnus »).
- **L39-1#2**（B2）Redondant avec R39-1#1 (effectifs stables, façon de s'engager transformée), quasi-copie de la phrase de l'article.
- **L39-1#5**（B2）Redondant avec R39-1#3 (missions courtes, porte d'entrée vers l'engagement).
- **R40-3#7**（B2）Redondant avec #2 (même argument de Wenceslas : l'évaluation favorise la complaisance envers les étudiants).
- **W40-1**（B2+）Sujet quasi identique à L40-2 (équipe féminine, deux soirs, liste d'attente de trente filles) : redondance avec l'oral.
- **L43-2#1**（B2）Redondant avec R42-2#1 (les jeunes lisent autrement, pas moins). Même thèse, mangas, « ne pas mépriser ce qu'ils lisent ».
- **L43-2#8**（B2）Redondant avec R42-2#6 (ne pas dénigrer les lectures des jeunes). Transcription : artefact « trois… non, deux ans », tics « En fait, c'est-à-dire ? » « Eh bien » « Bon » ×2 « Franchement » « Euh… » ; digression sur les sous-titres de films hors sujet.
- **L50-3#8**（B2+）La justification ne prouve pas la clé : elle ne cite que « il a gardé l'application », alors que la clé repose sur « première séance humiliante… vraiment appris » ; doc 2 redondant avec L50-2 (conseils d'examen de langue).
- **W50-1**（B2+）Le modèle réutilise l'anecdote de Lin (L50-2) : « j'aurais gagné une année », écoute quotidienne de la radio, échange linguistique ; redondance entre sujets ; français correct par ailleurs.

### D. 法语错误、文本或任务（consigne/checklist）缺陷（9）

- **W35-1**（B2+）Le modèle reprend l'idée de réécriture des devoirs et le thème de L35-1 ; incohérence interne avec la checklist (« impersonnel ou je mesuré ») : le modèle mêle « Nous examinerons », « j'ai rencontrée », « me paraît ». Texte correct, B2+.
- **W39-1**（B2+）Consigne : « 60 minutes » mais checklist « moins de 55 minutes » (incohérence mineure) ; modèle un peu court en exemples, ton « Bref, » familier.
- **W41-1**（B2+）Checklist non autonome : « les erreurs notées pendant le mock » renvoie à un élément absent de la consigne.
- **W42-1**（B2+）Checklist non autonome : « mes erreurs ciblées » et « relecture en trois passages » renvoient à un contexte personnel absent de la consigne ; le modèle n'emploie pas « dont ».
- **W43-1**（B2+）Quatrième lettre à une autorité locale en peu de jours (W37, W40, W41, W43) : tâche répétitive ; modèle correct mais « sans faire flamber les loyers » hors sujet.
- **W44-1**（B2+）Le modèle recopie des fragments du document (« la situation s'est encore aggravée », « plus personne au guichet », « Le premier obstacle reste toutefois la honte », « de crainte d'être jugés »), alors que la checklist exige de reformuler.
- **L45-1#2**（B2）La réponse repose sur le seul artefact d'auto-correction « trois… non, deux » : test de piège plus que de compréhension.
- **W45-1**（B2+）Checklist non DELF-like : « Stabilité : je respecte ma routine (plan 10 min, rédaction 40 min…) » ne se rapporte pas à la tâche.
- **W46-1**（B2+）Tâche non autonome : la checklist renvoie à R46-1 et R46-2 et propose un « prolongement C1 » (synthèse de 220 mots) qui est une autre tâche ; le modèle s'appuie sur « l'enquête sur les grandes écoles » et « la tribune » absentes du document de la consigne.

## 5. 文本与听力文稿缺陷（跨日汇总）

### 5.1 听力文稿的系统性问题
- 几乎每一份访谈/专栏文稿都含有“X… non, Y”式的自我纠正伪迹（例如“trente… non, vingt”“trois… non, deux”），有的题（如 L45-1#2）居然只考这个伪迹，而不是考理解。
- 口头禅堆砌：Franchement, Bon, Alors, Euh, Eh bien, Écoutez, Vous savez, En fait, Bref, Disons que 几乎每篇都有，且位置不自然（被机械地塞进句子，如“Eh bien, ce n’est pas une activité réservée…”）。
- 书面连接词被强行放进口语对话：Tant que, Aussi longtemps que, À supposer que, Quoique, Étant donné que, Force est de constater, Notons-le au passage, serais-je tentée 等，真实电台访谈中不会这样说。
- 访谈结尾异常：多篇 L-1 在“un dernier mot / un dernier conseil”之后又出现新问题或新片段（L39-1, L40-1, L50-1 等）；L40-2 出现不合逻辑的“Vous savez, tout est réglé, alors ?”；L41-2 “bonne nuit”出现在晨间节目、“huit à neuf… non, dix”前后矛盾；L18-2 把“du 3 au 12”说成“neuf jours”；L44-1 有前后不一致；L44-2 出现“l’examen”之类的元考试指涉。
- 每套 L-1 的 #1 几乎都是主题题，答案在主持人开场白里。

### 5.2 阅读文本
- R16-2：“la publicité… qui dépense” 主谓/关系代词错误。
- R20-2 物理表述不严谨；R20-3 标题与内容不一致。
- R40-2：Alain 引文存疑；R46-2：“三千万词”论断有争议。
- R37-1/R37-2 同主题（éoliennes, riverains）。
- R-3 论坛题：大量选项是原文逐字，且同一论坛人物被多题重复考（R48-3 #1/#2 同为 Ysaline，#4/#6/#7 同为 Albane；R37-3、R38-3、R40-3 也有同类重复）。

### 5.3 同一事实在不同日重复
R13-2/L13-3、R14-2/L14-3、L15-1/L15-2、R20-1/L20-2、R22-1 内部与 L22-3、R23-1/L23-2/L23-3、L37-3 doc2 与 L43-1 与 W37（夜间列车）、L39-1 与 R39-1、L40-3 doc2 与 R39-1/L39-1、R42-2 与 L43-2（青少年阅读）、L42-3 与 L42-1、L45-3 doc2 与 L45-2/R38-2、L46-3 doc2 与 L46-1、L47-1 与 R44-2、L47-2 与 L45-1、L47-3 与 R44-1、L48-1 与 R48-3 与 L48-2（基因检测/家谱）、L50-3 doc2 与 L50-2（语言考试建议）、W50 与 L50-2（Lin 的故事）。

### 5.4 写作任务缺陷
- 题目不自洽（checklist 引用 consigne 里没有的内容）：W41（“mock”）、W42（“mes erreurs ciblées”）、W45（“Stabilité”）、W46（引用 R46-1/R46-2 及可选 C1 综述）。
- W39 consigne 与 checklist 时间自相矛盾（60 分钟 vs 55 分钟）。
- W18 范文含语法错误 « dont je m’en remets à vous »；W19 与 R19-2 重复且对称性前后不一；W42 范文漏用 “dont”；W44 范文抄录原文片段。
- 任务类型重复：致地方当局的正式信函在 W37、W40、W41、W43、W47 反复出现；W40 与 L40-2 内容近乎相同；W28、W32、W33、W50 范文重用当日听力/阅读材料。
- 每份范文均达到 250 词与 B2+ 水平，法语质量总体良好。

## 6. 总体判断

- **整体难度**：本课程大体处于 DELF B2 的下沿到中段。以 2365 项计，B1 约占 28%，B2 约 59%，B2+ 约 12%，C1 几乎为零。真实 DELF B2 要求大部分题目必须通过改写、推断、态度判断才能作答，而本课程 R-3 与 L-1/L-2 中有 37%–50% 只需逐字查找，**未达到官方 B2 难度**；R-1、R-2、L-3 较为接近官方水平，R-2 偶尔略高。
- **未超越 B2**：C1（隐含意义、反讽、论证结构）题几乎缺席，因此不能称“达到或超过 DELF B2 以上”。
- **写作**：体裁与范文水平良好，达到 B2+，但存在题目不自洽、范文重复利用听读材料、题型重复（正式信函）的问题。
- **建议**：(1) 重写所有被标为 B1 的题目（尤其每套 L-x#1 与 R-3），把“逐字相同”改为“改写 + 干扰项部分相符”；(2) 清除听力文稿中的 “X… non, Y” 伪迹与书面连接词，使文稿更像真实口语；(3) 修正 B、D 类所列的键/解析/语法错误；(4) 处理跨日重复主题；(5) 补足 checklist 与 consigne 的一致性。

## 附：报告之后的处理与两次核验的对照

已处理（核验方未复查）：

- 答案、干扰项或解析有问题的题：R03-3#6、R37-3#1、R37-3#7 换了只对应一人的新陈述；L05-1#3、R22-1#2、R25-2#4、R26-1#8 换掉可辩护的干扰项；L18-1#3、L21-3#8、L25-2#1、L50-2#4 改了正确项措辞；L45-1#2 不再考口误更正；R22-1#2 的解析改为内容依据。
- 法语与事实：R16-2 的关系从句、W18-1 范文的 « dont je m’en remets »、L18-2 的日期（du 3 au 11）。
- 写作自查清单：W39-1、W41-1、W42-1、W45-1、W46-1 去掉了题目里没有的内容。

未处理：

- 被评为“过易（B1）”的 671 道题。
- 同一天内阅读、听力、写作围绕同一主题并重复同一事实的 24 处；W44-1 范文照抄材料片段；W37、W40、W41、W43、W47 连续为致地方机构的正式信；W28、W32、W33、W40、W50 范文重用当天材料。
- 听力稿的系统性问题：几乎每段都有 « X… non, Y » 式的口误更正、堆叠的口头语和偏书面的连接词；个别访谈在“最后一问”之后还有问题。

两次核验对同一批题的难度判断差别很大：

| 第一次 → 第二次 | 题数 |
|---|---|
| B1 → B2 或以上（本轮重写的题） | 418 |
| B1 → 仍为 B1 | 123 |
| B2 → B1（本轮未改动的题） | 546 |
| B2 → B2 或以上 | 1,102 |
| B2+ / C1 → B2 或以上 | 124 |
| B2+ → B1 | 2 |

也就是说，本轮重写的 541 道题里有 77% 被第二位核验者评为 B2 以上，但它同时把第一位核验者认为达标的 546 道题评为 B1（论坛归属题从 2% 升到 50%）。难度评级随核验者而变，单次核验不能作为“全部达到 B2”的判定依据。
