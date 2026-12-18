# Changelog

Important changes only, one line each; smaller ones are listed as bug fixes.

## 3.5.0 — 18 Dec 2026

- A Laboratory Survey file opens back into the app: from Home › Open a file, or Open a Laboratory Survey file… at the start of the survey; the project and department are found by name, or made|An exported survey picks up where it was left, on this or another device, signatures included while the answers are unchanged|A survey prepared before the visit fills in what is already known, each such answer marked with where it came from until it is changed on site; the export says which were left as they came

## 3.4.0 — 18 Dec 2026

- Projects are kept in the browser’s database (IndexedDB) instead of its small 5 MB store, moved over by themselves on the first start|Laboratory Survey: the SRM storage size asked at the Archive stop|Aptio / FlexLab check: the November 2026 FlexLab ST/HT results added to the built-in tube lists|The survey PDF in Greek, and a button on Finish for the other language|Live and project links now open in a tab that is already open|The Add menu no longer fails after changing step|Phone: the Finish export buttons wrap instead of running off the screen

## 3.3.2 — 17 Dec 2026

- Tube lists: a file older than the built-in lists, or with no date, no longer replaces them; the app says so
- The release zip includes the app icons
- Signature cards: the Name and Role boxes are labelled for screen readers
- Up-to-date descriptions for the installed app and the laptop helper; Greek for the tube list sources

## 3.3.1 — 17 Dec 2026

- The tube key is part of the licence: a master licence opens the built-in tube lists with its master key, and the Professional licences it issues carry the key; no separate key file
- Settings › Licence shows whether the licence includes the tube lists

## 3.3.0 — 17 Dec 2026

- Tube lists built into the app, encrypted: they open with the tube key, from a Professional licence or a tube key file in Settings › Licence; nothing to load
- Professional licences issued from now on carry the tube key
- Loaded lists still work and are used when they are as new or newer

## 3.2.0 — 17 Dec 2026

- Laboratory Survey, stop 5: Analyzers in the laboratory today — maker, model, how many and whether the proposal replaces each, from 21 makers or typed in; the count replaced shows at Finish, in the PDF and in the exported file
- Home: a blueprint header

## 3.1.6 — 17 Dec 2026

- Tubes in use: FlexLab X is checked tube by tube, by REF, with Inpeco’s result (allowed, partially allowed, not allowed) and note, from the November 2026 list
- A REF not on the FlexLab X list counts only when a listed tube of the same maker, family and size stands for it
- Picking a FlexLab X tube fills its cap colour too; loading a FlexLab X file on its own says so

## 3.1.5 — 14 Dec 2026

- Settings › Licence: clearer tier descriptions, and the note under Tiers fits your licence
- Earlier versions: Clear the GitHub history… deletes every earlier version in your GitHub backups at once, keeping your projects backed up as they are now
- Greek: the licence buttons and notes are translated

## 3.1.4 — 14 Dec 2026

- “Copy a link to a copy” is now “Copy a snapshot link”, and Share says “Send a snapshot”
- Home: swipe a project left to delete it, right to keep it
- Earlier versions: swipe a version left, or tap its bin, to delete it from this device

## 3.1.3 — 14 Dec 2026

- Typing: moving to the next field in the Laboratory Survey or the sketch keeps the focus and every keystroke
- Esc in the survey closes an open menu or dialog first, not the whole survey
- iPad: the survey’s number pad sits under the field, clear of the footer
- Long project and department names shorten with … at the top of the survey
- iPhone SE and mini: the top bar fits the screen
- Updates no longer reload the app by themselves: About › Update now installs them (a new major version still takes over)
- Storage full: the footer says the last changes were not saved
- If the .zip export fails, the DXF and the project file are both saved
- Greek: the Laboratory Survey, Settings and Home are translated, and answers export the same in either language
- Bug fixes

## 3.1.2 — 13 Dec 2026

- Bug fix: renaming a project on Home and tapping a tile straight away no longer throws an error
- The laptop helper says HCS Assistant in its terminal banner

## 3.1.1 — 11 Dec 2026

- Cosmetic unity: text fields and menus are the same height, text size and corners everywhere; pills share one size; buttons share one height (a little larger for the main action); the survey’s All / To ask filter matches the other switches

## 3.1.0 — 10 Dec 2026

- Landscape on phones: the Laboratory Survey’s route moves to a side column with each stop’s name and progress, and the title bar, stop heading and footer tighten up so the questions keep the screen
- Landscape on phones: the sketch’s tool column, scale and compass no longer overlap, Home’s banner is compact, and dialogs fit the height; notches on either side are respected
- Survey: moving between stops slides the page the way you go
- Touch and keyboard: no double-tap zoom delay or tap flash, a clear focus ring for the keyboard, the on-screen keyboard no longer covers what you type, and reduced motion is honoured everywhere

## 3.0.2 — 8 Dec 2026

- Bug fixes: the last traces of the app’s earlier names are gone from the history and the laptop helper (it now opens at hcs-assistant.localhost and writes HCS-Assistant.log)

## 3.0.1 — 4 Dec 2026

- Home: when this device has no licence yet, the Survey button says so and installs your licence file in one tap

## 3.0.0 — 4 Dec 2026

- The app is now HCS Assistant, at its new address: hcs-assistant.github.io. Licences, files, PDFs, DXFs and exports carry the new name; licences issued before still install, and GitHub backups made before are still found

## 2.2.1 — 4 Dec 2026

- Laboratory Survey, Finish: the PDF button is in the footer too, beside Export

## 2.2.0 — 4 Dec 2026

- Laboratory Survey, Finish: a PDF report beside Export: the answers stop by stop (typical values marked), the tubes with their checks against each list, the 5S scores and both signatures

## 2.1.2 — 4 Dec 2026

- Tube lists: load the combined file, or the three tube files together (qualified tubes with FlexLab X, Atellica tubes, small-volume tubes); Add or update… adds a file later without losing the others

## 2.1.1 — 4 Dec 2026

- Home: the Survey button opens the Laboratory Survey again

## 2.1.0 — 4 Dec 2026

- Laboratory Survey, Tubes in use: pick the systems the tubes go on (Checked against: Atellica Solution, Atellica CI, AIA, TTA, TLA on Aptio Automation or FlexLab, TLA on FlexLab X); each tube is checked against every list those systems need, with one line per list under it and its qualification set from them
- The tube lists come in one internal file, loaded once on the device and kept in the browser only: never part of the app, never uploaded or exported. Without it the tubes are typed in, each Not known
- Each tube keeps its maker, REF, size, volume, cap colour, cap, bottom, qualification and a note; a qualification set manually stands; up to 20 tubes
- Home stays behind About, Settings, New project and Share when they open from it, and closing them goes back to Home

## 2.0.3 — 4 Dec 2026

- Home has the About button too, beside Settings; closing About goes back to Home

## 2.0.2 — 4 Dec 2026

- Home greets you by your first name (Settings › General › Your name), or by the name on your licence

## 2.0.1 — 4 Dec 2026

- The app icon at the top left, in the sketch and in the survey, opens Home
- Home has light/dark, Settings and Exit at the top; closing Settings goes back to Home

## 2.0.0 — 4 Dec 2026

- Version 2: a new Home, the first thing you see. A greeting, your projects counted up, the project you were on with its plan drawn in, four tiles to start from (New project, Open a file, Share, Save a file), and every other project as a card with its own plan
- Everything since 1.78 in one: licence tiers (Basic, Intermediate, Advanced, Professional), the Laboratory Survey with its stop bars and names, tubes with their qualification, project and department menus, sign-off by the Laboratory Manager and the Healthcare Consultant, and the app opening on Home

## 1.92.0 — 4 Dec 2026

- The app opens on Home every time it starts; a link to a project still opens that project

## 1.91.1 — 4 Dec 2026

- Sign-off: Laboratory Manager with a capital M; each signature box has an ✕ at the start of the line and just Sign here

## 1.91.0 — 4 Dec 2026

- Laboratory Survey: each stop’s filling bar has a short name under its number (Prep, Manager, Reception, Centrifuge, Analyzers, Validation, Archive, IT & stock, Walk-round, Export); on phones a small icon, with the current stop named

## 1.90.0 — 4 Dec 2026

- Laboratory Survey: the project and department are picked from the same menus as in the sketch, in the title bar (project ▾ › department ▾)
- Alignment: every button in both title bars is the same size and on one line; the stop’s filter row lines up with the cards below it

## 1.89.4 — 4 Dec 2026

- Wording: the app names only itself and the Laboratory Assessment

## 1.89.3 — 4 Dec 2026

- Department is chosen from a list (Biochemistry, Immunology, Hemostasis, Hematology, Urinalysis); Other… opens a field to type it. In the survey, New project and the sketch's Room panel

## 1.89.2 — 4 Dec 2026

- The Laboratory Survey has one way through: stop by stop, every question shown. The Walk-round / All questions switch is gone

## 1.89.1 — 4 Dec 2026

- Type of project (was What is compared): clearer wording on each card, from → to, and a key for AIA, TTA and TLA

## 1.89.0 — 4 Dec 2026

- What is compared: five cards, each drawn as from → to (standalone, automation, another vendor, Siemens Healthineers), with a line on what it means: Atellica standalone, Atellica Integrated Automation (AIA), TTA or TLA with Aptio Automation or FlexLab X, renewal, or the installed base as it is

## 1.88.5 — 4 Dec 2026

- Department: pick Biochemistry, Immunology, Hemostasis, Hematology or Urinalysis from the field's list, or type another. No more Core laboratory as a typical value

## 1.88.4 — 4 Dec 2026

- Choices stand out: the chosen Yes is green, No red, and any other choice and the 5S scores are filled in the accent; a typical value not yet confirmed shows the same colour, lighter

## 1.88.3 — 4 Dec 2026

- Tubes: the REF box brings up the number keyboard when that maker's REFs are numbers (BD, Greiner, and before a maker is chosen), numbers and dots for Sarstedt, and letters for makers whose REFs have them

## 1.88.2 — 4 Dec 2026

- Tubes: search by REF. Typing in the REF box shows the tubes whose REF matches, REF first, and a tap fills in the tube and its qualification. In the tube box, a REF finds the tube too, with or without spaces and dashes

## 1.88.1 — 4 Dec 2026

- Tubes: scrolling the matches no longer picks one, only a tap does. Each match and the chosen tube read as maker, size and cap colour (with the REF in the matches); the maker's own description is underneath

## 1.88.0 — 4 Dec 2026

- The Laboratory Survey's title bar has the app's own buttons too: share, light/dark, about, settings and exit, as in the sketch

## 1.87.0 — 4 Dec 2026

- Tubes in use: type part of the tube's name, maker, size, colour or REF and pick it from the few that match, each with its qualification; Enter takes the highlighted one. Anything not found is kept as another tube, with fields for its details

## 1.86.2 — 4 Dec 2026

- The Survey | Sketch switch is two icons everywhere, without words

## 1.86.1 — 4 Dec 2026

- The Survey | Sketch switch has its words again in the sketch's bar; in the survey it stays two icons. On phones it no longer slips off the screen in All questions

## 1.86.0 — 4 Dec 2026

- Tubes in use: load Inpeco's qualified tubes list once on the device; then picking a tube, or typing its REF, fills its REF and shows at once whether it is qualified, partly qualified, not qualified or not known, with the modules it is not allowed or not tested on. The list stays on the device only

## 1.85.6 — 4 Dec 2026

- The stops' filling bars sit in the page, above the stop's title and ring, across the column, and stay in view while you scroll; the title bar keeps the survey's name and the tools

## 1.85.5 — 4 Dec 2026

- The ring beside each stop's title shows the whole survey, all 9 stops, as a percentage

## 1.85.4 — 4 Dec 2026

- The Survey | Sketch switch shows its two icons only, in the sketch as in the survey

## 1.85.3 — 4 Dec 2026

- Settings and the other panels keep their place when you change something; they no longer jump back to the top

## 1.85.2 — 4 Dec 2026

- The stops' filling bars run the full width of the title bar again: the route, All questions and the Survey | Sketch switch sit compact on the right, and the bars are thicker

## 1.85.1 — 4 Dec 2026

- The stops' filling bars keep their room on iPad portrait and phones: they move to a full-width row under the title bar

## 1.85.0 — 4 Dec 2026

- One spacing scale everywhere: the same paddings and margins in every card, row, heading and note
- Shorter changelog

## 1.84.0 — 3 Dec 2026

- Survey | Sketch switch: the same switch in the same place, top right, in both the Laboratory Survey and the sketch
- The Laboratory Survey's last page is now Finish

## 1.83.0 — 3 Dec 2026

- Sign-off at the end of the Laboratory Survey

## 1.82.0 — 3 Dec 2026

- Tubes in use: pick each tube from a list of common BD Vacutainer, Greiner Vacuette and Sarstedt S-Monovette tubes

## 1.81.0 — 3 Dec 2026

- Clearer words in the Laboratory Survey
- Keyboard shortcuts: keys 1–9 go to the steps exactly as numbered at the bottom, the Laboratory Survey included
- Alignment and sizes: in the Laboratory Survey every field ends on the same right edge
- The exported Laboratory Survey file is named after the site when the project has no name yet

## 1.80.2 — 3 Dec 2026

- Fields in forms (New project, New Laboratory Survey, Issue a licence and Settings) are all the same size

## 1.80.1 — 3 Dec 2026

- The site or hospital name suggests a generic example (e.g. General Hospital) instead of a real hospital

## 1.80.0 — 3 Dec 2026

- Four tiers: Basic (no licence needed), Intermediate, Advanced and Professional, with no prices shown

## 1.79.0 — 3 Dec 2026

- Licence tiers, each with a Request button in Settings › Licence
- A licence is installed from its file only; Paste a licence is gone
- On a wall with a door or window, the lengths beside it move the door or window, as they do for a pillar or shaft
- Licences are harder to get round
- Leftovers from earlier experimental features removed
- Bug fixes

## 1.78.2 — 3 Dec 2026

- Dark and light themes made consistent
- Bug fixes

## 1.78.1 — 3 Dec 2026

- Installing a licence on iPad and iPhone

## 1.78.0 — 3 Dec 2026

- Licences, in tiers
- Power boards in 3D look like power boards
- Text no longer overlaps or runs out of its box on phones, tablets and computers
- Bug fixes

## 1.77.0 — 3 Dec 2026

- Laboratory Survey, leaner
- Bug fixes

## 1.76.0 — 3 Dec 2026

- Laboratory Survey, redesigned
- Browser storage: projects are now kept packed, in about a fifth of the space
- Bug fixes

## 1.75.0 — 3 Dec 2026

- New colours throughout, light and dark
- The app icon in petrol and brand blue
- Bug fixes

## 1.74.0 — 3 Dec 2026

- Laboratory Survey: going back and forth is clear
- Bug fixes

## 1.73.0 — 3 Dec 2026

- Laboratory Survey: every answer is the same size and lines up in one column, numbers with their unit inside the box
- Bug fixes

## 1.72.0 — 3 Dec 2026

- The Laboratory Survey comes first
- Security: the Laboratory Survey's Export page says where the answers are kept
- Bug fixes

## 1.71.0 — 3 Dec 2026

- Laboratory Survey walk-round
- Prefilled values are answers
- Bug fixes

## 1.70.0 — 3 Dec 2026

- New project: Sketch or Laboratory Survey is now the first choice, as two cards
- A new app icon: a room plan with its door and a dimension line, on the Home Screen, in the browser tab and in the header
- Bug fixes

## 1.69.0 — 3 Dec 2026

- The Laboratory Survey is part of the sketch
- New project (Clinical laboratory)
- The app opens in English unless Ελληνικά is chosen in Settings
- Bug fixes

## 1.68.0 — 3 Dec 2026

- Laboratory Survey: a walk-round
- Bug fixes

## 1.67.0 — 3 Dec 2026

- Ready for the new address, hcs-assistant.github.io
- Bug fixes

## 1.66.0 — 3 Dec 2026

- Laboratory Survey (Clinical laboratory profile)
- Export Laboratory Survey (in the survey and on the Export step)
- Bug fixes

## 1.65.0 — 17 Nov 2026

- The app is now HCS Assistant
- Profiles: the first time it starts, HCS Assistant asks what you are surveying
- Export: three clear buttons
- Equipment: no more Remove all equipment in this room
- Bug fixes

## 1.64.0 — 17 Nov 2026

- Wall wizard: each corner is now a vertical edge, tapped at the floor and at the ceiling
- Wall wizard: photos are taken in two rounds from the middle of the room, tilted down then up; the ring shows both rounds
- Wall wizard: Floor end / Ceiling end pills for each corner, both ends drawn on the photo and joined by a dashed line
- Bug fixes

## 1.63.0 — 17 Nov 2026

- Wall wizard: Start over… at every stage, for just the part that went wrong
- Wall wizard: the survey is no longer deleted once drawn
- Bug fixes

## 1.62.1 — 17 Nov 2026

- Laptop: Save to laptop writes the same .zip as every other export, photos included, into Sketches

## 1.62.0 — 17 Nov 2026

- Walls: a new room starts with three clear ways in
- Wall wizard: out of Experimental and on for everyone (it was the Photo wizard)
- Number pad: no longer hidden behind the Wall wizard when typing the wall 1 laser length
- Walls: the Next wall chip sits below the top bar instead of over the room name
- Bug fixes

## 1.61.0 — 17 Nov 2026

- Analyzers: the Atellica configuration is under Siemens, next to all the Siemens analyzers
- Atellica: a CH 930, an IM 1300 / 1600 or a CI for the Sample Handler never goes in on its own
- Bug fixes

## 1.60.9 — 17 Nov 2026

- Faster when the plan changes on big projects
- Wording: the survey is signed by the surveyor and the stakeholder
- Bug fixes

## 1.60.8 — 17 Nov 2026

- Faster on big projects: a tap that leaves the plan as it is (a choice in the panel, say) no longer redraws the plan
- Faster DXF export and redraw on floors with many rooms
- Bug fixes

## 1.60.7 — 17 Nov 2026

- Quit: the button that saves, stops the program on the laptop and closes the page is now simply Quit

## 1.60.6 — 17 Nov 2026

- Messages show at full width instead of in a narrow column, and on phones over the top of the plan rather than over the panel
- Photos: the app asks the browser to keep this device’s photos when space runs low, the first time you add one
- Touch: Saved, Source and the version in the status bar are easier to hit
- Bug fixes

## 1.60.5 — 17 Nov 2026

- Export: the DXF, the project file and the photos now go out as one .zip
- Laptop: on Windows the program runs without a terminal window; everything is in the page
- Bug fixes

## 1.60.4 — 17 Nov 2026

- Photos: Select several at once, in one room or across the whole project
- Bug fixes

## 1.60.3 — 17 Nov 2026

- Photo angles: when turned on, they show for every room on the floor
- Tap a photo angle on the plan for a small preview
- Bug fixes

## 1.60.2 — 17 Nov 2026

- Photo wizard: it no longer matters how the device is held
- Photos taken sideways with rotation lock on are shown upright on the marking screen and in the strip; taps stay exact
- No browser is named in the app’s messages any more
- Bug fixes

## 1.60.1 — 17 Nov 2026

- Photo wizard: the survey in progress is saved on the device as you go (photos, taps, sizes, tie points)
- The saved survey is cleared once the room is drawn, or on Start over; removing a photo removes its saved copy
- Bug fixes

## 1.60.0 — 17 Nov 2026

- Photo wizard (Settings › Experimental) is now photogrammetry, still on the device with no internet
- Analyzers: tap an analyzer’s two front corners on the photos and the app measures it, tells which way it faces
- A clear path through it all
- Doors, windows, passages, outlets, network, water, drains and a ceiling corner can be tapped too
- Bug fixes

## 1.59.0 — 16 Nov 2026

- Photo wizard (Settings › Experimental) now measures on the device, with no internet
- A live sketch of the room appears as soon as three walls are marked; Undo steps back one mark at a time
- Bug fixes

## 1.58.0 — 16 Nov 2026

- Delete what you select with the Delete or Backspace key
- A selected beam gets its own bar under the plan, with Delete and Done
- Tap the logo or the app’s name to go home
- Bug fixes

## 1.57.0 — 16 Nov 2026

- Photos: see every photo of the project (Whole project, grouped by room)
- The photo angles button shows a photo with an eye when they are shown, and a crossed-out eye when they are hidden
- Bug fixes

## 1.56.0 — 16 Nov 2026

- The photos from the wizard are kept with the room, tagged to their walls, for the site survey
- Photo angles are hidden on the sketch until you turn them on
- The Photos button in the top bar uses the photos icon
- Bug fixes

## 1.55.1 — 16 Nov 2026

- The photo angles button uses a photo icon instead of a camera
- Bug fixes

## 1.55.0 — 16 Nov 2026

- Show / hide photo angles on the sketch
- Bug fixes

## 1.54.0 — 16 Nov 2026

- Photos: tap one to open it full screen, then swipe or use the arrows to go through every photo of the project
- Move a photo to another room from the viewer (Undo puts it back), or remove it there
- The Photos panel scrolls when a room has many photos
- Bug fixes

## 1.53.0 — 16 Nov 2026

- Photos sync across your devices
- Clearer headings and descriptions
- Bug fixes

## 1.52.0 — 16 Nov 2026

- The site survey PDF is sharper
- Bill of quantities is no longer in Export
- Bug fixes

## 1.51.0 — 16 Nov 2026

- The Site survey (PDF) button is in colour
- The site survey is short and to the point
- Signatures are drawn with a finger or pen
- Bug fixes

## 1.50.0 — 16 Nov 2026

- Deleting a project deletes it on all your devices
- Delete buttons have red letters and a red border
- Bug fixes

## 1.49.0 — 16 Nov 2026

- The steps at the bottom read like the bar at the top
- Bug fixes

## 1.48.0 — 16 Nov 2026

- A flat top bar: no boxes around boxes
- The version number and the scale bar lose their boxes too
- Bug fixes

## 1.47.0 — 16 Nov 2026

- Roche cobas 6000 in all seven module combinations
- Bug fixes

## 1.46.1 — 16 Nov 2026

- DiaSorin LIAISON XL added to the analyzer library (Others, Immunology) at its published size: 1499 × 914 mm, 1499 mm high
- Bug fixes

## 1.46.0 — 16 Nov 2026

- The + works on every step and reaches every section
- Walls in the + menu once the room is drawn
- Fixed: opening the + menu could close the Add wall form
- Bug fixes

## 1.45.0 — 16 Nov 2026

- The + opens a small menu beside it with the categories for the step
- The bar of choices above the plan is gone
- Lighter buttons all round
- Bug fixes

## 1.44.0 — 16 Nov 2026

- A small selection bar: what you selected and its size, then Edit, Select more, ⋯ for everything else
- Bug fixes

## 1.43.0 — 16 Nov 2026

- Move a whole selection by dragging
- Furniture and equipment between rooms
- Bench cabinets and drawers snap with their front flush to the front of the bench, and line up with its ends
- Room dimensions: one size for all of them, smaller, in regular type, growing in proportion as you zoom in
- Bug fixes

## 1.42.0 — 16 Nov 2026

- Sizes in proportion: the + is the same size as the step buttons beside it (48 px, rounded like them) and sits centred
- Network outlets read Cat 6 in the Add sheet
- Bug fixes

## 1.41.0 — 16 Nov 2026

- The + is now at the bottom left, the same height and shape as the step bar beside it, so everything sits on one line
- The step bar is lighter on iPad landscape and computers
- Bug fixes

## 1.40.0 — 16 Nov 2026

- Syncing between devices fixed
- Settings › Backups and live links
- Bug fixes

## 1.39.0 — 16 Nov 2026

- Your projects on every device
- A device never sends its copy over newer work from another
- Bug fixes

## 1.38.0 — 16 Nov 2026

- Earlier versions (project menu, and Settings › Backups and live links)
- Restoring a backup no longer replaces the project on the device
- Moving from the old address
- Bug fixes

## 1.37.0 — 16 Nov 2026

- The app now lives at its own address
- Exporting on iPad and iPhone
- Bug fixes

## 1.36.0 — 16 Nov 2026

- A calmer, cleaner look: labels in plain sentence case instead of capitals, softer rounded fields with a blue focus ring
- The step bar shows your progress
- Ready for the move to dxf-sketch.github.io
- Bug fixes

## 1.35.0 — 16 Nov 2026

- A big blue + button on every step where you can add something
- While you are adding, the + turns into Done
- The bar above the plan keeps the quick switches (types, sizes, recent pieces); the + Add pill is gone from it
- Bug fixes

## 1.34.0 — 16 Nov 2026

- Less on screen: how-to hints now appear as a short message when you arrive at a step (the first few times only)
- The rest of the guidance is a tooltip
- Bug fixes

## 1.33.0 — 16 Nov 2026

- Site workflow checked end to end in the new order on iPad landscape, iPad portrait and phone
- Atellica configurations read left to right as you stand at the front of the analyzers, whichever wall they back onto
- Tidier panels: Services still needed is one line with the details a tap away
- Phones: the current step stays in view in the step bar, and the next-project button is compact
- Bug fixes

## 1.32.0 — 16 Nov 2026

- Pillars, shafts and beams now come before Openings
- Each step in the bar at the bottom has its number in a circle (1 to 8), so the order is clear as you go along
- Bug fixes

## 1.31.0 — 16 Nov 2026

- Equipment icons: each piece has its own line icon
- Bug fixes

## 1.30.0 — 16 Nov 2026

- Atellica Solution can start from a Rack Handler instead of a Sample Handler (472 × 907 mm)
- CN-3000 / CN-6000 (with or without SA-90), CS-5100 and CS-2500 listed under their own names in the Siemens group
- Bug fixes

## 1.29.1 — 16 Nov 2026

- Atellica IM 1300 and IM 1600 are one component again (IM 1300 / 1600)
- Bug fixes

## 1.29.0 — 16 Nov 2026

- Atellica configuration: one Decapper per configuration, in position 1
- The Sample Handler (or the CI Rack Handler) always comes before the analyzers
- Room dimensions grow as you zoom in (about 5 px at full view, up to 16 px)
- Bug fixes

## 1.28.0 — 16 Nov 2026

- Atellica configuration: pick Atellica Solution or Atellica CI, one per configuration
- A Decapper straight after a Sample Handler sits inside its Magline loop and adds no length
- Sample Handler at its installed width with the Magline loop (1222 mm)
- Bug fixes

## 1.27.0 — 16 Nov 2026

- Atellica line-up follows the Siemens rules
- The line-up goes anywhere in the room
- After placing, the whole line-up is selected so it can be moved in one go
- Bug fixes

## 1.26.0 — 16 Nov 2026

- Atellica line-up (Equipment › Analyzers › Siemens)
- Atellica Decapper and Atellica Sealer added; the Sample Handler, Decapper and Sealer are listed under Automation
- Bug fixes

## 1.25.0 — 16 Nov 2026

- More analyzers at their published sizes
- Bug fixes

## 1.24.0 — 16 Nov 2026

- Siemens analyzers added at their published sizes
- Atellica COAG 360 removed
- Custom size analyzers have their own tab in Analyzers
- Bug fixes

## 1.23.0 — 16 Nov 2026

- Analyzers have their own tab in Add to this room, by manufacturer
- Atellica HEMA 530 and HEMA 520 OT/CT added at their published sizes
- Recently used removed from the library
- Bug fixes

## 1.22.1 — 16 Nov 2026

- Siemens Healthineers models listed first in every group (the Atellica CI Analyzer was further down)
- Bug fixes

## 1.22.0 — 16 Nov 2026

- Siemens Healthineers analyzers in the library, listed first in each group

## 1.21.0 — 16 Nov 2026

- New look on iPad and computers
- Messages at the bottom no longer catch taps meant for the plan
- Bug fixes

## 1.20.0 — 16 Nov 2026

- Measure from a photo, worked out on the device with perspective maths (nothing sent anywhere): Walls › Measure from a photo
- Check with laser (Walls): goes wall by wall, then each door and window (width, position, height, sill)

## 1.19.0 — 16 Nov 2026

- Revisions (Export › Revisions)
- The Site Survey has a Revisions And Changes section with the issue history and the changes since the last revision

## 1.18.0 — 16 Nov 2026

- Select several: select one item, tap Select more in the bar below the plan, then tap the others
- Bug fixes

## 1.17.0 — 16 Nov 2026

- Bill of quantities (Export › Bill of quantities)
- Bug fixes

## 1.16.0 — 16 Nov 2026

- Photo pins: in Photos, tap Pin on plan under a photo, then tap where you stood and the direction it looks
- Bug fixes

## 1.15.0 — 16 Nov 2026

- Analyzer models in the library (+ Add in Equipment), grouped by Biochemistry, Immunology, Hematology
- Selecting a model shows its maker, size, weight, typical services and where the figures come from
- Bug fixes

## 1.14.0 — 16 Nov 2026

- Tap selects, double tap edits
- Undo and redo sit at the top of the toolbar on the right of the plan, under your thumb
- Photos and Notes are separate
- What's new shows the last five versions; the rest are one tap away
- Phones: the toolbar on the right fits the screen
- Quick taps along a wall keep adding instead of being taken for a double tap
- Bug fixes

## 1.13.1 — 16 Nov 2026

- Selecting fixed at the root
- A small finger wobble no longer turns a tap into a tiny move; whatever you do move stays selected
- With a piece picked to place, tapping one of the same kind (a wall cabinet on a wall cabinet) selects it instead of
- Bug fixes

## 1.13.0 — 16 Nov 2026

- Each section selects only its own things
- Wall cabinets easy to select in Furniture
- Bug fixes

## 1.12.3 — 16 Nov 2026

- Site Survey PDF tighter: Issues And Actions removed, one Rooms And Services Overview table
- Bug fixes

## 1.12.2 — 16 Nov 2026

- Selecting works again: with no tool picked, a tap on any door, window, pillar, outlet or piece of furniture selects it
- Site Survey PDF much shorter
- Bug fixes

## 1.12.1 — 16 Nov 2026

- Photos: add photos already on the device (Choose From Library) as well as taking new ones
- Photos button in the top bar with a count, and Add photos in the Room panel; the panel is now Notes And Photos
- Bug fixes

## 1.12.0 — 16 Nov 2026

- Site Survey PDF rebuilt as a professional survey report
- Bug fixes

## 1.11.1 — 16 Nov 2026

- The tool stays picked: after adding a door, outlet, pillar, bench or cabinet
- Hints and messages say what to do next
- Checked end to end by tapping on screen, as on site

## 1.11.0 — 16 Nov 2026

- Placing furniture and equipment
- Wall cabinets stay on the wall above the bench, and cabinets and drawers stay under it
- Each step only lets you pick up its own things (openings in Openings, outlets in Services…)
- On the plan, wall cabinets and the cabinets and drawers under a bench are see-through, so what they overlap stays readable
- Backups and live links: GitHub limits how often a project can be written
- Site survey: headings and labels in title case (Rooms Overview, Room Details, False Ceiling, Equipment Needs…)

## 1.10.3 — 15 Nov 2026

- Greek: the remaining untranslated messages translated and awkward phrases reworded; dates read σήμερα
- Bug fixes

## 1.10.2 — 15 Nov 2026

- Messages appear at the bottom centre of the screen

## 1.10.1 — 15 Nov 2026

- New project wizard: besides the name, initials and version, pick the floor, name the first room and start from a plan

## 1.10.0 — 15 Nov 2026

- Furniture and Equipment: one + Add button opens a library of everything that can go in a room, as tiles grouped
- New project asks for the site or hospital, your initials (DT, remembered) and the version (e.g. 1.1.1), and names it like Gen

## 1.9.6 — 15 Nov 2026

- Equipment: chemicals cabinet (600 × 500 mm to start, any size)

## 1.9.5 — 15 Nov 2026

- Delete this project… in the project menu (it asks first); the next open project takes its place

## 1.9.4 — 15 Nov 2026

- Share: Switch off and Remove are red, so it is clear they stop a link
- Bug fixes

## 1.9.3 — 15 Nov 2026

- Several projects open at once, like documents in a desktop program
- Water system removed from Equipment (R/O covers water purification)
- Bug fixes

## 1.9.2 — 15 Nov 2026

- Share redesigned: invite someone by email or, on iPhone, iPad and Mac, by iMessage (an email address or a phone number)

## 1.9.1 — 15 Nov 2026

- Equipment reorganised: on the bench (sink, PC, printer, centrifuge)

## 1.9.0 — 15 Nov 2026

- English or Ελληνικά: Settings › General › Language
- Footer: units and the grid (with its size), the save status, small made-with icons, the source and © DT
- The warning about overlapping openings now says which two (type and width), on which wall and by how much

## 1.8.9 — 15 Nov 2026

- New departments are named Department 1, 2… and messages speak of departments and the plan, as the breadcrumb does
- Bug fixes

## 1.8.8 — 15 Nov 2026

- Type tidied throughout: one font (Sora) on a consistent scale of sizes, so labels, hints, fields
- The step tabs (Room, Walls, Openings…)

## 1.8.7 — 15 Nov 2026

- The footer, rethought: on the left the Key, units and grid

## 1.8.6 — 15 Nov 2026

- A tidier footer: coordinates, Key and grid on the left; the hint in the middle

## 1.8.5 — 15 Nov 2026

- A short splash screen when the app opens (tap to skip), in your light or dark theme
- Footer: what it is made with (HTML · CSS · JS · Python) and a link to the source on GitHub

## 1.8.4 — 15 Nov 2026

- The project menu in the breadcrumb has Save and Save as
- Tapping the app’s name (or its icon) at the top left opens Home

## 1.8.3 — 15 Nov 2026

- About: when a new version is found, Update now is a blue button

## 1.8.2 — 15 Nov 2026

- The custom-size piece in Equipment is now called Analyzer (give it any name and size, as before)

## 1.8.1 — 15 Nov 2026

- Equipment: PTS (pneumatic tube station) replaces the sample rack, and UPS is added
- The bar of choices above the plan no longer grows with a “Tap where it goes” hint

## 1.8.0 — 15 Nov 2026

- Simpler breadcrumb at the top
- Laboratory groups are now called departments and only appear in the breadcrumb when a floor has more than one

## 1.7.8 — 15 Nov 2026

- Outlets, network points, water, drain and air are smaller on screen

## 1.7.7 — 15 Nov 2026

- A power board never sits inside a wall

## 1.7.6 — 15 Nov 2026

- Power boards are placed properly

## 1.7.5 — 15 Nov 2026

- Room dimensions smaller still on screen, with their lines closer to the walls

## 1.7.4 — 15 Nov 2026

- Wall hatch scale is 20 by default (projects where you set your own keep it)
- Room dimensions and room names are smaller on screen, and the dimension lines sit closer to the walls

## 1.7.3 — 15 Nov 2026

- Export is simpler: Compare visits, Room schedule (CSV) and Plan to scale are gone
- Bug fixes

## 1.7.2 — 15 Nov 2026

- Power boards go on either side of a wall

## 1.7.1 — 15 Nov 2026

- Power boards come in any size

## 1.7.0 — 15 Nov 2026

- Services: a power board (with its number of breakers) on a wall, pillar or shaft
- Computers: Save opens a Save dialog, as in any desktop program (the site survey PDF included), instead of the share sheet
- Links are copied rather than sent through the system share sheet, so messaging apps no longer appear

## 1.6.3 — 15 Nov 2026

- Phones: the header fits on one row, and the floor
- Bug fixes

## 1.6.2 — 15 Nov 2026

- 3D: an empty floor below yours gets the outside walls and windows of your floor, so the building reads as a whole

## 1.6.1 — 15 Nov 2026

- 3D shows the floors set below the one you are on, even empty ones

## 1.6.0 — 15 Nov 2026

- Project file with the DXF
- Opening a project file you already have on this device asks whether to carry on from the file or open it as a separate copy
- On computers, with exports going straight into a folder, the project file there is kept up to date as you work

## 1.5.0 — 15 Nov 2026

- Settings › Where exports go, in plain words
- On computers, in browsers that allow it, exports can go straight into a folder you pick

## 1.4.3 — 15 Nov 2026

- Saving a file through the share sheet no longer leaves an extra text file (Text.txt) next to it in Files
- Bug fixes

## 1.4.2 — 15 Nov 2026

- Editing together: when you and someone else change the same room before your copies catch up
- Export: on iPhone and iPad, Save to Files remembers the folder you last used, so pick your DXF folder once

## 1.4.1 — 15 Nov 2026

- App icons are now SVG, sharp at any size
- Bug fixes

## 1.4.0 — 15 Nov 2026

- Editing together: anyone you share a live link with can edit the project too, with their own GitHub token

## 1.3.5 — 15 Nov 2026

- Settings redesigned in the style of iOS

## 1.3.4 — 15 Nov 2026

- Wording: “works offline, no internet connection needed (Wi-Fi or mobile data)” instead of “works with no signal”
- Bug fixes

## 1.3.3 — 15 Nov 2026

- 3D: door, window and passage frames sit flush within the wall instead of poking through its faces

## 1.3.2 — 15 Nov 2026

- 3D shows doors, windows and passages properly

## 1.3.1 — 15 Nov 2026

- DXF: each beam is now one closed dashed polyline (its outline, ends on the wall faces) instead of two separate lines

## 1.3.0 — 15 Nov 2026

- Ceiling beams (in Pillars)
- DXF: beams go on a new layer, Room Beams, colour 125 with a dashed linetype, with the text “BEAM 300 u/s +2.40”

## 1.2.2 — 14 Nov 2026

- Floors have a number: set which floor you are on (for example the 3rd)
- Bug fixes

## 1.2.1 — 14 Nov 2026

- Site survey as a PDF: plan, room schedule, each room with its services, needs, checklist, notes and photos
- Export fits its panel: the buttons wrap onto two columns, with no sideways scrolling

## 1.2.0 — 14 Nov 2026

- Floors: a hospital has floors, each with its laboratories (the floor button next to Laboratory)
- Wall elevations: any wall seen from inside the room
- Heights: services have a height above the floor (shown in 3D, elevations and the survey), windows a sill and height
- Equipment needs: PCs, printers, sinks, centrifuges, reverse osmosis and the named equipment know which outlets
- Templates: save a room's furniture, equipment and services and drop them into another room in one tap
- Open an existing DXF as a faint underlay to trace over (File menu or the laboratory menu)
- Compare with an earlier visit
- Site checklist per room (measured, photographed, services counted, signed off), shown in the room list and the site survey
- Bug fixes

## 1.1.0 — 14 Nov 2026

- Backups: with a GitHub token, every project is backed up as you work into a private Gist on your account
- Storage in Settings: how much room your projects and photos take on this device, with a warning before it fills up
- Plan to scale (Export): the plan at 1:50 on A4 or A3, or 1:100 if it will not fit
- Every release is now checked automatically first
- Bug fixes

## 1.0.1 — 14 Nov 2026

- Tap a room's name on the plan to open its details; tap it again to close them and go back to what you were doing
- Devices still on the old 3.x versions now update to this version by themselves
- Bug fixes

## 1.0.0 — 14 Nov 2026

- Laboratories and rooms: several laboratories per hospital, each with its rooms
- Walls: sketch with Apple Pencil or a finger, start from a rectangle or an L
- Openings, pillars and shafts
- Services: electrical outlets (1P, 1P UPS, 3P UPS), network outlets (RJ45), water, drain and air, on walls, pillars or shafts
- Furniture and equipment as your own AutoCAD blocks
- DXF for AutoCAD 2018, millimetres 1
- 3D view with low, cut-away or full-height walls
- North from the compass along the first wall, or by hand; one tap squares the laboratory up and turns it landscape or portrait
- Sharing: a short live link that always opens the latest version, sent by email to one person or to anyone
- Files and reports: New, Open, Save and Save as; project files
- Works offline on any device once added to the Home Screen; light and dark themes; metric or feet and inches; undo and redo
