# ScholarLens

A Chrome extension for exploring computer science publications on Google Scholar author profiles.

[Website](https://mill-ct-liao.github.io/scholarlens/) · [Download v4.17.0](https://mill-ct-liao.github.io/scholarlens/ScholarLens-4.17.0.zip) · [Privacy](https://mill-ct-liao.github.io/scholarlens/privacy.html) · [Rating methodology](docs/methodology.md)

| Profile overview | Conference Passport |
| --- | --- |
| [![Profile overview with authorship by year](docs/overview.webp)](docs/overview.webp) | [![Conference Passport with presentation badges](docs/passport.webp)](docs/passport.webp) |

Screenshots use a fictional researcher and sample data.

Version 4.17.0 uses one fixed ranking for 165 conferences and 76 journals. The tiers match the previous Balanced defaults. Old custom rankings no longer change the results.

## Explore a profile

- Compare research areas and counts of first, middle and last author papers by year.
- Select a venue and [expand its editions](docs/editions.webp) to filter the paper list.
- Browse conference stamps with gold first-author borders, award laurels and presentation badges.
- Open [a paper badge](docs/papers.webp) to [inspect the venue rating](docs/rank.webp) and its sources. Browse fixed tiers in **Settings**.
- Pause automatic loading or disable it. Check the loaded count before interpreting a summary.

## Install for local testing

1. Download and extract the [extension ZIP](dist/ScholarLens-4.17.0.zip), or clone this repository.
2. Open `chrome://extensions` in desktop Chrome and enable **Developer mode**.
3. Select **Load unpacked**. Choose the directory containing `manifest.json`. For a checkout, choose **extension/**. For the extension ZIP, choose its extracted folder.
4. Open or reload a Google Scholar author profile on a supported domain.

Keep that directory in place. To update a manual installation, replace its contents, click the extension’s reload icon and refresh your Scholar tabs.

## Development

The unpacked [Manifest V3 extension](extension/manifest.json) requires no build or dependencies. The catalog is in `rules.js`, matching helpers in `analysis.js`, edition artwork in `editions.js`, and the profile UI in `lens.js` and `lens.css`. Source inventories accompany the bundled assets.

Use Python 3 to verify the published package against the source tree.

```sh
python tools/verify.py
```

See [release notes](CHANGELOG.md) for the current package. When reporting a problem, include the version, steps to reproduce and expected behavior. Please remove personal data from examples and screenshots before posting.

## Privacy and attribution

The extension processes the displayed profile in Chrome. Preferences and corrections use local extension storage. Automatic loading uses Scholar’s own Show more button. See the [privacy policy](https://mill-ct-liao.github.io/scholarlens/privacy.html) for details.

ScholarLens is independent of Google and the organizations shown in the interface. Venue logos and trademarks belong to their respective owners. All profiles use the same Lens Ranking. No endorsement is implied.
