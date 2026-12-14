# Little Calendar

A tiny desktop widget that shows today's date, the time and your to-do list. Borderless, draggable and open source.

## Download

Get the latest version from the [Releases page](https://github.com/EshunBurge/ElectronCalendar/releases/latest):

| Platform | File |
| --- | --- |
| Windows | `Little-Calendar-Windows-Setup.exe` |
| macOS | `Little-Calendar-macOS.dmg` |
| Linux | `Little-Calendar-Linux.AppImage` |

The installers are not code-signed yet. Windows may show a SmartScreen warning (choose "More info", then "Run anyway"). On macOS, right-click the app and choose Open the first time. On Linux, make the file executable (`chmod +x Little-Calendar-Linux.AppImage`) and run it.

## First run

Little Calendar opens a settings window the first time, with a live preview. Change anything and the widget on your desktop updates as you go. Open it again any time with the three dots in the widget's title pill.

## Settings

**Look**
- Seven color themes or any custom accent, light, dark or match-my-system, custom text and background colors, and a gradient, solid, dotted or grid background.
- Eight fonts, chosen separately for the date, time and title and for the text. The default is a lightly pixelated font.
- Overall size (70 to 170 percent), date and time size, width, corner roundness, border thickness and opacity.

**Show**
- Title text, a greeting with your name, the date (weekday, month style, year, order), the time (12 or 24 hour, AM or PM, seconds), a second time zone, this month's calendar, a countdown to a day, a short note of your own, and the to-do list.

**Window**
- Keep on top, start when you sign in, lock position, show or hide with Ctrl or Cmd + Shift + L, move to a corner, reset all settings, and Quit.

## To-dos

Type in the "+ Add a to-do" box and press Enter. Click the box to check an item off, double-click the text to edit it, and use the × on the right to delete it. You can allow up to 10 items and hide the ones you have checked.

Drag the widget by any empty part of the panel. It remembers where you left it.

## Run from source

```
npm install
npm start
```

## Build installers

```
npm run dist
```

This builds for the platform you are on. To build all three at once, push a version tag (for example `git tag v1.0.0 && git push --tags`). The workflow in `.github/workflows/release.yml` builds Windows, macOS and Linux and attaches the files to a GitHub Release.

## Credits

Fonts: Jersey 15, VT323, Silkscreen, Figtree, Fredoka, JetBrains Mono, Fraunces and Caveat, all under the SIL Open Font License (licenses in `assets/fonts/LICENSES.txt`).


## Looks

The Look tab starts with nine ready-made looks (Lavender classic, Arcade night, Matcha desk, Paper and ink, Sunset, Green terminal, Ocean glass, Sketchbook, Rose quartz). Pick one, then change anything.

## Website

`index.html` in the repo root is the product website (served by GitHub Pages at https://eshunburge.github.io/ElectronCalendar/). The widget window of the desktop app is `widget.html`.
