# Listening recordings

The recordings in `audio/b1/` and `audio/b2/` read the course's listening
scripts in French from France. They were generated once with
`scripts/listening-audio.py`; nothing is synthesised in the browser.

- Speech synthesis: [Piper](https://github.com/rhasspy/piper) (MIT licence).
- Voices ([rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices), fr_FR):
  - **upmc** (medium), speakers *Pierre* (male) and *Jessica* (female), trained on the
    [UPMC French speech data](https://github.com/marytts/upmc-pierre-data) of the Université
    Pierre-et-Marie-Curie, licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  - **siwis** (medium), female, trained on the
    [SIWIS French Speech Synthesis Database](https://datashare.is.ed.ac.uk/handle/10283/2353),
    licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The recordings are shared under the same terms (CC BY-SA 4.0).

## DALF C1 (`audio/c1/`)

Excerpts of real radio programmes, not synthesised: *Libre à vous !*, the programme of
[April](https://www.april.org/), broadcast on [Cause Commune](https://cause-commune.fm/), with its
published transcripts ([libreavous.org](https://www.libreavous.org/)). The programme is under the
[Licence Art Libre 1.3](https://artlibre.org/) or later, and CC BY-SA 2.0 or later.

Changes made: each recording is an excerpt, converted to mono at 32 kb/s; music longer than
4 seconds and a few asides or announcements are cut, and typing slips in the transcript corrected. Each `.json` file names the original recording (`source.url`) and the second at
which the excerpt starts; the course names the speakers, the programme's date and its page. The
excerpts are shared under the same licences.
