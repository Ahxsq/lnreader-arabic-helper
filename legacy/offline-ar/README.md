# 📖 LNReader Arabic Reading & Translation Helper

A custom-JavaScript add-on for the **[LNReader](https://github.com/LNReader/lnreader)** Android app that turns the reader into a language-learning and translation tool. Long-press any word or select any sentence to get an **Arabic translation**, with automatic **color highlighting** of names, skills and emotions, **junk-text cleanup**, and **reading-comfort** options.

![status](https://img.shields.io/badge/status-active-brightgreen) ![platform](https://img.shields.io/badge/platform-LNReader%20(Android)-blue) ![language](https://img.shields.io/badge/language-JavaScript-yellow) ![license](https://img.shields.io/badge/license-GPL--2.0%2B-lightgrey)

<p align="center">
  <img src="../../screenshot.jpg" alt="LNReader Arabic Helper in action: colored names and emotions, word translation, and context-aware meaning" width="360">
</p>

<p align="center"><em>Long-press a word to see its Arabic translation, all meanings, and the one that best fits the sentence (marked with ✓). Names, emotions and titles are color-highlighted automatically.</em></p>

---

## ✨ Features

### 🌐 Translation
- **Long-press a word** or **select a sentence / whole paragraph** to translate it to Arabic.
- **Resilient online translation**: Google Translate through several endpoints, automatic retries, longer timeouts, and a MyMemory backup for short text. The first good answer wins.
- **Long text is split** into sentence chunks so requests never fail on URL length.
- **Offline English→Arabic dictionary** for single words when there is no internet.
- **Context-aware meaning**: the surrounding sentence is translated too, and the dictionary sense that fits it is highlighted.
- **Translation memory**: results are cached, so repeated lookups are instant.
- **Optional background pre-translation** so a chapter stays readable offline.
- **Fixed story terms**: force consistent Arabic for character, skill and place names before translation.

### 🎨 Smart Coloring
- Auto-detects **characters, skills, locations, organizations, arcs and events**, with or without a word list.
- Highlights **emotions**, **sexual content**, **thoughts**, **scene breaks** and **system messages** in their own colors.
- Remembers detected names for the rest of the novel.
- Fully customizable category colors, plus a **block list** for words you never want colored.

### 🧹 Text Cleanup
- Removes junk lines such as translator credits, "support us on Patreon/Ko-fi", "this chapter was taken from…" and source watermarks.
- Custom **delete**, **replace** and **keep** rules.

### 🛠 Selection Bar
Appears when you select text:
- **Translate** and **Whole paragraph**
- **Color** (assign a category or color to a word)
- **Edit** (manual correction)
- **Delete text**
- **Listen**: read English aloud using the device voice or the app's own text-to-speech

### 🌙 Reading Comfort
- Bold text, built-in **SoftHand** handwriting-style font (English), justified text, AMOLED black
- Line height, paragraph spacing, warm tint, dimming
- Custom **footer** with battery, progress %, clock and remaining reading time, with adjustable size, position, color and order
- Movable **⚙ settings icon** that can be semi-hidden at the screen edge

### ⚙ Settings Panel
- Change every option from inside the reader.
- Import the offline dictionary file.
- **Export your settings** as ready-to-paste `PRESET` / `USER_PRESET` lines.

---

## 📦 Files

The script is split into five files because the offline dictionary is too large to paste as one block.

| File | Purpose |
|------|---------|
| `lnreader-part1.js` – `lnreader-part4.js` | Offline English→Arabic dictionary data, split into 4 chunks |
| `lnreader-part5.js` | The main program: translation, coloring, cleanup, UI, settings (includes the SoftHand font) |
| `fonts/SoftHand-Regular.ttf`, `.woff` | The bundled font as standalone files |
| `fonts/OFL.txt` | License text of the font (SIL OFL 1.1) |

> Parts 1–4 **must be loaded before Part 5**. Without them the script still runs, but offline dictionary lookups are unavailable and a warning banner is shown.

---

## 🚀 Installation

1. Open **LNReader**.
2. Go to **Settings → Reader → Custom JS** (the exact menu name may vary by version).
3. Paste the files **in this order**:
   1. `lnreader-part1.js`
   2. `lnreader-part2.js`
   3. `lnreader-part3.js`
   4. `lnreader-part4.js`
   5. `lnreader-part5.js`
4. Save, then open any chapter.
5. A floating **⚙** icon appears. Tap it to open the settings.

The first load may take a moment while the dictionary is prepared. After that it is stored on the device.

---

## 🧩 Usage

| Action | Result |
|--------|--------|
| Long-press a word | Opens the selection bar and translates the word |
| Select a sentence | Translates the selection |
| **¶ Whole paragraph** | Translates the full paragraph |
| **🎨 Color** | Assigns a color or category to a word |
| **✏️ Edit** | Corrects text manually |
| **🗑 Delete text** | Removes unwanted text (tap twice to confirm) |
| Tap **⚙** | Opens settings |

---

## 🔧 Customization

At the top of `lnreader-part5.js` there are two settings lines:

```js
var PRESET = {"hold":300,"ghide":true,"hideTb":false};
var USER_PRESET = {"terms":{},"block":{},"custom":{},"keep":{},"rep":[],"del":[],"palette":[]};
```

**`PRESET`** holds interface options:

| Key | Meaning |
|-----|---------|
| `hold` | Long-press duration in ms |
| `ghide` | Semi-hide the ⚙ icon |
| `hideTb` | Hide the native Copy/Share toolbar |
| `junkEdge` | Edge-based junk-line removal |
| `f12`, `fside`, `fgap` | Footer layout options |

**`USER_PRESET`** holds your story data:

| Key | Meaning |
|-----|---------|
| `terms` | Word → category, e.g. `"Future Sight":"skills"` |
| `block` | Words that must never be colored |
| `custom` | Your own custom categories |
| `keep` | Lines that cleanup must never remove |
| `rep` | Replacement rules |
| `del` | Lines to delete |
| `palette` | Your color palette |

### Saving and sharing your settings
1. Configure everything from the ⚙ panel.
2. Use the export button to copy the generated `PRESET` / `USER_PRESET`.
3. Paste them over the two lines at the top of Part 5.

For fixed Arabic names, edit `TERMS_AR` in Part 5:

```js
var TERMS_AR = { 'Sacred Gear': 'سيكرد جير' };
```

---

## 🛟 Troubleshooting

| Problem | Fix |
|---------|-----|
| Red banner: *Dictionary parts 1-4 missing* | Paste Parts 1–4 **before** Part 5 |
| Translation is slow or fails | Check your connection. The script retries across several endpoints, and falls back to the offline dictionary for single words |
| Nothing happens after pasting | Reopen the chapter. The script waits for the page to finish loading |
| Settings reset every chapter | Storage is blocked on the page. The settings panel shows a warning when this happens |
| A word keeps getting colored | Add it to `block` in `USER_PRESET` |
| Junk text still appears | Add the line to `del`, or open an issue with an example |

---

## 📝 Changelog

**v14 (current)**
- Online translation is now much more reliable: 3 Google endpoints, MyMemory backup, up to 3 retry rounds, longer timeouts.
- Long text is chunked by sentence so requests no longer fail on length.
- Removed dependence on `navigator.onLine`, which is often wrong inside the app's WebView.

---

## 🤝 Contributing

Issues and pull requests are welcome. When reporting a bug, please include:
- your LNReader version and Android version
- the novel source or plugin
- what you did, what you expected, and what happened

---

## 📄 License & Credits

- The offline dictionary is derived from **FreeDict eng-ara**, licensed **GPL-2.0 or later**. Any distribution that includes it must stay under a compatible license, so this project is released under **GPL-2.0-or-later**.
- Translation requests use Google Translate and MyMemory public endpoints. Their availability, rate limits and terms are outside this project's control.
- **SoftHand** (bundled font): derived from *Delius* by Natalia Raices and Igino Marini, licensed under the **SIL Open Font License 1.1**. It was modified (thicker strokes, softer corners, slight slant, wider spacing) and renamed, as the license requires. The font files and the license text are in the `fonts/` folder. The font is OFL; the rest of the code is GPL-2.0-or-later.
- To use your own font instead, paste it (base64 WOFF) into `FONT_B64` in Part 5 and make sure you have the right to use it.
- Built for the **LNReader** project. This is an unofficial add-on and is not affiliated with LNReader.
