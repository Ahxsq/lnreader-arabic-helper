# LNReader Helper — v17

Custom JavaScript for the LNReader app: a cleaner reading screen, a glass bottom bar, tap-to-translate and offline word levels.


## What’s new in v17

- **Offline word level (A1–C2):** translating a single word now shows its level. The level data is stored in the script, so it needs no internet. Translation itself is online.
- **Side settings button hidden:** open the settings by tapping the glass bar at the bottom.
- **Customizable bottom bar in full-screen mode:** change when it shows and how it looks.
- **New gestures:** **double-tap** a word to translate it instantly. **Long-press** to show the app’s original reader menus.

## Translation

![Translation panel](screenshots/translation.jpg)

1. The double-tapped word, highlighted in the text.
2. Offline word level badge.
3. Online status dot.
4. **Translate**, **Color** and **Edit** actions.
5. Meanings grouped by part of speech (French in this example).
6. Best meaning of the word in this sentence.
7. Translate again, translate the whole paragraph, or listen to the word or paragraph.

The **Translate bar** settings tab controls auto-hide and its delay, theme, font, size, opacity and the online dot.

## Bottom glass bar

![Bottom bar](screenshots/bottom-bar.jpg)

1. A small glass capsule showing battery, clock and chapter progress. Tap it to open the settings.

- Fits its content instead of stretching across the screen.
- Follows the light or dark theme when the frame color is **Auto**.
- **Smart hide** (on by default): shows when you scroll up, and hides while you read.
- The reading-time counter is off by default.

## Bar settings

![Bar settings](screenshots/settings.jpg)

1. **Frame color:** Auto, Black, Gray or White.
2. **Glass blur** and **side padding**.
3. **Smart hide** on or off.
4. **Open settings by tapping the bar**, which hides the ⚙ button.
5. Move the bar to the top, hide single items, or hide the whole bar.

Opening the settings first shows a short menu (font size, background strength, glass blur). **المزيد** (“More”) opens all the tabs.

## Also changed

- **Listen** reads the word or paragraph with Google’s online voice. It needs internet; the offline voice was removed.
- Online translation into any language in the built-in list (**Language** tab). The default is Arabic.
- Word coloring is off by default. It can be turned on in **Colors**, with a lock for each category.
- Optional colored underline for words above your level (off by default).
- Smaller minimum font size and item spacing for the bar.
- **Softhand** reading font.
- Removed the **Chapter** tab and the built-in term dictionary.

## Installation

1. In LNReader, open the reader’s **Custom JavaScript** setting.
2. Paste `lnreader-v17-1-levels.js` first.
3. Paste `lnreader-v17-2-Main.js` after it.
4. Reopen the chapter.

## Support

If you find this script useful, consider giving the repo a **Star**! Bug reports and feature requests are welcome in the **Issues** tab.
