repo: (not yet connected)
branch: main
path: docs/

## Last sync
date: 2026-12-04T00:00:00Z
commit: (unknown — repository not connected)

### Updated in this project
- App version V3.33: the same bottom bar (theme switch, colour dots, Developed by and Terms) on the Classic Tab view, Classic List view and Interactive Home. Service-worker cache `electrical-tools-gh-v3-33-0`.
- App version V3.34: ships with the IFL-3 and ASU-3 MOTOR starter projects and their studies (project file of 23 Dec 2026), added once per device without duplicates. Service-worker cache `electrical-tools-gh-v3-34-0`.
- App version V3.32: sharper Interactive icons, iPhone-style push, sheet and press motion, Tools Folders / List switch, one Classic / Interactive switch design everywhere, Classic library and spacing tweaks. Service-worker cache `electrical-tools-gh-v3-32-0`.
- App version V3.31: Interactive Tools folders open like iPhone folders (zoom from the folder, icons pop in with names, zoom back on close). Service-worker cache `electrical-tools-gh-v3-31-0`.
- App version V3.30: short names under every tool icon in the Interactive Tools folders and the Favourites widget; How to added to the Learn folder. Service-worker cache `electrical-tools-gh-v3-30-0`.
- App version V3.29: How to widget on Interactive Home (100 hands-on how-tos, rotating at random, each with steps, a worked example and a one-tap Try it), all listed in Library → How to. Service-worker cache `electrical-tools-gh-v3-29-0`.
- App version V3.28: Interactive theme rebuilt in the Apple style (widget Home, floating tab bar with Search, App Library tools with touch-and-hold actions, iOS-style tool screens with a result sheet, Files-style Projects with pin and swipe, iOS-style Settings with Export everything, iPad three columns); new References page in both themes. Service-worker cache `electrical-tools-gh-v3-28-0`.
- App version V3.27: Battery Sizing on published manufacturer data (Saft SBLE/SBM/SBH, HBL KBM, Exide Marathon L, EnerSys PowerSafe SBS, Exide Classic OPzS); Classic home List view and Tab view switch. Service-worker cache `electrical-tools-gh-v3-27-0`.
- App version V3.26: new Battery Sizing tool (IEEE 1115 Ni-Cd / IEEE 485 lead-acid): voltage window and cell count, duty cycle from a DC load list or UPS, typical Kt with vendor override, next larger cell, vendor-cell check, cell-count options, charger and IEC 62485-2 ventilation. Service-worker cache `electrical-tools-gh-v3-26-0`.
- App version V3.25: Classic home is a grouped launcher (Sizing, Analysis, Protection headings in family colours; equal tiles three to a row; libraries, Help, theme switch and colour dots on one screen). Service-worker cache `electrical-tools-gh-v3-25-0`.
- App version V3.24: credits read "Concept and development: Tarun Goel and Shashank Kanade, COE-ELE, IR" in the terms and Interactive About. Service-worker cache `electrical-tools-gh-v3-24-1`; always fetches the newest files on open.
- App version V3.23: terms shown at every launch with a mandatory Accept; owner COE-ELE, IR; project Export and Import (imported calculations join each tool History in both themes); colour dots only in Interactive Settings; Classic Themes buttons label-only. Service-worker cache `electrical-tools-gh-v3-23-0`.
- App version V3.18: scaled tray cross-section at the head of the Trays section (wall, side rails, cables at real diameter and position, stacked tiers, clearance and tier dimensions). Service-worker cache `electrical-tools-gh-v3-18-0`.
- App version V3.17: Cable Tray Sizing Result gained a Trays section (per-tray contents, width used, free width, occupancy and load, with tier heights); cables are now packed tray by tray in entry order and the load check uses the heaviest tray. Light theme removed — Navy, Discipline and Dark remain. Service-worker cache `electrical-tools-gh-v3-17-0`.
- App version V3.16: added the Discipline theme (family colour coding by tool: Sizing steel blue, Analysis green, Protection red, Reference brown). Light, Navy and Dark are unchanged. Service-worker cache `electrical-tools-gh-v3-16-0`.
- App version V3.15; service-worker cache `electrical-tools-gh-v3-15-0`. Deploy bundle rebuilt (docs/app.html, deploy/app.html).
- Cable Tray Sizing brought to parity with the other tools: Help sheet (How to use / Basis / Assumptions), Save Project, History, and two seeded worked cases.
- Glands & Lugs gained its own Help topic and Basis / Assumptions sheet, opened from the Glands tab of Libraries.
- Generator Operating Point now takes the motor's running load as kW / η, matching the other tools; Help basis updated.
- Help corrections: parallel-runs divisor in the cable voltage-drop formula, two topic titles realigned to the home screen, and an empty seeded Switchgear case removed.

## Sync history
### Updated in this project (V3.13 and earlier)
- App version V3.13; service-worker cache `electrical-tools-gh-v3-13-0`.
- Cable Sizing Sensitivity rebuilt: headroom bars, a solved "how far before it fails" table ranked tightest-first, and one slider at a time via a chip row.
- Breaking-point search memoised off the entered case; slider drag cost down from 64 ms to 5.5 ms per frame.
- Help calculation-flow diagram no longer collapses, in both Help surfaces, for all eleven tools.

## Sync history
### Updated in this project (V3.12 and earlier)
- App version V3.12; service-worker cache `electrical-tools-gh-v3-12-0`. Deploy bundle rebuilt (docs/app.html, deploy/app.html).
- Calculator icon replaces the Calculate button in every tool; Cable Library moved to the last navigation position.
- Sensitivity promoted to a top navigation step after Results and removed from the bottom bar in all five tools that carry it.
- Motor Starting method as a 2×2 button group; Short Circuit motor-group tags; c-factor segmented buttons; Transient Sensitivity rebuilt around per-stage MW, per-stage frequency setting, and load application / rejection timing.

## Sync history
### Updated in this project (V3.11 and earlier)
- Detailed and 1-page PDF report buttons on the Export tab of all eleven tools; Switchgear, Arc Flash and Protection Coordination gained a printable report for the first time.
- App version V3.11; service-worker cache `electrical-tools-gh-v3-7-0`. Coordination PDF reports carry the TCC chart; nine-step coordination procedure in the Basis tab and home Help; calculation-flow diagrams in every tool's help.
- Licence and ownership pass: terms-of-use gate on first launch (acceptance stored per browser), optional user name, Terms button on Home, licence stamp on every report / CSV / shared summary, LICENSE file, `/*!` copyright headers in engine.js and protlib.js, React MIT notice, and four fingerprint records seeded into the libraries (topped up by id so existing edits survive).
- Protection Coordination: motor inputs on a Power feeder reduced to starting current and duration (starting power factor removed; currents now summed arithmetically).
- Protection Coordination: per-feeder "Show <tag> on chart" buttons at the foot of the Result tab replace the single switchboard tick box; each board draws in its own colour.
- Save Project pinned at the top of the Result tab in all eleven tools (it had been nested inside a button group in eight of them) and renamed from "Save case" in Protection Coordination, Short Circuit and Arc Flash — one name for one action.
- Fixed invisible SVG labels across six tools (coordination chart axis values, switchgear arrangement, RoCoF / Transient / CPP single-line diagrams, short-circuit source glyphs) — labels are now built as real SVG text nodes rather than template holes inside <text>.
- iPhone PWA shell pinned to the viewport — the bare strip under the bottom tab bar is gone (docs/index.html).
- Protection Coordination: Power feeders take peak bus load, bus power factor and the largest motor's starting current, duration and power factor; pick-up and ride-through are checked and a Switchboard loading overlay can be switched on from the Result tab and drawn on the chart.
- Relay curve lists corrected to IEC 60255-151 with TMS in Protection Coordination and Arc Flash (the editors still offered the IEEE C37.112 shapes and a time dial); Protection Settings library note updated.
- Coordination chart axis values enlarged (11 px decades, 9 px sub-divisions).
- Save case moved to the top of the Result tab in every tool and pinned while the result scrolls.
- Short Circuit Calculator: Export tab no longer rendered the Calculate step panes.
- Coordination Help Basis page now opens with an "In this case" block: the IEC shape and constants of every relay in the chain plus the equation behind each overlay switched on; references corrected to IEC 60255-151.
- App version V3.9.1; service-worker cache `electrical-tools-gh-v3-5-1`.
- Relay curves moved from IEEE C37.112 to IEC 60255-151 (LTI / SI / VI / EI) with TMS as the time setting; library entries and worked examples reseeded.
- Motor FLC in Protection Coordination is now calculated from the nameplate and read-only.
- Home Help topics each carry a Formulas used block; coordination Basis page lists the IEC constants.
- App version V3.9; service-worker cache `electrical-tools-gh-v3-5-0`.
- Bottom tab bars fill the safe-area strip in every tool; Home screen gap removed.
- Coordination chart gained marked decade and 2/5 scales on both axes; Help lists the formula for every curve type.
- Launch animation extended to 2 s; CPP Sizer icon redrawn from the supplied sketch; overlay reference curves now default to off.
- App version V3.8; service-worker cache `electrical-tools-gh-v3-4-9`.
- Input tabs shortened: number fields pair two to a line in Protection Coordination, Arc Flash, Motor Starting, CPP Sizer and Generator Operating Point; summary chips added to the Coordination device tabs. Touch targets unchanged at 44-46 px.
- App version V3.7; service-worker cache `electrical-tools-gh-v3-4-8`.
- Help button on Short Circuit, Motor Starting, Arc Flash and Protection Coordination (How to use / Basis / Assumptions); Home Help section completed so every tool is covered.
- Arc Flash and Protection Coordination: History removed from the header, kept on the bottom tab bar.
- Protection Coordination: relay thermal formula shown under the selected relay; Study settings moved to the top of the Result tab; third-device option moved to the bottom of the Upstream tab.
- App version V3.6; service-worker cache `electrical-tools-gh-v3-4-7`.
- Protection Coordination: feeder type per position (Motor / Transformer / Power feeder downstream; Transformer primary / Power feeder upstream and middle), device choice narrowed to Relay 50/51, MCCB LSIG and HRC fuse, motor nameplate block feeding the starting and thermal overlays, six selectable relay thermal curves (ABB REM, Siemens 7UM, Easergy P3M32, SEL-710, Schneider LTMR, SEPAM M87), and transformer data with both winding voltages referred to the downstream chart base.
- Protection Settings library now states the reference model behind each generic curve (MCCB T-M, LSIG, fuse, relay, O/L).
- App version V3.5; service-worker cache `electrical-tools-gh-v3-4-6`.
- Homepage icons redrawn: Motor Starting (motor + inrush trace), Protection Coordination (concave TCC pair), Generator Operating Point (G + capability curve), Switchgear Sizing (panel plan view), CPP Sizer (turbine, HRSG, stack).
- Arc Flash and Protection Coordination now carry the standard Calculate / Export / History bottom tab bar; Coordination gained a dedicated Export tab (CSV, share summary, save case).
- Coordination plot retheming: white plot ground, green dotted log grid, blue solid downstream, black dash-dot middle, red dashed upstream, and distinct colours for the reference overlays.
- Arc Flash: added 22 kV and 33 kV switchgear presets (gap 222 mm / 254 mm, working distance 910 mm / 1000 mm) and 22/33 kV voltage chips; added CSV export of the full study including the calculation trace.
- Protection Coordination: optional third device in the chain, with every consecutive pair checked separately and a per-pair margin table; the worst pair drives the verdict and the one-click fixes.
- Protection Coordination: new reference overlays — motor hot thermal curve from manually entered ×FLC/second points, motor starting at 100 % and at a reduced start voltage, and a transformer energising inrush point.
- Protection Coordination: feeder-device check against whichever reference curves are switched on, with suggested settings (motor feeder above the starting curve and below the hot thermal curve; transformer feeder below the damage curve and riding through inrush); plus CSV export.
- Worked examples reseeded to v13: Arc Flash now has three (433 V ACB, 3.45 kV MCC relay, 33 kV switchgear), Coordination has three (11 kV three-device chain with inrush, 11 kV motor feeder with thermal and 80 % V start, LV MCCB/ACB).
- Each tool's own header icon synced to the new homepage glyph (Switchgear, CPP, Generator, Motor Starting, Coordination, RoCoF, Transient, Arc Flash) — previously only the launcher was updated.
- Coordination: the Overlay reference curves controls now sit on the Downstream tab (with the inputs they drive); the Result tab gained a "Show on chart" picker to hide or show each device and overlay, all shown by default.
- App version stamp bumped to V3.4 (homepage header and footer, and `window.APP_VERSION` which every tool footer reads — it was still showing V2.2/V3.3).
- `docs/CHANGELOG.md` and a copy of this file added to the published folder so the notes travel with the download.
- Service-worker cache bumped to `electrical-tools-gh-v3-4-5`.

## Screen map
| Screen | Built from |
| --- | --- |
| Home / tool launcher | ElectricalAppM.dc.html |
| Cable Sizing (incl. Reverse) | CableAppM.dc.html, engine.js |
| Transformer Sizing | TrafoAppM.dc.html |
| Switchgear Sizing | SwgrAppM.dc.html |
| CPP Sizer | CPPAppM.dc.html |
| Generator Operating Point | GenAppM.dc.html |
| RoCoF and Nadir Frequency | DfdtAppM.dc.html |
| Transient Analysis | TransientAppM.dc.html |
| Short Circuit Calculator | SCCAppM.dc.html |
| Motor Starting Voltage Drop (incl. Reverse) | VDMAppM.dc.html |
| Arc Flash Estimator | ArcFlashM.dc.html, protlib.js |
| Protection Coordination | ProtCoordM.dc.html, protlib.js |
| Cable Tray Sizing | TrayAppM.dc.html, glandlib.js, engine.js |
| Libraries / Protection Settings / Glands & Lugs | LibraryM.dc.html, glandlib.js |
| Help (home topics) | HelpM.dc.html |
| Help (per tool: use / basis / assumptions) | HelpSheet.dc.html |
| Offline PWA | docs/app.html, docs/index.html, docs/sw.js, docs/manifest.json |
