# Interpreting ScholarLens

## Venue ratings

ScholarLens 4.17.0 uses a fixed catalog for every profile. Its tiers match the Balanced defaults in 4.16.1. Saved custom tiers, disabled venues and historical policy selections no longer affect results. The top counts use Lens S. The tiers do not establish the quality of a paper, an author or an institution.

| Venue type | S | A | B | C | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Conferences | 25 | 41 | 58 | 41 | 165 |
| Journals | 12 | 19 | 26 | 19 | 76 |
| All | 37 | 60 | 84 | 60 | 241 |

In this catalog, 15 of 165 conferences and 72 of 76 journals use the 2021–2025 calibration. The rest use editorial placements. Select a rating badge for the evidence available for that venue. Signals vary by venue and include CSRankings coverage, ICORE and CCF classifications, journal percentile estimates, citations, and lab participation. Lab share describes the venue sample and does not indicate that a particular paper was written by a lab. The extension bundles data and does not fetch fresh metrics when you view a profile.

## Paper labels and author roles

ScholarLens reads the displayed venue text. Explicit conference editions take priority over Scholar’s year column. A venue listed as ICLR 2027 with a Scholar year of 2026 therefore appears under ICLR 2027. The extension leaves the original year column unchanged.

Findings appear under the parent conference. Workshops are excluded from the passport and top-conference counts. A presentation label may come from a venue default when the entry is silent. Under Details, turn off **Use venue defaults** to disable default Poster labels in ML, CV and AI and Main labels in NLP.

Initials, variant spellings and truncated author lists can produce incorrect role assignments. Check the original paper when authorship matters. Summary counts only cover loaded entries.
