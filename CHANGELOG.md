# Electrical Engineering Suite — change log

App version V3.34 · service-worker cache `electrical-tools-gh-v3-34-0`

## V3.34 — Starter projects
- The app now ships with the IFL-3 and ASU-3 MOTOR projects and their 12 studies, plus the unfiled study 52-F3 vs 52-INC · FAIL, as in the project file of 23 Dec 2026. They are added once on each device, merged by name: a device that already has them gains nothing twice, and a project deleted later does not come back.
- A worked example filed into a project now stays in the project; refreshing the worked examples no longer removes it or adds a second copy.

## V3.33 — One bottom bar
- The Classic Tab view bottom bar (Classic / Interactive switch with the three colour dots on one row, then Developed by COE-ELE, IR and Terms · version) is now also the bottom bar of the Classic List view and of Interactive Home. The colour dots stay in Interactive Settings as well.

## V3.32 — Sharper icons, iPhone-style motion, Tools list, one theme switch
- Interactive icons are drawn at whole-pixel sizes (56 px icons, 32 px symbols, slightly heavier strokes) and nothing is left on a scaled layer after an animation, so icons and names stay sharp. Icon names are 12 px medium; the Favourites widget lets a long name wrap to two lines instead of cutting it.
- Motion follows the iPhone navigation curve: a tool or project slides in from the right while the page behind slides a little to the left and dims, and both slide back on Back; the page you came from keeps its scroll position. Sheets rise from the bottom and slide away when closed; menus, folders and icons settle smoothly; icons and cards press in slightly under the finger. Reduce Motion turns all of it off.
- Interactive Tools has a Folders / List switch. List shows every tool by family with its description and a Favourites star; the choice is remembered on the device.
- The Classic / Interactive switch is the same everywhere: the Interactive segmented control, labelled Classic and Interactive, on Interactive Home, in Interactive Settings and on the Classic home in both List and Tab views.
- Classic List view: Protection Settings sits beside Lugs & Glands in the Libraries grid; tool rows are a little shorter.
- Classic Tab view: more space between the Sizing, Analysis, Protection and Libraries sections.

## V3.31 — Folders open like iPhone folders
- Interactive Tools: tapping a folder's name, its “+3 more” corner or its empty space opens the folder the iPhone way. It grows out of the folder on the page over a blurred background, the icons pop in one after another with their names, and it shrinks back into the folder when you tap outside or press Escape.
- Tap an icon in the open folder to start the tool; touch and hold for quick actions. Show as list gives the old list with descriptions and Favourites stars.
- Keyboard and screen readers: the open folder is a dialog, focus starts on the first tool, stays inside until it closes, and returns to the folder's name. Android Back closes it. With Reduce Motion on it opens and closes without the zoom.

## V3.30 — Names under the tool icons
- Interactive Tools: every large icon in a folder carries a short name beneath it (Cable, Transformer, Switchgear, Cable Tray, CPP, Battery, Generator, Transient, Motor Start, Short Circuit, Arc Flash, Coordination; Cables, Generators, Transformers, Motors, Lugs & Glands, Protection; Help, References, How to). The small icons in a folder are summed up as “+3 more” and open the full list.
- The Favourites widget on Home shows the same short names under its four icons.
- Learn gains a How to icon that opens Library → How to.
- Screen readers hear the full tool name, which always contains the short name shown.

## V3.29 — How to
- Interactive Home has a How to widget, in the spirit of the iPhone Tips widget: one short how-to at a time, picked at random from 100, changing every 15 seconds while Home is on screen (pause button; it stays still with Reduce Motion) and on every return to Home. The shuffle button shows another at once.
- Each how-to opens to three or four plain steps, a Try this box with real numbers or a shipped worked case, and one button that does it: opens the tool, loads the named worked example, fills the Quick check, opens a library, starts a new project, and so on. Trying one ticks it off; progress shows as “n of 100 tried”.
- The 100 cover Getting started (14), Projects (12), Sizing (34), Analysis (14), Protection (14), Libraries (8) and Know-how (4). All are listed in Library → How to, grouped by category with ticks, plus Surprise me.
- Worked examples can be opened by name from outside a tool, including before the tool has been opened on that phone.

## V3.28 — Interactive in the Apple style, References
- Interactive Home is a set of widgets: Continue (the last tool used with its last result and verdict, or the last saved study), the current project with a ring of tools used, four Favourites, and a Quick check that turns kW, volts, PF and efficiency into three-phase amps. Saves and imports confirm with a black pill at the top of the screen.
- The tab bar floats as a translucent bar (Home, Tools, Projects, Library) with Search as its own round button. Settings opens from the round icon at the top right and closes with Done.
- Tools is laid out like the App Library: folders for Suggestions, Sizing, Analysis, Protection, Libraries and Learn. Tap an icon to open the tool, tap a folder name for the full list with Favourites stars, and touch and hold (or right-click) any tool for New study, its last study, the worked example, How it works, and Favourites.
- Tool screens in Interactive: a navigation bar with a text Back button naming where you came from, the steps as a segmented control, grey section headings, iOS segmented options, the result as a sheet above a floating tab bar (tap it or swipe it up for the Result step).
- Projects work like the Files app: search, pinned projects as cards, folder icons in the project colour, swipe left for Export and Delete, touch and hold for Open, Make current, Pin, Export, Rename and Delete.
- Settings follows iOS Settings: grouped rows with coloured icons for Theme, Colours, Projects and studies, Export everything (every project and loose study in one file; Import puts each project back), Help, References, Terms and Version.
- iPad in landscape: sidebar, project list and the open study side by side.
- References: one page listing every standard, manufacturer data sheet and company guideline the tools use, with what each tool takes from it, links to the published battery data sheets, a By tool view and a search. In Interactive it is the References tab of Library (also in Search and Settings); in Classic it sits beside Help on the home screen.
- Glass falls back to solid where a phone cannot blur or the person has asked for reduced transparency; motion respects Reduce Motion.

## V3.27 — Sourced battery data, Classic list and tab views
- Battery Sizing now runs on published manufacturer data instead of typical curves: Saft SBLE, SBM and SBH (Ni-Cd L, M, H) and HBL KBM, all after prolonged float charge at 20 °C, as IEEE 1115 requires for float service; Exide Marathon L (VRLA 2 V), EnerSys PowerSafe SBS (VRLA 12 V block) and Exide Classic OPzS (vented tubular), constant-current at 20 °C. Each type names its source and reference cell; supplier Kt entries still scale the curve.
- HBL KBM uses HBL's own float data at 1.10 and 1.14 V/cell; its 1.00 and 1.05 V/cell rows follow the Saft SBM float shape, calibrated to HBL's sizing sheet (Kt 1.2478 at 60 min, 1.022 V/cell).
- End voltages above the published range (Ni-Cd above 1.14 V/cell, lead-acid above 1.90) are flagged CHECK, because the Ah would be understated; Cell count options show the cell count that brings the end voltage back into the data.
- Lead-acid temperature correction follows IEEE 485 Table 1, referred to the 20 °C data. Default load window is now 93.5–121 V (−15 / +10 %).
- Classic home: a Home view switch at the top chooses List view (the V3.24 full-width rows) or Tab view (the grouped tiles). The choice is remembered on the device.

## V3.26 — Battery Sizing (new tool)
- New Sizing tool: station battery Ah by the IEEE section method — IEEE 1115 for Ni-Cd (pocket plate L, M, H) and IEEE 485 for lead-acid (VRLA, vented tubular). Four steps: System, Loads, Factors, Result, with Sensitivity, Export (detailed and 1-page PDF, workbook, share) and History, in both themes and in the tablet split view.
- Voltage window first: cells from the maximum load voltage and float, end voltage per cell from the minimum load voltage plus cable drop, and checks on float and boost. Boost above the load maximum is flagged with the remedies.
- Duty cycle from a load list (first minute, whole duty, last minute, random, custom periods) or from a UPS rating / vendor battery current. Electronic loads are taken at minimum voltage, coils and lamps at nominal, converters at output ÷ efficiency.
- Typical Kt and temperature data built in; vendor Kt entries scale the curve. Required Ah = max section × design margin × ageing, then the next larger standard cell (never the smaller). A vendor's proposed cell is checked against it.
- Also reports cell-count options (more cells with dropping diodes), charger rating, and battery-room ventilation to IEC 62485-2.
- Worked examples: the IEFCL3 Ammonia/Urea 110 V DC duty cycle and the CB-UPS-301 battery, as offered and with the corrected basis.
- Classic home: Battery Sizing joins Sizing (six tiles). Interactive: listed under Sizing, searchable and filed into projects.

## V3.25 — Classic home, grouped launcher
- The Classic home now groups the tools under Sizing, Analysis and Protection, each heading in its family colour with a tool count, and shows them as equal tiles three to a row (more columns on a tablet). Icons take the family colour in every colour theme, with lighter shades in Dark.
- Libraries are a three-column block, Help is a single bar, and the Classic / Interactive switch sits beside the colour dots, so the whole home fits on one phone screen. The header is more compact.
- RoCoF and Nadir Frequency, when unlocked, appears as a tile under Analysis and the count shows 4.

## V3.24 — Credits wording
- The app now checks for the newest files every time it opens, so a new upload shows straight away instead of after the host's 10-minute cache. Saved copies are used only offline.
- The terms now carry a Credits clause: "Concept and development: Tarun Goel and Shashank Kanade, COE-ELE, IR." Interactive Settings → About reads "Concept and development" with "Tarun Goel · Shashank Kanade" beneath. The names appear only in the terms and About; the LICENSE file names COE-ELE, IR alone.

## V3.23 — Terms at launch, project export and import
- The terms of use open every time the app is launched and must be accepted with the Accept button before it can be used; there is no way to dismiss them without accepting. Within the same launch they stay reachable from Terms (Classic) or Settings (Interactive) with a Close button.
- Ownership in the terms, report footers, file headers and page metadata is COE-ELE, IR. The terms and the Interactive About section credit Tarun Goel and Shashank Kanade. Licence queries go to COE-ELE, IR; the personal LinkedIn links beside "Developed by" are removed.
- Interactive: Export and Import are explicit. Export saves a project as one file (or opens the share sheet on a phone); Import on the Projects page reads that file on any device. Every calculation in it is added to its tool's History on that device, so it appears in both themes. Importing the same file twice does not duplicate calculations.
- Interactive: the colour dots are on the Settings page only. Home keeps the Classic / Interactive theme switch.
- Classic: the Themes buttons show just Classic and Interactive.

## V3.22 — Interactive by default
- The app now opens in the Interactive theme. Anyone who has chosen Classic keeps Classic.
- Interactive Home has a Classic theme / Interactive theme switch at the bottom, above the colour dots, as well as in Settings.
- The Netlify copy of the app has a navy icon, so it can sit beside the GitHub copy (red icon) on the same phone and be told apart. The app itself is identical.
- Install details: the app description now credits COE-ELE, IR and lists every tool, and the installed app can rotate, so tablets can use the landscape split view.

## V3.21 — Dark fixes, Classic and Interactive themes
- Dark colours: text on tinted backgrounds is readable again. Selecting a theme or option, the hover on Home tiles, warning tags and highlighted chips had been drawing pale tints under pale text; Dark now keeps its own tint colours throughout.
- Also fixed for Dark: the selected cable size chip in Lugs & Glands and Cable Tray Sizing, the single-line diagram and voltage profile in the Motor Starting report, and the time-current chart in Protection Coordination, which is now always drawn on a white plot panel with dark labels.
- Protection Coordination report: the FAIL verdict in the Device pairs table was white on white in every colour scheme. The Result step's Next button now leads to Export, as in the other tools.
- Layouts are now called Themes: Classic (the original single home screen) and Interactive (tabs, projects and tablet split view).
- The colour picker section is gone. Three small colour dots at the bottom of Home (and of Settings in Interactive) switch between Navy, Discipline and Dark.

## V3.20 — Interactive theme (introduced as Theme B)
- Two layouts. Theme A is the existing single home screen. Theme B is new: switch between them on the Theme A home (Layout) or in Theme B's Settings. Tools, saved studies and libraries are shared by both.
- Theme B on a phone: a tab bar with Home, Tools, Projects, Libraries and Settings. Home greets you, searches tools, studies and projects in one field, shows the current project, four pinned favourites and the last studies you saved. Tools are grouped by family; the star pins a tool to Home.
- Projects: create one per job. While a project is current, every study saved with Save Project in any tool is filed in it. A project lists its studies by tool; tap one to open the tool with that study loaded, or move it to another project. Studies saved with no current project and the worked examples have their own lists.
- Share a project as one file (.ees.json) through the phone's share sheet, and Receive it on another phone or tablet, which adds the project and all its studies.
- Theme B on a tablet: a sidebar replaces the tab bar, and every tool opens in split view with the step being edited on the left and the result on the right, updating as you type. In portrait the sidebar steps aside while a tool is open so the split still fits.
- Theme B gives the tools system type, softer dividers, rounded controls and translucent bars, in Navy, Discipline and Dark.
- Back navigation no longer drops out of the app after leaving and returning to Home.

## V3.19 — Consistent controls, Back navigation
- Cable Tray Sizing now works like the other tools: Help and Reset at the top, Calculate / Export / History at the bottom, a result strip above Back and Next, and an Export tab with Detailed and 1-page PDF reports, Excel workbook and Share summary.
- Sensitivity moved from the step strip at the top to the bottom bar, directly after Calculate, in Cable Sizing, Transformer Sizing, Motor Starting Voltage Drop, Short Circuit and Transient Analysis.
- Each Sensitivity page opens with short How to use instructions.
- The Cable Library button was removed from Cable Sizing and Motor Starting Voltage Drop; the cable library stays on the Home screen under Libraries.
- The device or browser Back button now steps back through the app (steps, tabs, open sheets, then Home) instead of closing it. Back on Home closes the app as before.
- Home: the library buttons no longer show row counts.
- Credits read "Developed by COE-ELE, IR" on screens, reports, workbooks and shared summaries.
- Export options use the same icons in every tool.

## V3.18 — Tray cross-section
- The Trays section now opens with a scaled cross-section looking along the route: the wall, the side rails, each cable drawn at its real diameter in its real position, stacked tiers, the wall clearance and the tier spacing. Spaced groups show the one-diameter gap between cables.

## V3.17 — Trays breakdown, Light theme removed
- Cable Tray Sizing: the Result step gained a Trays section. Each tray is listed with its own contents, width used, free width, occupancy bar and load per metre, plus its tier height in a stack.
- The cables are now laid out tray by tray in the order they were entered, each tray filled before the next is started, instead of being assumed to split evenly. The load check now uses the heaviest tray rather than the average, so a multi-tray route is checked against the tray that actually carries the most.
- The Excel export carries the per-tray breakdown.
- The Light theme has been removed. Navy, Discipline and Dark remain; anyone who had Light selected falls back to Navy.

## V3.16 — Discipline theme
- A fourth theme, Discipline, sits alongside Light, Navy and Dark. The existing three are unchanged.
- Discipline colour-codes the tools by family: Sizing steel blue, Analysis green, Protection red, Reference brown. Sizing sits on a steel blue rather than the navy ink, so the accent stays distinct from body text. On Home each tool carries its family colour as a left spine; inside a tool the family colour becomes the accent, so step markers, primary buttons and section labels follow it, and a spine down the left edge of the screen says which family you are in.
- A family key appears under the theme picker while Discipline is selected.

## V3.15 — Help, worked cases and consistency audit
- Cable Tray Sizing now has the same Help sheet as every other tool: How to use, Basis (every formula in the order applied) and Assumptions, which names each placeholder figure explicitly — the estimated cable weight, the estimated tray self weight, the default allowable load at span, and the fact that rows added by diameter or by band are weighted as armoured.
- Cable Tray Sizing gained Save Project and History, and ships with two seeded worked cases: an MCC-13 LV feeder tray in a single layer, and an 11 kV three-core route at one-diameter spacing.
- Glands & Lugs has its own Help topic and Basis / Assumptions sheet, reached from a Help button on the Glands tab of Libraries. It records the COMET catalogue and DIN 46235 as the sources, and notes that the 225 and 625 mm² rows come through from the catalogue as printed.
- Home Help gained topics for Cable Tray Sizing and Glands & Lugs, in the same order as the home screen.
- Generator Operating Point: the motor's running load on the machines is now its electrical input, kW / η, matching Transformer Sizing, Motor Starting and Cable Sizing. It was previously the shaft kW, which understated the running load by the efficiency.
- Help corrections: the cable voltage-drop formula now shows the parallel-runs divisor the tool applies; two Help topics were renamed to match the home screen ("RoCoF and Nadir Frequency", "Generator Operating Point").
- Removed an empty seeded case from Switchgear Sizing history that carried a board tag and nothing else.

## V3.14 — Lug and gland library, Cable Tray Sizing
- New "Lugs & Glands" library. Pick armoured or un-armoured and a core group, then each cable row expands to the lugs and the gland for that cable: lug bore, palm width, length and stud options, and the gland's double-compression weatherproof and flameproof codes, entry thread, single-compression heavy and medium duty codes and nipple entry. Gland data is transcribed from the COMET cable gland catalogue; lugs follow DIN 46235. Each table exports to Excel.
- New tool: Cable Tray Sizing (rough estimation). Cable groups are added three ways — picked from the cable library by cores × size with the overall diameter looked up, entered by diameter, or counted by size band. Cables are laid in a single layer per cl. 5.2.2.1 of the cable sizing guideline, touching or at 1 De spacing per group.
- Tray results give the required width and the nearest standard tray (100 to 900 mm), occupancy of the usable width against the spare line, the number of trays and tier spacing when one tray will not hold the layer, and a load-per-metre check against the allowable load at the chosen support span. Exports to Excel.

## V3.13 — Sensitivity rebuilt in Cable Sizing, Help flow diagram fixed
- Cable Sizing Sensitivity reworked. Headroom bars replace the PASS/FAIL tags, showing how much of each check's allowance the design has used.
- New "How far before it fails" table: each entered input is solved on its own up to twice its value (+25 °C for temperature) and reports the value at which a check gives way, and which check that is. Sorted tightest first, so the binding constraint reads at the top.
- The six sliders collapse to a chip row with one slider shown at a time, ranked by the same margin. The breaking-point search is computed from the entered case and memoised, so dragging a slider no longer re-runs it.
- Accent colours carry their own fallback values, so headroom bars and the selected chip still paint if the design-system stylesheet fails to load.
- Help: the calculation flow diagram no longer collapses — box text stayed inside its border, step numbers align to the first line of a wrapped label, and the last step is no longer clipped. Applies to every tool's flow in both Help surfaces.

Sensitivity in Short Circuit, Motor Starting, Transient and Volt Drop is unchanged in this release.

## V3.12 — consistent controls and a reworked Sensitivity tab
- The Calculate button is now the calculator icon used in Cable Sizing, in every tool.
- Cable Library sits last in the navigation, after History, in the tools that carry it.
- Sensitivity is now a top step in the navigation, directly after Results, and is off the bottom bar in all five tools that have it.
- Motor Starting: the starting method is a 2×2 button group instead of a slider, and shows the resulting start multiple.
- Short Circuit: each motor group takes a tag, defaulted to M-<board>, shown on the board card, the single-line diagram and the report.
- Short Circuit Sensitivity: the c factor is three segmented buttons (1.0 / 1.05 / 1.1) with a note on when each applies.
- Transient Sensitivity rebuilt: machines in service, inertia, droop, governor time constant and total load shed removed. Added MW per shedding stage, a frequency setting per stage (0.1 Hz steps, ±4 Hz), load application timing and load rejection timing, all as live sliders.

## V3.11 — coordination guidance, flow diagrams and the chart on reports
- Protection Coordination: both PDF reports (detailed and 1-page) now carry the time-current chart with its legend, so the printed study shows the curves it judges.
- Protection Coordination: a nine-step coordination procedure added to the tool's Basis tab and to the Protection Coordination topic in the home Help.
- Every tool's help — the "How to use" tab and its home Help topic — now opens with a calculation-flow block diagram of the steps that sizing or study follows.

## V3.10 — two report depths everywhere
- Every tool's Export tab now offers **Detailed PDF report** and **1-page PDF report**. The detailed sheet is the full study; the 1-page sheet drops the inputs block, the supporting tables and the charts, keeping the verdict and the headline results.
- Switchgear Sizing, Arc Flash Estimator and Protection Coordination had no printable report at all. Each now has one: checks with build-up and supplier comparison; incident energy with shock boundaries and the calculation; device pairs with key figures and the margin table.
- The preview header names which depth is on screen.

## V3.9.6 — licence and ownership
- Terms of use screen on first launch: ownership, permitted use, access, engineering responsibility, no warranty, limitation of liability, data handling, breach and governing law (India). Acceptance is stored per browser, so it appears once.
- The terms screen takes an optional name. It is reachable afterwards from the Terms button at the foot of Home, where the name can be changed.
- Every exported report, CSV and shared summary now carries: Generated by EES <version> · © 2026 Tarun Goel · Licensed for authorised use only · User: <name> · Results must be independently verified before use in engineering decisions.
- LICENSE file added for the repository; `/*!` copyright headers added to engine.js and protlib.js in the form a minifier preserves.
- React and ReactDOM MIT notice shown on the terms screen.
- Four fingerprint records seeded into the equipment libraries. Existing installs receive them without losing their own edits: libraries are now topped up by id rather than replaced.
- Fixed before release: the generator fingerprint had been given an id already in use, so the top-up skipped it and no install would have carried it.

## V3.9.5
- The save button read "Save case" in Protection Coordination, Short Circuit Calculator and Arc Flash Estimator while the other eight tools read "Save Project". One action, one name: it is Save Project everywhere.

## V3.9.4
- Protection Coordination: the largest motor on a Power feeder now asks only for starting current and duration. Starting power factor is gone; the peak load and the start are added arithmetically, which is the conservative case a feeder setting should survive.
- Protection Coordination: the switchboard overlay is per feeder. Each Power feeder gets its own button at the foot of the Result tab, named for that feeder's tag — "Show TR-1 INCOMER on chart" — off until switched on, and each board draws in its own colour. The single tick box at the top of the Result tab is gone.
- Save Project now stays pinned at the top of the Result tab in every tool while the result scrolls. It had been nested inside a short button group in eight of them, so it only stuck within that group. Save Case and Save Project were the same action under two names; the button reads Save Project everywhere.

## V3.9.3
- Every label inside an SVG drawing was invisible, across six tools: the coordination chart's axis values, the switchgear arrangement's bus and section labels, the single-line diagrams in RoCoF/Nadir, Transient Analysis and CPP Sizer, and the source glyphs in the Short Circuit Calculator. The text was present in the markup but painted nothing on screen. Labels are now built as real SVG text and render everywhere.

## V3.9.2
- iPhone: the bare strip under the bottom tab bar is gone. The PWA shell is now pinned to the viewport itself instead of sizing a padded body by percentage.
- Protection Coordination: a Power feeder now takes the peak load on its bus, the bus power factor, and the largest motor that starts there with its starting current, duration and starting power factor. The setting is checked to pick up above the peak load and to ride through the combined current for the start duration, and a Switchboard loading overlay can be switched on from the Result tab to show it on the chart.
- Protection Coordination: the relay curve list is IEC 60255-151 (Long Time / Standard / Very / Extremely Inverse, Definite Time) and the time setting reads Time multiplier TMS. The list had still been offering the IEEE C37.112 shapes with a time dial. Same correction in the Arc Flash Estimator device block and the Protection Settings library note.
- Protection Coordination chart: decade labels on both axes raised to 11 px bold and the 2 / 5 sub-division labels to 9 px, so the values can be read on a phone.
- Save case now sits at the top of the Result tab in every tool and stays pinned while the result scrolls. Short Circuit Calculator's copy moved off the Export tab; Arc Flash and Protection Coordination gained one.
- Short Circuit Calculator: the Export tab no longer rendered the Calculate step panes underneath it.

### Still to come
- Detailed PDF report and 1-page PDF report as separate buttons on every tool's Export tab.

## V3.9.1
- Protection Coordination Help: the Basis page opens with an "In this case" block listing the formulas actually in play — the IEC shape and constants of every relay in the chain, and the equation behind each overlay switched on.
- Coordination Basis references corrected to IEC 60255-151 for the inverse-time equations (the entry still read IEEE C37.112).

## V3.9
- Relay curves changed from IEEE C37.112 to IEC 60255-151: Long Time Inverse (k = 120, α = 1), Standard Inverse (k = 0.14, α = 0.02), Very Inverse (k = 13.5, α = 1) and Extremely Inverse (k = 80, α = 2), with t = TMS · k / ((I/Is)^α − 1). The relay time setting is now the time multiplier TMS, not a time dial, and the suggested-settings search steps TMS in 0.05 increments. Protection Settings library entries and all worked examples reseeded accordingly.
- Protection Coordination: motor full-load current is calculated from the nameplate (kW, voltage, power factor, efficiency) and shown as a read-only field — it can no longer be typed over.
- Home Help section: every tool topic now carries a Formulas used block listing the equations behind it, grouped by stage. The Protection Coordination topic and the in-tool Basis page both carry the IEC curve constants.

### Migration note
A saved case or library entry created before V3.9 keeps its numeric time setting, which is now read as TMS. A relay saved with a time dial of 3 will read TMS 3 and plot far slower than intended — check and reset the time setting on any case carried over.

## V3.8
- Bottom tab bars now grow into the device safe area instead of reserving blank space under them, so the last row of buttons sits lower and the bar background fills the strip. Applied to every tool.
- Home screen no longer holds a flexible gap above the theme picker — the content runs straight through to the footer.
- Protection Coordination chart carries marked scales: long ticks and bold labels on every decade, short ticks with light labels on the 2 and 5 sub-divisions, on both axes.
- Protection Coordination Help now lists the formula for every curve type — the three IEEE C37.112 inverse shapes with their constants, definite time, instantaneous, MCCB long-time, short-time with I²t in and out, instantaneous, thermal-magnetic, the gG fuse band and the motor overload class.
- Launch animation runs for 2 seconds.
- CPP Sizer icon redrawn from the supplied sketch: generator with its coupling mark, turbine, HRSG and stack on a ground line. Updated on the launcher and in the tool header.
- All overlay reference curves in Protection Coordination now start switched off; changing the feeder type only clears the ones that no longer apply.

## V3.7 — shorter input tabs
- Number fields now pair two to a line in Protection Coordination, Arc Flash Estimator, Motor Starting Voltage Drop, CPP Sizer and Generator Operating Point. Fields with long labels, help text or a derived value underneath keep a full row, and selects, checkboxes and text areas still span the width. Touch targets stay at 44-46 px.
- Protection Coordination device tabs carry a read-only chip strip at the top — device class, current settings, motor full-load current and relay model, or transformer rating and voltages — so the figures can be checked without scrolling back.

## V3.6
- Help button added to Short Circuit, Motor Starting, Arc Flash and Protection Coordination, each with How to use, Basis and Assumptions, matching the other tools.
- Home Help section completed: Short Circuit Calculator, Transient Analysis, Arc Flash Estimator and Protection Coordination added, so all eleven tools and the libraries are covered.
- Arc Flash and Protection Coordination: History moved off the header — it lives on the bottom tab bar only.
- Protection Coordination: selecting a relay thermal curve now shows that relay's thermal formula with each term defined and a worked trip time at six times full load.
- Protection Coordination: Study settings moved from the Downstream tab to the top of the Result tab; the third-device option moved to the bottom of the Upstream tab.

## V3.5

### Protection Coordination — feeder types
- Each position now carries a feeder type. Downstream offers Motor, Transformer or Power feeder; the middle and upstream positions offer Transformer primary or Power feeder only, since a motor can only sit at the bottom of a chain.
- Protective device choices are now Relay 50/51, MCCB LSIG and HRC fuse at every position, picked from the library or entered by hand.
- A motor feeder takes a nameplate block: rated output, voltage, power factor, efficiency, full-load current (or derived from kW), locked-rotor multiple and start time. The starting envelope and hot thermal curve follow those figures, and the overlay panel stops asking for them twice.
- With Relay 50/51 on a motor feeder, the relay's own thermal curve can be selected — ABB REM, Siemens 7UM, Easergy P3M32, SEL-710, Schneider LTMR or SEPAM M87 — each seeded with its heating time constant and permitted overload, editable, plotted as an IEC 60255-8 thermal replica against the prior load.
- A transformer-primary feeder takes rating, impedance and both winding voltages. The damage curve is referred from the primary current to the chart base, which is always the downstream device's voltage (taken from the motor nameplate when the downstream feeder is a motor).
- Chart base voltage is shown on the current axis.

### Libraries
- The Protection Settings editor now states what each generic curve is modelled on, including the MCCB T-M reference (thermal-magnetic moulded-case breaker of the Schneider NSX / ABB Tmax XT class) and the LSIG reference (Micrologic / Ekip class electronic trip unit).

## V3.4

### Arc Flash Estimator
- 22 kV and 33 kV switchgear presets (conductor gap 222 mm / 254 mm, working distance 910 mm / 1000 mm) and matching 22/33 kV voltage chips.
- Calculate / Export / History bottom tab bar, in line with the other tools.
- CSV export of the whole study, including the calculation trace, shock boundaries and PPE category.
- Third worked example seeded: SS-33 33 kV switchgear, 51 element at 0.4 s.

### Protection Coordination
- Optional third device in the chain. Every consecutive pair is checked on its own and listed with its tightest margin; the worst pair drives the verdict and the one-click fixes.
- Reference overlays: motor hot thermal curve from manually entered ×FLC/second points, motor starting at 100 % volts, motor starting at a reduced start voltage, and a transformer energising inrush point.
- Feeder-device check against whichever reference curves are switched on, with suggested settings. A motor feeder must sit above the starting curve and below the hot thermal curve; a transformer feeder must sit below the damage curve and ride through inrush.
- Overlay reference curve controls now sit on the Downstream tab alongside the inputs they drive.
- Result tab has a Show on chart picker — every device and active overlay can be hidden or shown, all on by default.
- Calculate / Export / History bottom tab bar, with a dedicated Export tab (CSV, share summary, save case).
- Chart retheming: white plot ground, green dotted log grid, blue solid downstream, black dash-dot middle device, red dashed upstream, and separate colours for each reference overlay.
- Worked examples reseeded: 11 kV three-device chain with inrush, 11 kV motor feeder with thermal and 80 % V start, LV MCCB vs ACB.

### Icons
- Redrawn for Motor Starting (motor with inrush trace), Protection Coordination (concave TCC pair), Generator Operating Point (G with capability curve), Switchgear Sizing (panel plan view), CPP Sizer (turbine, HRSG, stack), RoCoF (frequency nadir plot), Transient Analysis (damped oscillation), Arc Flash Estimator (bus arc with boundary).
- Each tool's own header icon now matches its launcher icon; the Protection Settings library row matches the Coordination glyph.

## Earlier in this cycle
- Reverse-solve tabs on Cable Sizing (minimum size, maximum load) and Motor Starting Voltage Drop (largest motor startable).
- Short Circuit: phase-to-phase fault toggle, centred switchboard tags in the single line diagram, manual board voltage entry.
- Protection Settings library (renamed from Devices), read by both new tools and written back to by Coordination.

## Notes
- Device curves are generic models (gG fuses, MCCB I²t bands). Check manufacturer curves before issuing a production study.
- Motor hot thermal seed points are a generic withstand shape — replace them with the motor's own thermal sheet.
