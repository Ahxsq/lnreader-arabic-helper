# LNReader Reading & Translation Helper

![screenshot](screenshot.jpg)

A single custom-JS file for the LNReader app: colors character names, custom font, a selection bar with **online translation into any language** (133 languages), word meanings, a footer bar and a settings panel.

> v16 is one file and needs no dictionary parts. The old multi-part version with the offline Arabic dictionary is kept in [`legacy/offline-ar`](legacy/offline-ar) (tag `v14-offline-dictionary`).

## Install

1. Open `lnreader.js` and copy **all** of it.
2. Paste it into the app's custom JS field (replace the old code if there is any).
3. Open a chapter: a gear icon appears. Long-press a word to translate it.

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

ملف واحد بس (`lnreader.js`): انسخه كله والصقه في خانة Custom JS في التطبيق. من ⚙ ثم Language اختار لغة الترجمة. عشان إعداداتك تفضل محفوظة حتى لو التطبيق مسح بياناته: اضغط **Copy settings as code** وبدّل بيه السطرين اللي في أول الملف جوه صندوق MY SETTINGS.

النسخة القديمة (القاموس الأوفلاين العربي) موجودة في `legacy/offline-ar`.
