# HCS Assistant

![version](https://img.shields.io/badge/version-3.5.0-0696d7)

Measure rooms on site with a laser meter, type the readings in on a tablet, phone or computer step by step, and open the result in AutoCAD:
a DXF (AutoCAD 2018 format, millimetres, 1:1) on your layers, with hatched walls, real dimensions in your
`STYLE[inch]` dimension style, the Area label block, doors and windows, pillars and shafts, services (electrical and network
outlets, water, drain and air) and furniture and equipment as your own blocks. The plan's bottom-left corner sits on 0,0,0.

**Open on any device:** https://hcs-assistant.github.io/
then add it to the Home Screen from the browser (Share › Add to Home Screen, or Install app). After the first visit it works offline, with no internet connection needed (Wi-Fi or mobile data), and keeps everything on that device.

## What it does

| Step | What you do |
|---|---|
| 1 Room | Name (and in another language if you like), Room#, room height, wall thickness and fill |
| 2 Walls | Sketch with Apple Pencil, start from a rectangle or an L, or walk the room wall by wall. Tap any length or corner angle to change it; rooms always stay closed |
| 3 Openings | Doors, windows and passages: tap the wall, drag to place, tap a distance to set it |
| 4 Pillars, shafts & beams | Pillars and shafts anywhere in the room, snapping to walls, corners and each other; ceiling beams from wall to wall with their width and underside height (a closed dashed polyline on layer Room Beams, colour 125) |
| 5 Services | Electrical outlets 1P, 1P UPS and 3P UPS, power boards with their breakers, network outlets (RJ45), water supply, drain and air supply: tap the wall, a pillar or a shaft. Exported as your blocks on layer Room, each in its own colour (electrical outlets yellow, network outlets cyan, water blue, drain red, air orange) |
| 6 Furniture | Benches at any size, bench cabinets, bench drawers, wall cabinets, chairs, stools, bins. On layer Room in colour 125 |
| 7 Equipment | PCs, printers, sinks, centrifuges, R/O (reverse osmosis), PTS (pneumatic tube station), UPS and named equipment; PTS and UPS go into the DXF as blocks of their own. On layer Room in colour 125 |
| 8 Export | DXF with its project file, a site survey as PDF (plan, room schedule, notes, photos) and a plan picture |

Also:

- **New, Open, Save, Save as** buttons in the header (a File menu on phones, also with open a project file, save to a file and recent projects); ⌘/Ctrl+S, ⌘/Ctrl+Shift+S, ⌘/Ctrl+O.
- **Units** in Settings: metric (whole millimetres, m²) by default, or feet and inches.
- **Share** (header): send by email a link that always opens the latest version, either a person's own link or one for anyone; see who you shared with and who has it open now (green dot). Anyone you share with can edit too, with their own GitHub token: their changes go into a Gist on their own account and are combined room by room for everyone, and if two people change the same room you are asked which version to keep. Kept in secret GitHub Gists; needs a GitHub token with the gist scope in Settings.
- **Floors**, **wall elevations**, **heights** (services, windows, false ceilings), **equipment needs** checked against the services placed, **room templates**, an existing **DXF as an underlay** to trace over, and a **site checklist** per room.
- **Backups** to a private GitHub Gist as you work, and a storage meter in Settings. Earlier versions lists the versions kept on the device and in the backups; GitHub's history can be cleared all at once (it cannot drop a single version).
- **Photo wizard** (experimental, in Settings): photogrammetry on the device. Photos of the room from one or two spots, corners, openings, outlets and analyzers tapped on them, and a bundle adjustment works out the room; analyzers are matched by size to the models on file. No internet, nothing leaves the device. A first draft to measure over with the laser.
- **Laboratory Survey** (Clinical laboratory profile, the first step; a new project begins with it unless you pick Sketch): a walk-round, a page for each stop saying whom to ask, only what has to be asked, the rest prefilled — the Laboratory Assessment's questions answered on site for each department, with the 5S scores; exported as one .json per department for the Laboratory Assessment.
- **Tube lists built in**, encrypted (AES-256-GCM), opened by the licence: a master licence opens them with its master key, and the Professional licences it issues carry the tube key, signed. The Aptio / FlexLab list is the June 2024 list updated with the FlexLab ST/HT results of Inpeco's November 2026 list, and the FlexLab X list comes from that same November 2026 list. Nothing decrypted is stored; newer lists can still be loaded on a device and are used when they are as new or newer.
- **Analyzers in the laboratory today** (survey stop 5, for every type of project except the installed base as it runs): each analyzer there now, picked from the common makers and models or typed in, with how many and whether the proposal replaces it; the count replaced shows at Finish, in the PDF and in the exported file.
- **Storage modules (SRM) on the line** (survey stop 7, when the automation is renewed or already ours and samples are archived): how many SRMs and the tubes each holds, which the line's configuration does not record; exported as `srm_sizes`.
- **The survey PDF in English or Ελληνικά**: the PDF follows the language of the screens, and Finish offers it in the other language too.
- **A Laboratory Survey file opened back** (Home › Open a file, or Open a Laboratory Survey file… at the start of the survey): an exported survey picks up where it was left, on this or another device, signatures included while the answers are unchanged; a file prepared before the visit fills in what is already known, each such answer marked with where it came from until it is changed on site. The project and department are found by name, or made.
- **Photos and notes** per room, kept on the device and carried in the project file and site survey.
- **English or Ελληνικά** (Settings › General › Language): every screen, the Laboratory Survey included; what is saved and exported stays the same in either language.
- Light and dark themes, undo and redo, several projects per device (swipe a project or an earlier version left to delete it), screen stays on while you work.


## Security and privacy

- Runs entirely in the browser and works offline: projects, photos and Laboratory Survey answers are kept on the device, in the browser's database (IndexedDB) rather than its small localStorage, so there is room for many laboratories with their photos. There is no server of ours, no account and no analytics.
- Data leaves the device only when you export a file, or when you turn on GitHub backups or live links in Settings. Those copy the project to a secret Gist on your own GitHub account: unlisted, but not encrypted, and readable by anyone who has its link. Live links also send a short presence ping (who has the project open) through ntfy.sh.
- The GitHub token stays on the device and needs only the gist permission.
- The Laboratory Survey asks for no patient data: keep names, IDs and results out of the notes. Share exported files only through your organisation's approved channels.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app, including the DXF template with your blocks and dimension style |
| `sw.js` | Offline cache: its `VERSION` must match `APP_VERSION` in `index.html` |
| `manifest.webmanifest`, `icon.svg`, `icon-maskable.svg` | Home-screen app |
| `laptop/HCS-Assistant.py` + `laptop/HCS-Assistant.html` | Optional laptop helper: serves the app on the local network and saves DXFs straight into a `Sketches` folder (`python HCS-Assistant.py`, opens http://hcs-assistant.localhost:8125; on Windows it runs without a terminal window and writes `HCS-Assistant.log` instead; `--console` keeps the window) |
| `VERSION`, `CHANGELOG.md` | Release number and history (important changes only) |

## Releasing a new version

1. Change the version in `VERSION`, `index.html` (`APP_VERSION`), `sw.js` (`VERSION`) and `laptop/HCS-Assistant.py` (`VERSION`).
2. Copy the same page to `laptop/HCS-Assistant.html`.
3. Add a section for the new version at the top of `CHANGELOG.md`.
4. Commit and push. GitHub Pages publishes the app within a minute (open apps show a dot on About and keep working on the version they have until About › Update now installs the new one; only a new major version, 4.0 say, takes over by itself), and the Release workflow publishes a GitHub Release with the notes and two zips.

Author: Dionysios Theofilopoulos · d.theofilopoulos@gmail.com

Sora font: SIL Open Font License 1.1.

## License

Copyright © 2026 Dionysios Theofilopoulos. All rights reserved. You may use the published app and freely use everything you
make with it; copying, changing or redistributing the code, the AutoCAD blocks or the template needs permission.
See [LICENSE](LICENSE).
