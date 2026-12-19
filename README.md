# LNReader Reading & Translation Helper

![screenshot](screenshot.jpg)

A single custom-JS file for the LNReader app: colors character names, custom font, a selection bar with **online translation into any language** (133 languages), word meanings, a footer bar and a settings panel.

> v16 is one file and needs no dictionary parts. The old multi-part version with the offline Arabic dictionary is kept in [`legacy/offline-ar`](legacy/offline-ar) (tag `v14-offline-dictionary`).

## Install

You do not need to copy or paste any code: the app can load a JS file directly.

1. Download **`lnreader.js`**: open the [latest release](../../releases/latest) and tap `lnreader.js` under *Assets* (or open the file in this repo and use the download button).
2. In the LNReader app open **Settings** (the reader settings) and look for **Custom code** / **Custom JS**. If you do not see it, it is under **Advanced**.
3. Choose the file `lnreader.js` (or paste its contents if your version of the app only has a text box).
4. Open any chapter: a gear button appears on the right edge of the screen. Tap it for the settings panel, and long-press a word to translate it.

The exact menu names can differ a little between app versions, but it is always the reader's custom JS option.

## Choose the language

<p align="center">
  <img src="screenshot-language.jpg" alt="Language tab: choose the translation language" width="360">
</p>

Gear → **Language**: set *Translate to* and *Novel language* (leave it on Auto-detect unless it guesses wrong). The choice is saved on the device automatically.

## Keep your settings in the code (recommended)

The very first thing in `lnreader.js` is the **MY SETTINGS** box (`var PRESET` and `var USER_PRESET`).

1. In the app: gear → Language (or Dictionary) → **Copy settings as code**.
2. In the file: replace the two lines inside the MY SETTINGS box with what you copied.
3. Do not change anything else.

This keeps your language, colors, font and word edits even if the app clears its data.

## Notes

- Translation is online only. It uses free, unofficial web endpoints (Google, with MyMemory as a backup), so it can slow down, be rate-limited or stop working at any time, and quality differs per language. Translations you have already seen are cached on the device.
- This is an experimental, community project. It is not affiliated with LNReader.
- The embedded font is SoftHand Regular, licensed under the SIL OFL 1.1 (see `OFL.txt`). The font files are also in this repo.
- The repo license is GPL-2.0 (see `LICENSE`); the old offline dictionary data lives only in `legacy/offline-ar`.

---

## Report a problem

Open an [issue](../../issues) and include: your language pair (translate to / novel language), what you did, what you expected, and what happened (a screenshot helps). Please do not paste your whole code; the version is written on the first line of `lnreader.js`.

---

## بالعربي (مختصر)

**التثبيت:** نزّل ملف `lnreader.js` من آخر release (قسم Assets)، وفي تطبيق LNReader افتح **الإعدادات** ثم **Custom code** (ولو مش موجودة هتلاقيها في **Advanced**) واختار الملف. مش محتاج تنسخ الكود وتلزقه.

بعدها افتح أي فصل: هيظهر زرار ⚙ على الحافة، ومنه تبويب **Language** تختار لغة الترجمة. لو عايز إعداداتك تفضل محفوظة حتى لو التطبيق مسح بياناته: اضغط **Copy settings as code** وبدّل بيه السطرين اللي في أول الملف جوه صندوق MY SETTINGS.

النسخة القديمة (القاموس الأوفلاين العربي) موجودة في `legacy/offline-ar`.
