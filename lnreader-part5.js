/* LNReader v14 - part 5/5 */
(function lnrMain() {
  /* if the code runs before the page is ready (no body / head / chapter yet) wait and retry instead of failing until the next refresh */
  if (!window.__lnrApp && !(document.body && document.head && (document.getElementById('LNReader-chapter') || document.readyState === 'complete'))) {
    if (!lnrMain.ctx) {
      lnrMain.ctx = {};
      ['chapterName', 'novelName', 'chapterId', 'novelId', 'chapterNumber', 'pluginId'].forEach(function (n) {
        try { var v = eval('typeof ' + n + ' !== "undefined" ? ' + n + ' : undefined'); if (v != null && typeof v !== 'object') lnrMain.ctx[n] = v; } catch (e) {}
      });
    }
    lnrMain.n = (lnrMain.n || 0) + 1;
    if (lnrMain.n < 80) setTimeout(lnrMain, 250);
    return;
  }
  // PASTE YOUR SETTINGS CODE HERE:
  var PRESET = {"junkEdge":false,"hold":300,"ghide":true,"f12":1,"fside":90,"fgap":4,"hideTb":false};
  var USER_PRESET = {"terms":{"Future Sight":"skills","obscene":"sexual","possessive":"emotion","painful":"emotion"},"block":{"groaned":1,"get":1,"don":1,"panting":1},"custom":{},"keep":{},"rep":[],"del":["Replace \"a\" with \"a\" and search in your browser."],"palette":["#FF6B6B","#FFD93D","#6BCB77","#4D96FF","#C77DFF","#FF9F43","#2EC4B6","#F78FB3"]};
  var FONT_B64 = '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'; /* SoftHand (derived from Delius, SIL OFL 1.1) - see the fonts/ folder of the repo. You can replace it with your own base64 WOFF font. */
  var APP_KEY = '__lnrApp';

  /* --- Chapter variables the app passes to the code (if present) --- */
  var CTX = {};
  ['chapterName', 'novelName', 'chapterId', 'novelId', 'chapterNumber', 'pluginId'].forEach(function (n) {
    try {
      var v = eval('typeof ' + n + ' !== "undefined" ? ' + n + ' : undefined');
      if (v != null && typeof v !== 'object') CTX[n] = v;
    } catch (e) {}
  });
  try { var pc = lnrMain.ctx; if (pc) for (var q in pc) if (!(q in CTX)) CTX[q] = pc[q]; } catch (e) {}
  /* The app re-runs the code for every chapter added in infinite mode:
     if the code already ran, we only re-scan without repeating anything */
  if (window[APP_KEY]) { window.__LNR_OFF = null; try { window[APP_KEY].onExec(CTX); } catch (e) {} return; }
  /* registered immediately: even if something fails later, a re-run only re-scans (no duplicate listeners) */
  window[APP_KEY] = {
    onExec: function (ctx) { try { if (typeof ctxQueue !== 'undefined' && ctxQueue) ctxQueue.push(ctx || {}); rescan(); } catch (e) {} },
    rescan: function () { try { rescan(); } catch (e) {} }
  };

  var DEBUG = true;   // false to hide the status bar
  var bn = 0;
  function banner(msg, bg) {
    try {
      var d = document.createElement('div');
      d.className = 'lnr-ui';
      d.style.cssText = 'position:fixed;left:0;right:0;top:' + (bn * 24) + 'px;z-index:99999;background:' + bg + ';color:#fff;font:12px sans-serif;padding:4px;direction:ltr;text-align:center;';
      d.textContent = msg; bn++;
      (document.body || document.documentElement).appendChild(d);
      setTimeout(function () { try { d.remove(); } catch (e) {} bn = Math.max(0, bn - 1); }, 4000);
    } catch (e) {}
  }
  try {

  /* ================= Settings ================= */
  var COLORS = { characters: '#4DA3FF', locations: '#3DDC84', skills: '#C77DFF', orgs: '#FF9F43', emotion: '#D9A0B3', sexual: '#E06C75', arc: '#F5C75B' };
  var CATS = [['characters', 'Character'], ['locations', 'Location'], ['skills', 'Skill'], ['orgs', 'Organization'], ['emotion', 'Emotion'], ['sexual', '+18'], ['arc', 'Arc']];

  // Your manual dictionary: highest priority, works with any language (English / Chinese / Japanese / Korean)
  var GLOSSARY = {
    characters: ['Sona', 'Diodora', 'Eiji', 'Michael', 'Baraqiel'],
    locations: ['Underworld'],
    skills: [],
    orgs: ['Peace Treaty'],
    arc: []   // auto-detected by patterns (no fixed names)
  };
  // Fixed Arabic for story terms (edit freely): the English term is replaced before translation
  var TERMS_AR = {
    'Sacred Gear': 'سيكرد جير'
  };
  function applyTerms(t) {
    Object.keys(TERMS_AR).sort(function (a, b) { return b.length - a.length; }).forEach(function (k) {
      t = t.replace(new RegExp(esc(k), 'g'), TERMS_AR[k]);
    });
    return t;
  }
  var BLOCK = [];             // words you never want colored
  var AUTO = true;            // automatic name detection
  var LEARN = true;           // remembers detected names for the remaining chapters
  var TARGET_LANG = 'ar', SOURCE_LANG = 'auto', MAX_SELECT = 1500;

  // Initial values. Once you change something from the ⚙ panel, your choice is what gets saved
  var DEFAULTS = {
    colors: true, emo: true, sex: true, translate: true, auto: true,
    thoughts: true, scene: true, sys: true, junk: true, junkEdge: true, meta: true, rate: true,
    bold: true, font: true, justify: false, amoled: false,
    lh: 0, ps: 0, warm: 0, dim: 0,
    pre: false, wordOnline: true,
    hold: 350,          // long-press duration on a word to translate (ms)
    barPos: 0,          // selection bar position: 0 auto, 1 top, 2 bottom
    cols: {},           // category colors you customized
    gy: 42, gside: 'r', ghide: false,   // ⚙ icon position (percent of height / side / semi-hidden)
    f12: 0, fcustom: true, fsz: 12, fbg: 50, fop: 100, ftx: 100, fbot: 4, fside: 56, fpad: 2, frad: 30,
    fcol: 0, ftop: false, fjust: 1, frt: true, fgap: 6, fv: 2, fcp: true,
    forder: ['bat', 'pct', 'time', 'rt'],
    fhide: false, fhbat: false, fhpct: false, fhtime: false,
    swallow: true,      // tapping to close the selection bar must not open app menus
    hidePop: true,      // hide the app Remove/Replace bar (if part of the page)
    hideSide: false,    // try to hide the sidebar (if part of the page)
    ttsApp: true,       // speak through the app's own text-to-speech (works offline)
    lockBars: true,     // block the app top/bottom/side bars from opening during translation
    hideTb: true        // hide the native Copy/Share/Select-all floating toolbar (the word stays highlighted)
  };
  var RESET_PREFS = false;
  // PRESET / USER_PRESET (your saved settings) are now at the very top of this file

  // Unify translations: ['what appears in the text', 'what you want instead']
  var REPLACE = [
    // ['Little Black', 'Xiao Hei'],
  ];
  // short paragraphs hidden anywhere (site ads)
  var JUNK = [
    /\b[\w-]*(novel|wuxia|readnovel|mtl)[\w-]*\.(com|net|org|io|me|cc|co)\b/i,
    /if you find any errors/i,
    /(patreon|ko-fi)\.com/i,
    /support (us|the translator) (on|at|via) (patreon|ko-?fi|paypal)/i
  ];
  // lines hidden only if at the start of the chapter (first 2 lines) or the end (last 5 lines) — so we do not touch the story
  var JUNK_EDGE = [
    /^\s*(please\s+)?follow (me|us) (on|at|via)\b/i,
    /follow (me|us) (on|at|via) (twitter|facebook|instagram|patreon|discord|ko-?fi|tumblr|my (site|page|blog|channel|patreon)|our (site|page|channel))/i,
    /(this|the) chapter (was|is) (taken|translated|ripped|copied|posted|brought|provided|sourced) (from|by|on)/i,
    /(taken|copied|stolen|sourced) from (the )?(website|site|\w+\.(com|net|org))/i,
    /(there )?(was|is|were) (an? )?(ad|ads|advertisement|advertisements) (here|below|above)/i,
    /\b(ad|ads|advertisement)s?\s*(here|space|placeholder)\b/i,
    /(join|visit) (our|my|the) (discord|telegram|website|site|patreon)/i,
    /^\s*(translated|translator|edited|editor|proofread(ed)?|tl|ed|pr)\s*(by)?\s*[:：-]/i,
    /^\s*(translated|edited|proofread(ed)?) by\b/i,
    /^\s*[<>«»]*\s*(next|previous|prev)\s+chapter\s*[<>«»]*\s*$/i,
    /^\s*(table of contents|toc)\s*$/i,
    /^\s*https?:\/\/\S+\s*$/i,
    /please (read|support|visit).{0,40}(official|original)/i
  ];

  /* ---- Emotion and sensitive-word dictionaries (just words for coloring and classification) ---- */
  var EMO = ['speechless(?:ly|ness)?', 'stunned', 'shock(?:ed|ing)?', 'embarrass(?:ed|ing|ment)?', 'ashamed', 'shame(?:ful)?',
    'angry', 'angrily', 'anger', 'furious(?:ly)?', 'rage', 'irritat(?:ed|ing|ion)', 'annoy(?:ed|ing|ance)', 'frustrat(?:ed|ing|ion)',
    'happy', 'happiness', 'happily', 'joy(?:ful|ous)?', 'delight(?:ed|ful)?', 'excit(?:ed|ement|ing)', 'thrill(?:ed|ing)?',
    'sad(?:ly|ness)?', 'sorrow(?:ful)?', 'grie(?:f|ve|ved)', 'cry', 'cried', 'crying', 'tears?', 'sob(?:s|bed|bing)?', 'weep(?:ing)?', 'wept',
    'tremb(?:le|led|ling)', 'nervous(?:ly|ness)?', 'anxious(?:ly)?', 'anxiety', 'afraid', 'scared', 'fear(?:ful|ed)?', 'terrif(?:ied|ying)', 'horrif(?:ied|ying)',
    'relie(?:f|ved)', 'surpris(?:ed|ing)', 'startl(?:ed|ing)', 'shy(?:ly)?', 'bashful', 'bliss(?:ful)?', 'jealous(?:y)?', 'envy', 'envious',
    'disgust(?:ed|ing)?', 'hate[sd]?', 'hatred', 'hating', 'love[sd]?', 'loving', 'affection(?:ate)?', 'adore[sd]?', 'tender(?:ly|ness)?', 'yearn(?:ed|ing)?',
    'nostalgi[ac]', 'heartbr(?:eak|oken)', 'heartache', 'flustered', 'blush(?:ed|es|ing)?', 'awkward(?:ly|ness)?', 'confus(?:ed|ing|ion)',
    'bewilder(?:ed|ing|ment)', 'puzzl(?:ed|ing)', 'dumbfound(?:ed)?', 'flabbergasted', 'astonish(?:ed|ing|ment)', 'amaz(?:ed|ing|ement)', 'disbelief',
    'helpless(?:ly|ness)?', 'hopeless(?:ly|ness)?', 'despair', 'desperat(?:e|ely|ion)', 'lonel(?:y|iness)', 'regret(?:s|ted|ful)?', 'guilt(?:y)?', 'remorse',
    'worr(?:y|ied|ying)', 'concerned', 'uneasy', 'uneasiness', 'tense(?:ly)?', 'tension', 'proud(?:ly)?', 'pride', 'pleas(?:ed|ure)', 'satisf(?:ied|action)',
    'grateful', 'gratitude', 'smil(?:e|es|ed|ing)', 'grin(?:s|ned|ning)?', 'laugh(?:s|ed|ing|ter)?', 'giggl(?:e|es|ed|ing)', 'chuckl(?:e|es|ed|ing)',
    'frown(?:s|ed|ing)?', 'glare[sd]?', 'glaring', 'scowl(?:s|ed|ing)?', 'sigh(?:s|ed|ing)?', 'gasp(?:s|ed|ing)?', 'wry(?:ly)?', 'bitter(?:ly)?',
    'resent(?:ful|ment)?', 'enrage[d]?', 'infuriat(?:ed|ing)', 'panic(?:ked|king)?', 'dread', 'anguish', 'melanchol(?:y|ic)', 'ecstatic', 'elated',
    'cheerful(?:ly)?', 'gloomy', 'depress(?:ed|ion)', 'sympath(?:y|etic)', 'comfort(?:ed|ing)?', 'calm(?:ly|ness)?', 'moved', 'touched'];
  var SEX3 = ['pussy', 'dick', 'cock', 'penis', 'vagina', 'clit(?:oris)?', 'orgasm(?:s|ed|ing)?', 'cum(?:ming|s)?', 'erection', 'semen',
    'masturbat(?:e|es|ed|ing|ion)', 'blowjobs?', 'handjobs?', 'cunnilingus', 'fellatio', 'creampie', 'nipples?', 'boobs?', 'tits?'];
  var SEX2 = ['ass', 'buttocks?', 'butt', 'breasts?', 'groin', 'crotch', 'horny', 'arous(?:ed|al|ing)', 'lewd', 'erotic(?:a|ally)?', 'intercourse',
    'foreplay', 'sex(?:ual(?:ly)?|y)?', 'panties', 'lingerie', 'moan(?:s|ed|ing)?', 'climax(?:ed|es|ing)?'];
  var SEX1 = ['lust(?:ful|ed)?', 'naked', 'nude', 'thrust(?:s|ed|ing)?', 'pant(?:s|ed|ing)?', 'groan(?:s|ed|ing)?'];
  function mkRe(list) { return new RegExp('(?<![A-Za-z])(?:' + list.join('|') + ')(?![A-Za-z])', 'gi'); }
  var emoRe = mkRe(EMO), sexRe = mkRe(SEX3.concat(SEX2, SEX1));
  var sex3Re = mkRe(SEX3), sex2Re = mkRe(SEX2), sex1Re = mkRe(SEX1);

  function set(s) { var o = {}; s.split(' ').forEach(function (w) { if (w) o[w.toLowerCase()] = 1; }); return o; }
  var STOP = set('the this that these those there their they them what when where why who which how he she it his her its we you your our my i and but for with from into upon after before while just now then here yes no not all one two three first chapter actually although out even still only also yet because since until if unless as like than so such very too more most however meanwhile suddenly finally perhaps maybe well oh ah hey please thanks thank sorry today tomorrow yesterday once soon later every everyone everything someone something nothing nobody another other some any many much each both either neither can could will would shall should may might must do does did is are was were be been am have has had let come go see look listen wait stop hmm huh damn indeed instead otherwise therefore thus though whatever anyway besides behind above below under over through during without within between among around against across along near off on in at by to of up down monday tuesday wednesday thursday friday saturday sunday january february march april june july august september october november december english chinese japanese korean american european asian god gods heaven hell earth obviously honestly really certainly surely probably apparently clearly exactly simply naturally unfortunately luckily fortunately somehow right okay ok sure fine great good bad nice wow ugh sigh tsk haha hehe kya');
  var TITLES = set('lord lady master elder senior junior young old brother sister father mother king queen prince princess emperor empress sir miss mister mr mrs madam doctor dr captain general teacher professor saint patriarch ancestor uncle aunt grandpa grandma boss');
  var LOC = set('underworld realm domain city mountain mountains empire kingdom palace continent valley forest gakuen school academy island river lake sea ocean village town capital land world castle tower');
  var SKL = set('sword palm fist technique art arts method pill formation array scripture manual saber spear gear magic skill spell style blade slash strike');
  var ARC = set('arc arcs saga incident incidents war wars battle siege tournament competition contest conference gathering assembly summit convention festival invasion rebellion uprising revolt rampage massacre purge crisis calamity catastrophe disaster tribulation chronicles chronicle trial trials exam examination assessment ceremony expedition auction raid rescue assault banquet');
  var STRONG_ARC = set('arc arcs saga');
  var ORG = set('clan family pavilion hall guild alliance association temple order sect treaty faction union church company army legion society');
  var HON = /-(?:sama|san|kun|chan|senpai|sempai|sensei|dono|nim|ssi|gege|didi|jiejie|meimei|shixiong|shijie|shifu|laoshi)$/i;
  var blocked = set(BLOCK.join(' '));

  /* ================= Storage ================= */
  var KEY = 'lnr_names_v2', UKEY = 'lnr_user_v2', PKEY = 'lnr_prefs_v1', LKEY = 'lnr_log_v1';
  var learned = {}, known = {}, termRe = null;
  var user = { terms: {}, block: {}, custom: {}, rep: [], del: [], keep: {}, palette: ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#C77DFF', '#FF9F43', '#2EC4B6', '#F78FB3'] };
  var prefs = {}, logd = {}, storageOK = false;
  (function () {
    var k;
    for (k in DEFAULTS) prefs[k] = JSON.parse(JSON.stringify(DEFAULTS[k]));
    for (k in PRESET) if (k in DEFAULTS) prefs[k] = PRESET[k];
    (function (u) {
      ['terms', 'block', 'custom', 'keep'].forEach(function (f) { if (u[f]) for (var x in u[f]) user[f][x] = u[f][x]; });
      (u.rep || []).forEach(function (x) { user.rep.push(x); });
      (u.del || []).forEach(function (x) { if (user.del.indexOf(x) < 0) user.del.push(x); });
      (u.palette || []).forEach(function (x) { if (palIndex(palHex(x)) < 0) user.palette.push(x); });
    })(USER_PRESET);
    try {
      if (RESET_PREFS) localStorage.removeItem(PKEY);
      var sp = JSON.parse(localStorage.getItem(PKEY) || 'null');
      if (sp) for (k in sp) if (k in DEFAULTS) prefs[k] = sp[k];
      if (sp && !('fv' in sp)) { prefs.fjust = 1; prefs.fgap = 6; prefs.fv = 2; }   // one-time: tighter bar spacing
      learned = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
      var uu = JSON.parse(localStorage.getItem(UKEY) || localStorage.getItem('lnr_user_v1') || 'null');
      if (uu) for (k in uu) if (k in user) user[k] = uu[k];
      logd = JSON.parse(localStorage.getItem(LKEY) || '{}') || {};
      localStorage.setItem('lnr_probe', '1');
      storageOK = localStorage.getItem('lnr_probe') === '1';
    } catch (e) {}
  })();
  /* ---- Font: injected on its own (does not depend on the rest of the code) and re-checked, so a crash or an app re-render cannot lose it ---- */
  var fontOk = false, fontTry = 0, fontFaceCss = FONT_B64 ? "@font-face{font-family:'SoftHandEmb';font-style:normal;font-weight:400;src:url(data:font/woff;base64," + FONT_B64 + ") format('woff');}" : '';
  function ensureFont() {
    try {
      if (!FONT_B64) return;
      var st = document.getElementById('lnr-font-style');
      if (!st) { st = document.createElement('style'); st.id = 'lnr-font-style'; }
      var flag = prefs.font ? 1 : 0;
      if (st.__lnrFlag !== flag) {
        st.textContent = fontFaceCss + (flag ? '#LNReader-chapter,#LNReader-chapter *{font-family:\"SoftHandEmb\",sans-serif !important}' : '');
        st.__lnrFlag = flag;
      }
      var host = document.head || document.documentElement;
      if (st.parentNode !== host) host.appendChild(st);
      if (flag && !fontOk && fontTry < 40 && document.fonts && document.fonts.load) {
        fontTry++;
        document.fonts.load('16px SoftHandEmb').then(function (f) {
          if (f && f.length) fontOk = true; else setTimeout(ensureFont, 700);
        }).catch(function () { setTimeout(ensureFont, 700); });
      }
    } catch (e) {}
  }
  ensureFont();
  setInterval(ensureFont, 2000);
  var loadedCount = Object.keys(learned).length + Object.keys(user.terms).length;
  function savePrefs() { try { localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) {} }
  function saveAll() {
    try { localStorage.setItem(UKEY, JSON.stringify(user)); localStorage.setItem(KEY, JSON.stringify(learned)); } catch (e) {}
  }
  /* ---- Saved versions of your settings: save now, go back one step, restore from the history list ---- */
  var SNKEY = 'lnr_snaps_v1', snaps = [], snapPos = null;
  var SNLAB = { manual: 'Saved', auto: 'Auto', 'before undo': 'Before undo', 'before restore': 'Before restore', 'before import': 'Before import' };
  try { snaps = JSON.parse(localStorage.getItem(SNKEY) || '[]') || []; if (!Array.isArray(snaps)) snaps = []; } catch (e) { snaps = []; }
  function snapState() {
    return JSON.stringify({ p: prefs, u: { terms: user.terms, block: user.block, custom: user.custom, keep: user.keep, rep: user.rep, del: user.del, palette: user.palette } });
  }
  function snapWrite() { try { localStorage.setItem(SNKEY, JSON.stringify(snaps)); return true; } catch (e) { return false; } }
  function snapFind(s) { for (var i = snaps.length - 1; i >= 0; i--) if (snaps[i].s === s) return i; return -1; }
  function snapAdd(label) {
    var s = snapState(), i = snapFind(s);
    if (i >= 0) return i;
    snaps.push({ t: Date.now(), l: label, s: s });
    if (snaps.length > 15) { snaps.shift(); if (snapPos !== null) snapPos = Math.max(0, snapPos - 1); }
    snapWrite();
    return snaps.length - 1;
  }
  function snapTime(t) {
    var d = new Date(t); function z(n) { return n < 10 ? '0' + n : '' + n; }
    return z(d.getHours()) + ':' + z(d.getMinutes()) + '  ' + z(d.getDate()) + '/' + z(d.getMonth() + 1);
  }
  function snapApply(i) {
    var d; try { d = JSON.parse(snaps[i].s); } catch (e) { return false; }
    var k, f;
    for (k in d.p) if (k in DEFAULTS) prefs[k] = d.p[k];
    ['terms', 'block', 'custom', 'keep'].forEach(function (g) {
      for (f in user[g]) delete user[g][f];
      for (f in (d.u[g] || {})) user[g][f] = d.u[g][f];
    });
    ['rep', 'del', 'palette'].forEach(function (g) {
      user[g].length = 0;
      (d.u[g] || []).forEach(function (x) { user[g].push(x); });
    });
    snapPos = i;
    savePrefs(); saveAll(); editsVer++; buildRe(); run(true); applyAll();
    return true;
  }
  function snapSave() {
    var i = snapAdd('manual');
    snaps[i].l = 'manual'; snaps[i].t = Date.now(); snapPos = i;
    var ok = snapWrite();
    banner(ok ? 'Saved (' + snaps.length + ' versions kept)' : 'Could not save: storage is not working', ok ? '#067' : '#c00');
  }
  function snapBack() {
    if (!snaps.length) { banner('Nothing saved yet: press "Save settings now" first', '#c60'); return; }
    var ref = (snapPos !== null && snaps[snapPos]) ? snapPos : snaps.length - 1;
    var refS = snaps[ref].s;
    if (refS !== snapState()) { snapAdd('before undo'); ref = snapFind(refS); }   // you have edits after the last saved point: go back to it (the edits stay in the list)
    else if (ref === 0) { banner('No earlier version', '#c60'); return; }
    else ref--;
    if (snapApply(ref)) banner('Went back one step (' + snapTime(snaps[ref].t) + ')', '#067');
  }
  function snapGo(s) {
    snapAdd('before restore');
    var i = snapFind(s);
    if (i >= 0 && snapApply(i)) banner('Restored (' + snapTime(snaps[i].t) + ')', '#067');
  }
  var logDirty = false;
  function saveLog() {
    if (!logDirty) return;
    logDirty = false;
    try {
      var ks = Object.keys(logd);
      if (ks.length > 400) {
        ks.sort(function (a, b) { return (logd[b].d || 0) - (logd[a].d || 0); });
        ks.slice(400).forEach(function (k) { delete logd[k]; });
      }
      localStorage.setItem(LKEY, JSON.stringify(logd));
    } catch (e) {}
  }
  function isBlocked(t) { var l = t.toLowerCase(); return blocked[l] || user.block[l]; }
  function colorOf(cat) { return (prefs.cols && prefs.cols[cat]) || COLORS[cat]; }
  /* Saved colors: a plain '#hex' string, or { c: '#hex', n: 'name' }. Stored globally, so they appear in every novel */
  function palHex(x) { return typeof x === 'string' ? x : ((x && x.c) || '#888888'); }
  function palName(x) { return typeof x === 'string' ? '' : ((x && x.n) || ''); }
  function palIndex(hex) {
    for (var i = 0; i < user.palette.length; i++) if (palHex(user.palette[i]).toLowerCase() === String(hex).toLowerCase()) return i;
    return -1;
  }
  function palAdd(hex, name) {
    name = (name || '').replace(/\s+/g, ' ').trim().slice(0, 24);
    var i = palIndex(hex);
    if (i >= 0) { if (name) user.palette[i] = { c: palHex(user.palette[i]), n: name }; }
    else {
      user.palette.push(name ? { c: hex, n: name } : hex);
      if (user.palette.length > 40) {
        var j = 0;
        while (j < user.palette.length - 1 && palName(user.palette[j])) j++;
        if (j >= user.palette.length - 1) j = 0;
        user.palette.splice(j, 1);
      }
    }
    saveAll();
  }
  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text != null) e.textContent = text;
    return e;
  }
  function ui(e) { e.className = (e.className ? e.className + ' ' : '') + 'lnr-ui'; return e; }

  var manual = {};
  Object.keys(GLOSSARY).forEach(function (cat) { GLOSSARY[cat].forEach(function (t) { manual[t] = cat; }); });
  function mergeKnown() {
    known = {};
    Object.keys(learned).forEach(function (t) { known[t] = learned[t]; });
    Object.keys(manual).forEach(function (t) { known[t] = manual[t]; });
    Object.keys(user.terms).forEach(function (t) { known[t] = user.terms[t]; });
  }
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function buildRe() {
    mergeKnown();
    var terms = Object.keys(known).filter(function (t) { return t && !isBlocked(t); });
    if (!terms.length) { termRe = null; return; }
    terms.sort(function (a, b) { return b.length - a.length; });
    termRe = new RegExp(terms.map(function (t) {
      return (/^[A-Za-z]/.test(t) ? '(?<![A-Za-z])' : '') + esc(t) + (/[A-Za-z]$/.test(t) ? '(?![A-Za-z])' : '');
    }).join('|'), 'gu');
  }
  buildRe();

  var UNI = true;
  try { new RegExp('\\p{Lu}', 'u'); } catch (e) { UNI = false; }
  var UP = UNI ? '\\p{Lu}' : 'A-Z\u00C0-\u00D6\u00D8-\u00DE';
  var LO = UNI ? '\\p{Ll}\\p{M}' : 'a-z\u00DF-\u00F6\u00F8-\u00FF';
  var AL = UNI ? '\\p{L}' : 'A-Za-z\u00C0-\u00FF';
  var W = '[' + UP + '][' + LO + ']+(?:[' + UP + '][' + LO + ']+)*(?:-[' + AL + ']+)*';
  var CAND = new RegExp('(?<![' + AL + '])' + W + '(?:[ \\u00A0]+' + W + ')*', UNI ? 'gu' : 'g');
  var cleanRe = new RegExp('^[^' + AL + '0-9]+|[^' + AL + '0-9]+$', UNI ? 'gu' : 'g');
  /* ---- Arc / event / work-title patterns: work for translations of Chinese, Japanese and Korean novels without a word list ---- */
  var NB = '[ \\u00A0]+';
  var EVT_HEAD = 'Battle|Battles|War|Wars|Siege|Fall|Rise|Massacre|Tournament|Incident|Conference|Invasion|Trial|Trials|Rebellion|Uprising|Rescue|Defense|Destruction|Legend|Tale|Tales|Chronicle|Chronicles|Return|Rebirth|Awakening|Assault|Raid|Escape|Hunt|Meeting|Summit|Exam|Examination|Competition|Contest|Festival|Auction|Ceremony|Expedition|Purge|Calamity|Showdown|Duel|Conquest|Crusade|Clash|Reckoning|Selection|Gathering|Operation|Mission|Quest|Tribulation|Banquet|Wedding|Reunion|Secret Realm|Rating Game|Rating Games';
  var ARC_EVT = new RegExp('(?<![' + AL + '])(?:' + EVT_HEAD + ')' + NB + '(?:of|at|for)' + NB + '(?:the' + NB + ')?' + W + '(?:' + NB + W + ')*', UNI ? 'gu' : 'g');
  var WK = '(?:manga|manhwa|manhua|anime|light novel|web novel|webnovel|novel|series|webtoon|comic|game|movie|film|drama)';
  var ARC_Q1 = new RegExp(WK + '[ ]+(?:called|titled|named|entitled)[ ]+["\\u201C]([^"\\u201C\\u201D\\n]{2,50})["\\u201D]', 'gi');
  var ARC_Q2 = new RegExp('["\\u201C]([^"\\u201C\\u201D\\n]{2,50})["\\u201D][ ]+(?:manga|manhwa|manhua|anime|light novel|web novel|webtoon|comic|novel|series)\\b', 'gi');
  var ARC_Q3 = new RegExp(WK + '[ ]+(?:called|titled|named|entitled)[ ]+(' + W + '(?:[ ]+' + W + ')*)', UNI ? 'gu' : 'g');
  var ARC_BR = new RegExp('[\u300A\u300E]([^\u300A\u300B\u300E\u300F\\n\u3002\uFF01\uFF1F!?\uFF0C,\u3001.]{2,16})[\u300B\u300F]', 'g');
  var CJK_P = '\u7684\u4E86\u662F\u5728\u548C\u4E0E\u53CA\u628A\u88AB\u4ED6\u5979\u5B83\u6211\u4F60\u4EEC\u8FD9\u90A3\u6709\u4E3A\u5C31\u4E5F\u90FD';
  var ARC_CJK = new RegExp('(?!\u7B2C)(?:(?![' + CJK_P + '])[\\u4E00-\\u9FFF\\u3400-\\u4DBF]){2,5}(?:之战|之戰|之乱|之亂|之变|之變|之役|之行|之旅|大战|大戰|战役|戰役|战争|戰爭|大会|大會|大比|大赛|大賽|盛会|盛典|大典|比武|论剑|論劍|论道|拍卖会|拍賣會|事件|风波|風波|风云|風雲|会议|會議|试炼|試煉|秘境|争霸赛|爭霸賽|围剿|圍剿|浩劫|劫难|劫難|篇)', 'gu');
  var ARC_JP = new RegExp('(?!\u7B2C)[\\u30A0-\\u30FF\\u4E00-\\u9FFF\u3005]{2,6}(?:編|篇|事変|事件|戦争|大戦|決戦|の戦い|大会|騒動|動乱|の乱|の変|の陣|祭)', 'gu');
  var ARC_KR = new RegExp('(?<![\\uAC00-\\uD7A3])(?!이번|그|이 |저|다음|지난|올해)[\\uAC00-\\uD7A3]{2,6}[ ]?(?:편|대회|전쟁|사건|대전|토너먼트|원정)', 'gu');
  /* "Kyoto arc", "the Hero Faction saga", "Excalibur incident": capitalized name + lowercase arc word */
  var ARC_LC = new RegExp('(?<![' + AL + '])' + W + '(?:' + NB + W + '){0,3}' + NB + '(?:arc|saga|incident|conference|tournament|crisis|rebellion|invasion|siege|uprising|massacre|war|battle)(?![' + AL + '])', UNI ? 'gu' : 'g');
  function edgeTrim(t) { return (t || '').replace(/[\s\u00A0]+/g, ' ').trim().replace(cleanRe, ''); }
  function cleanTerm(t) { return edgeTrim(t).replace(/['’]s$/, ''); }

  function isStart(text, i, nodeStart) {
    var before = text.slice(0, i).replace(/[\s\u00A0"'“”‘’«»「」『』(\[{<*]+$/, '');
    if (!before) return nodeStart;
    return /[.!?…。！？]$/.test(before);
  }

  /* ================= Text analysis ================= */
  function analyze(text, nodeStart) {
    var out = [], masked = text, m;
    function mask(s, e) { masked = masked.slice(0, s) + new Array(e - s + 1).join('_') + masked.slice(e); }
    if (termRe) {
      termRe.lastIndex = 0;
      while ((m = termRe.exec(text))) {
        if (!m[0].length) { termRe.lastIndex++; continue; }
        out.push({ s: m.index, e: m.index + m[0].length, cat: known[m[0]], term: m[0], learn: false });
        mask(m.index, m.index + m[0].length);
      }
    }
    function arcRe(re, grp, learn) {
      re.lastIndex = 0;
      var mm;
      while ((mm = re.exec(masked))) {
        if (!mm[0].length) { re.lastIndex++; continue; }
        var g = grp ? mm[grp] : mm[0];
        if (!g) continue;
        var st = mm.index + (grp ? mm[0].indexOf(g) : 0);
        if (isBlocked(g)) continue;
        out.push({ s: st, e: st + g.length, cat: 'arc', term: g, learn: learn });
        mask(st, st + g.length);
      }
    }
    if (AUTO) {
      arcRe(ARC_EVT, 0, true); arcRe(ARC_Q1, 1, true); arcRe(ARC_Q2, 1, true); arcRe(ARC_Q3, 1, true);
      arcRe(ARC_LC, 0, true); arcRe(ARC_BR, 1, true); arcRe(ARC_CJK, 0, true); arcRe(ARC_JP, 0, true); arcRe(ARC_KR, 0, true);
    }
    if (AUTO) {
      CAND.lastIndex = 0;
      while ((m = CAND.exec(masked))) {
        var toks = m[0].split(/([ \u00A0]+)/);
        var a = 0, b = toks.length - 1, i;
        while (a <= b && (a % 2 === 1 || STOP[toks[a].toLowerCase()])) a++;
        while (b >= a && (b % 2 === 1 || STOP[toks[b].toLowerCase()])) b--;
        if (a > b) continue;
        var off = 0; for (i = 0; i < a; i++) off += toks[i].length;
        var words = []; for (i = a; i <= b; i += 2) words.push(toks[i]);
        var lw = words.map(function (w) { return w.toLowerCase(); });
        if (lw.every(function (w) { return TITLES[w]; })) continue;
        var last = lw[lw.length - 1];
        var cat = ARC[last] ? 'arc' : SKL[last] ? 'skills' : LOC[last] ? 'locations' : ORG[last] ? 'orgs' : 'characters';
        var hon = words.some(function (w) { return HON.test(w); });
        var titled = TITLES[lw[0]] && words.length > 1;
        var st = m.index + off;
        var atStart = isStart(text, st, nodeStart);
        var certain = hon || titled || !atStart || (cat !== 'characters' && words.length > 1);
        if (!certain) continue;
        if (cat === 'arc' && words.length === 1 && !STRONG_ARC[last]) continue;
        var term = toks.slice(a, b + 1).join('');
        if (isBlocked(term)) continue;
        out.push({ s: st, e: st + term.length, cat: cat, term: term, learn: (hon || titled || !atStart) });
        mask(st, st + term.length);
      }
    }
    function lex(re, cat) {
      re.lastIndex = 0;
      while ((m = re.exec(masked))) {
        if (!m[0].length) { re.lastIndex++; continue; }
        if (isBlocked(m[0])) continue;
        out.push({ s: m.index, e: m.index + m[0].length, cat: cat, term: m[0], learn: false });
        mask(m.index, m.index + m[0].length);
      }
    }
    if (prefs.sex) lex(sexRe, 'sexual');
    if (prefs.emo) lex(emoRe, 'emotion');
    out.sort(function (x, y) { return x.s - y.s; });
    // merge "<Name> Arc" into one arc entry (e.g. a known name followed by the word Arc)
    for (var q = out.length - 1; q > 0; q--) {
      var cur = out[q], prv = out[q - 1];
      if (cur.cat === 'arc' && ARC[cur.term.toLowerCase()] && prv.cat !== 'emotion' && prv.cat !== 'sexual' && prv.cat !== 'arc' && prv.e + 1 === cur.s && text.charAt(prv.e) === ' ') {
        prv.e = cur.e; prv.cat = 'arc'; prv.term = text.slice(prv.s, cur.e); prv.learn = false;
        out.splice(q, 1);
      }
    }
    return out;
  }

  /* ================= DOM utilities ================= */
  var UI_SEL = '#reader-ui,#ToolWrapper,#TTS-Controller,.next-button,.transition-chapter,.lnr-ui,script,style,noscript,textarea,input,select,button,#reader-footer-wrapper';
  var SKIP_SEL = UI_SEL + ',.nh,.lnr-junk,.lnr-scene,.lnr-empty';
  var seen = new WeakSet();
  function inContent(n) {
    var e = n && n.nodeType === 3 ? n.parentNode : n;
    if (!e || !e.closest) return false;
    return !e.closest(UI_SEL) && document.body.contains(e);
  }
  function textNodes() {
    var out = [], n;
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (x) {
        if (x.nodeType === 1) return x.matches(SKIP_SEL) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
        if (seen.has(x)) return NodeFilter.FILTER_REJECT;
        if (x.nodeValue.trim().length < 2) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while ((n = tw.nextNode())) out.push(n);
    return out;
  }
  function nodeIsStart(node) {
    var n = node;
    while (n && n !== document.body) {
      var p = n.previousSibling;
      while (p && ((p.nodeType === 3 && !p.nodeValue.trim()) || p.nodeType === 8)) p = p.previousSibling;
      if (p) return p.nodeName === 'BR';
      n = n.parentNode;
      if (n && /^(P|DIV|LI|H[1-6]|BLOCKQUOTE|BODY)$/.test(n.nodeName)) return true;
    }
    return true;
  }
  function chapterBlocks() {
    var dup = document.querySelectorAll('[id="LNReader-chapter"]');
    if (dup.length > 1) return [].slice.call(dup);
    var root = dup[0] || document.body;
    var CS = '[data-chapter-id],[data-chapter],.chapter-section,.lnr-chapter';
    var sel = root.querySelectorAll(CS);
    if (sel.length > 1) {
      return [].slice.call(sel).filter(function (e) { return !(e.parentElement && e.parentElement.closest(CS)); });
    }
    return [root];
  }
  function paras(block) {
    var ps = block.querySelectorAll('p'), out = [];
    for (var i = 0; i < ps.length; i++) if (!ps[i].closest('.lnr-ui')) out.push(ps[i]);
    return out;
  }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  /* ---- Paragraph-level search and edit (works even if the sentence contains colored names) ---- */
  function pInfo(p) {
    var tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), nodes = [], raw = '', n;
    while ((n = tw.nextNode())) { nodes.push({ n: n, s: raw.length }); raw += n.nodeValue; }
    var norm = '', map = [], prev = false;
    for (var i = 0; i < raw.length; i++) {
      var c = raw.charAt(i);
      if (/[\s\u00A0]/.test(c)) { if (prev) continue; c = ' '; prev = true; } else prev = false;
      map.push(i); norm += c;
    }
    return { nodes: nodes, raw: raw, norm: norm, map: map };
  }
  function findOcc(info, term) {
    var t = term.replace(/[\s\u00A0]+/g, ' ').trim();
    if (!t) return [];
    var out = [], L = t.length, a = /^[A-Za-z]/.test(t), b = /[A-Za-z]$/.test(t), i = info.norm.indexOf(t);
    while (i >= 0) {
      var okL = !a || i === 0 || !/[A-Za-z]/.test(info.norm.charAt(i - 1));
      var okR = !b || i + L >= info.norm.length || !/[A-Za-z]/.test(info.norm.charAt(i + L));
      if (okL && okR) out.push([info.map[i], info.map[i + L - 1] + 1]);
      i = info.norm.indexOf(t, i + L);
    }
    return out;
  }
  function locate(info, pos, end) {
    var ns = info.nodes;
    for (var i = ns.length - 1; i >= 0; i--) {
      var x = ns[i], len = x.n.nodeValue.length;
      if (end) { if (pos > x.s && pos <= x.s + len) return [x.n, pos - x.s]; }
      else if (pos >= x.s && pos < x.s + len) return [x.n, pos - x.s];
    }
    return null;
  }
  function mkRange(info, s, e) {
    var a = locate(info, s, false), b = locate(info, e, true);
    if (!a || !b) return null;
    var r = document.createRange();
    r.setStart(a[0], a[1]); r.setEnd(b[0], b[1]);
    return r;
  }
  function markSeen(p) {
    var tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null), n;
    while ((n = tw.nextNode())) seen.add(n);
  }

  var editsVer = 1, customVer = 1;
  function editRules() {
    var r = [];
    REPLACE.forEach(function (x) { r.push([x[0], x[1]]); });
    user.rep.forEach(function (x) { r.push([x[0], x[1]]); });
    user.del.forEach(function (t) { r.push([t, '']); });
    return r;
  }
  function applyEditsAll(blocks) {
    var rules = editRules();
    if (!rules.length) return;
    blocks.forEach(function (b) {
      paras(b).forEach(function (p) {
        if (p.__lnrEV === editsVer) return;
        p.__lnrEV = editsVer;
        var flat = p.textContent.replace(/[\s\u00A0]+/g, ' ');
        rules.forEach(function (rule) {
          var from = rule[0].replace(/[\s\u00A0]+/g, ' ').trim();
          if (!from || flat.indexOf(from) < 0) return;
          var info = pInfo(p), occ = findOcc(info, from);
          for (var j = occ.length - 1; j >= 0; j--) {
            var r = mkRange(info, occ[j][0], occ[j][1]);
            if (!r) continue;
            r.deleteContents();
            if (rule[1]) r.insertNode(document.createTextNode(rule[1]));
          }
        });
        if (!p.textContent.trim() && !p.querySelector('img')) p.classList.add('lnr-empty');
      });
    });
  }
  function applyCustomAll(blocks) {
    var terms = Object.keys(user.custom).sort(function (a, b) { return b.length - a.length; });
    blocks.forEach(function (b) {
      paras(b).forEach(function (p) {
        if (p.__lnrCV === customVer) return;
        p.__lnrCV = customVer;
        if (!terms.length) return;
        var flat = p.textContent.replace(/[\s\u00A0]+/g, ' ');
        terms.forEach(function (t) {
          if (flat.indexOf(t) < 0) return;
          var info = pInfo(p), occ = findOcc(info, t);
          for (var j = occ.length - 1; j >= 0; j--) {
            var r = mkRange(info, occ[j][0], occ[j][1]);
            if (!r) continue;
            var sp = document.createElement('span');
            sp.className = 'lnr-cust';
            sp.setAttribute('data-t', t);
            sp.style.setProperty('color', user.custom[t], 'important');
            sp.appendChild(r.extractContents());
            r.insertNode(sp);
          }
        });
        p.querySelectorAll('b.nh,.lnr-cust').forEach(function (x) { if (!x.textContent) x.remove(); });
        markSeen(p);
      });
    });
  }
  function resetColors() {
    var parents = [], i, e;
    var cs = document.querySelectorAll('.lnr-cust');
    for (i = 0; i < cs.length; i++) {
      e = cs[i];
      var par = e.parentNode;
      if (!par) continue;
      while (e.firstChild) par.insertBefore(e.firstChild, e);
      par.removeChild(e);
      if (parents.indexOf(par) < 0) parents.push(par);
    }
    var ns = document.querySelectorAll('b.nh');
    for (i = 0; i < ns.length; i++) {
      e = ns[i];
      if (!e.parentNode) continue;
      if (parents.indexOf(e.parentNode) < 0) parents.push(e.parentNode);
      e.parentNode.replaceChild(document.createTextNode(e.textContent), e);
    }
    parents.forEach(function (p) { try { p.normalize(); } catch (x) {} });
  }

  /* ================= Chapter analysis: formatting + hiding + 18+ rating ================= */
  var SCENE_RE = /^[\s*\-_=~#•·◆◇■□★☆※.\u2014\u2013]+$/;
  function sexWeight(t) {
    var a = t.match(sex3Re), b = t.match(sex2Re), c = t.match(sex1Re);
    return (a ? a.length * 3 : 0) + (b ? b.length * 2 : 0) + (c ? c.length : 0);
  }
  function rate(score, words, ratio, maxRun) {
    var dens = score * 1000 / Math.max(words, 1);
    if (dens >= 14 && ratio >= 0.4 && score >= 20) return 3;
    if (score >= 12 && maxRun >= 2) return 2;
    if (score >= 3) return 1;
    return 0;
  }
  function decorateBlock(block) {
    var ps = paras(block), list = [], i;
    for (i = 0; i < ps.length; i++) {
      var t = ps[i].textContent.replace(/[\s\u00A0]+/g, ' ').trim();
      if (t) list.push({ p: ps[i], t: t });
    }
    var n = list.length, words = 0, score = 0, hit = 0, run = 0, maxRun = 0, hidden = 0;
    list.forEach(function (x, idx) {
      var p = x.p, t = x.t;
      p.classList.toggle('lnr-thought', t.charAt(0) === '{' && /\}[.!?]?$/.test(t));
      p.classList.toggle('lnr-scene', t.length <= 40 && SCENE_RE.test(t) && /[^\s.]/.test(t));
      p.classList.toggle('lnr-sys', t.length < 400 && t.charAt(0) === '[' && /\][.!?]?$/.test(t));
      var junk = t.length < 400 && JUNK.some(function (re) { return re.test(t); });
      var edge = idx < 2 || idx >= n - 5;
      if (!junk && prefs.junkEdge && edge && t.length < 220) junk = JUNK_EDGE.some(function (re) { return re.test(t); });
      if (junk && user.keep[t]) junk = false;
      p.classList.toggle('lnr-junk', junk);
      if (junk) { hidden++; run = 0; return; }
      words += t.split(' ').length;
      var w = sexWeight(t);
      score += w;
      if (w > 0) { hit++; run++; if (run > maxRun) maxRun = run; } else run = 0;
    });
    return { n: n, words: words, score: score, level: rate(score, words, hit / Math.max(1, n), maxRun), hidden: hidden };
  }

  /* ---- Chapter log + reading time ---- */
  var ctxQueue = [CTX];
  function blockKey(block) {
    if (block.__lnrKey) return block.__lnrKey;
    var ps = paras(block), txt = '', first = '';
    for (var i = 0; i < ps.length && txt.length < 200; i++) {
      var t = ps[i].textContent.trim();
      if (t) { if (!first) first = t; txt += t + '|'; }
    }
    if (!txt) return null;
    var k = 'c' + hash(txt.slice(0, 200)), c = ctxQueue.shift() || {};
    block.__lnrKey = k;
    var e = logd[k];
    if (!e) { e = logd[k] = { n: '', t: 0, lv: 0, w: 0, d: Date.now() }; }
    var nm = c.chapterName || e.n || first.slice(0, 40);
    if (nm !== e.n) { e.n = nm; logDirty = true; }
    if (c.novelName && e.nv !== c.novelName) { e.nv = c.novelName; logDirty = true; }
    return k;
  }
  function fmtDur(s) {
    s = Math.max(0, Math.round(s));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
  }
  var LV_NAMES = ['', 'Suggestive', 'Sexual scene', 'Sexual chapter'], LV_COLORS = ['', '#E6C84A', '#FF9F43', '#FF5C5C'];
  function updateMeta(block, info) {
    if (!prefs.meta || !info.words) return;
    var meta = null, kids = block.children;
    for (var i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('lnr-meta')) { meta = kids[i]; break; }
    var mins = Math.max(1, Math.round(info.words / 220));
    var seenN = {}, c = 0, nh = block.querySelectorAll('b.nh:not(.lnr-soft)');
    for (i = 0; i < nh.length; i++) { var k = nh[i].textContent; if (!seenN[k]) { seenN[k] = 1; c++; } }
    var txt = '⏱ ' + mins + ' min  •  ' + info.words + ' words  •  ' + c + ' names';
    var rt = (prefs.rate && info.level) ? '  🔞 +18 · ' + LV_NAMES[info.level] : '';
    if (!meta) {
      meta = ui(el('div', 'font-size:12px;opacity:.7;text-align:center;direction:ltr;margin:6px 0 14px;'));
      meta.className += ' lnr-meta';
      meta.appendChild(el('span', ''));
      meta.appendChild(el('span', 'font-weight:bold;'));
      block.insertBefore(meta, block.firstChild);
    }
    if (meta.firstChild.textContent !== txt) meta.firstChild.textContent = txt;
    if (meta.lastChild.textContent !== rt) meta.lastChild.textContent = rt;
    meta.lastChild.style.color = LV_COLORS[info.level] || '';
    var key = blockKey(block);
    if (key) {
      var e = logd[key];
      if (e && (e.lv !== info.level || e.w !== info.words)) { e.lv = info.level; e.w = info.words; e.d = Date.now(); logDirty = true; }
    }
  }

  /* ================= Coloring ================= */
  function colorNode(nd) {
    var text = nd.nodeValue, rs = analyze(text, nodeIsStart(nd));
    if (!rs.length || !nd.parentNode) { seen.add(nd); return; }
    var frag = document.createDocumentFragment(), pos = 0;
    function addText(s) { if (!s) return; var t = document.createTextNode(s); seen.add(t); frag.appendChild(t); }
    rs.forEach(function (r) {
      if (r.s < pos) return;
      addText(text.slice(pos, r.s));
      var b = document.createElement('b');
      b.className = 'nh' + ((r.cat === 'emotion' || r.cat === 'sexual') ? ' lnr-soft' : '');
      b.setAttribute('data-t', r.term);
      b.setAttribute('data-c', r.cat);
      b.style.setProperty('color', colorOf(r.cat), 'important');
      b.textContent = text.slice(r.s, r.e);
      frag.appendChild(b);
      pos = r.e;
    });
    addText(text.slice(pos));
    nd.parentNode.replaceChild(frag, nd);
  }
  var busy = false, needFull = false;
  function colorizeAll() {
    if (!prefs.colors) return;
    var nodes = textNodes(), added = false;
    if (AUTO) {
      nodes.forEach(function (nd) {
        analyze(nd.nodeValue, nodeIsStart(nd)).forEach(function (r) {
          if (r.learn && r.term.length > 2 && !known[r.term] && Object.keys(learned).length < 3000) { learned[r.term] = r.cat; added = true; }
        });
      });
      if (added) { buildRe(); if (LEARN) saveAll(); }
    }
    nodes.forEach(colorNode);
    return added;
  }
  var firstRunDone = false;
  function run(full) {
    if (busy) { if (full) needFull = true; return; }
    busy = true;
    var again = false;
    try {
      if (full) { resetColors(); seen = new WeakSet(); customVer++; }
      var blocks = chapterBlocks();
      applyEditsAll(blocks);
      var infos = blocks.map(decorateBlock);
      var added = colorizeAll();
      if (added && firstRunDone && !full) again = true;
      applyCustomAll(blocks);
      blocks.forEach(function (b, i) { updateMeta(b, infos[i]); });
      firstRunDone = true;
    } catch (e) { if (DEBUG) banner('scan error: ' + (e && e.message), '#c60'); }
    finally { busy = false; }
    if (again || needFull) { needFull = false; run(true); }
    if (prefs.pre) setTimeout(preFetch, 1500);
  }

  /* ================= Appearance: CSS + filters + full black ================= */
  var styleEl = null, warmEl = null, dimEl = null;
  function applyCss() {
    var R = '#LNReader-chapter', c = '';
    if (prefs.lh) c += R + ',' + R + ' p,' + R + ' div{line-height:' + prefs.lh + ' !important}';
    if (prefs.ps) c += R + ' p{margin-top:0 !important;margin-bottom:' + prefs.ps + 'em !important}';
    if (prefs.justify) c += R + ' p{text-align:justify !important;text-justify:inter-word}';
    if (prefs.font && FONT_B64) c += R + ',' + R + ' *{font-family:"SoftHandEmb",sans-serif !important}';
    c += '.nh{font-weight:' + (prefs.bold ? 'bold' : 'normal') + ' !important}.lnr-soft,.lnr-cust{font-weight:normal !important}.lnr-empty{display:none !important}';
    if (prefs.thoughts) c += 'p.lnr-thought{font-style:italic !important}';
    if (prefs.scene) c += 'p.lnr-scene{font-size:0 !important;text-align:center !important;margin:1.2em 0 !important;line-height:1 !important}p.lnr-scene::after{content:"◆  ◆  ◆";font-size:18px;opacity:.55;display:block}';
    if (prefs.sys) c += 'p.lnr-sys{border:1px solid rgba(77,163,255,.55);background:rgba(77,163,255,.09);border-radius:8px;padding:.5em .7em !important}';
    if (prefs.junk) c += '.lnr-junk{display:none !important}';
    if (!prefs.meta) c += '.lnr-meta{display:none !important}';
    if (prefs.fcustom) {
      var rgb = ['0,0,0', '70,70,80', '255,255,255'][prefs.fcol] || '0,0,0';
      var pos = prefs.ftop ? 'top:' + prefs.fbot + 'px !important;bottom:auto !important;' : 'bottom:' + prefs.fbot + 'px !important;top:auto !important;';
      var J = ['space-between', 'center', 'flex-start', 'flex-end', 'space-around'][prefs.fjust] || 'space-between';
      c += '#reader-footer-wrapper{position:fixed !important;left:' + prefs.fside + 'px !important;right:' + prefs.fside + 'px !important;' + pos +
        'width:auto !important;margin:0 !important;transform:none !important;box-sizing:border-box !important;display:flex !important;align-items:center !important;' +
        'justify-content:' + J + ' !important;gap:' + Math.max(4, prefs.fgap) + 'px;padding:' + prefs.fpad + 'px 12px !important;border-radius:' + prefs.frad + 'px !important;' +
        'background:rgba(' + rgb + ',' + (prefs.fbg / 100) + ') !important;opacity:' + (prefs.fop / 100) + ' !important}' +
        '#reader-footer-wrapper,#reader-footer-wrapper *{font-size:' + prefs.fsz + 'px !important;' + (prefs.fcol === 2 ? 'color:#111 !important;' : '') + '}' +
        '#reader-footer-wrapper > *{opacity:' + (prefs.ftx / 100) + '}' +
        '#reader-footer-wrapper .lnr-fi-time,#reader-footer-wrapper .lnr-fi-bat,#reader-footer-wrapper .lnr-fi-pct,#reader-footer-wrapper .lnr-fi-rt{margin-left:0 !important;margin-right:0 !important}';
      c += '#reader-footer-wrapper .lnr-row{display:flex !important;flex-wrap:nowrap !important;align-items:center !important;justify-content:' + J + ' !important;gap:' + Math.max(4, prefs.fgap) + 'px !important;' +
        'width:auto !important;min-width:0 !important;max-width:100% !important;margin:0 !important;padding:0 !important;background:transparent !important;border:0 !important;box-shadow:none !important}' +
        '#reader-footer-wrapper .lnr-row > *{flex:0 0 auto !important;margin-left:0 !important;margin-right:0 !important}';
      prefs.forder.forEach(function (k, i) { c += '#reader-footer-wrapper .lnr-fi-' + k + '{order:' + i + ' !important}'; });
    }
    c += '#reader-footer-wrapper,#reader-footer-wrapper *{white-space:nowrap !important;line-height:1.25 !important}';
    if (prefs.fhide) c += '#reader-footer-wrapper{display:none !important}';
    if (prefs.hideSide) c += '[class*="seekbar" i],[id*="seekbar" i],[class*="scrubber" i],[id*="scrubber" i],[class*="vertical-slider" i]{display:none !important}';
    c += '.lnr-fh{visibility:hidden !important}';
    c += '::highlight(lnr-sel){background-color:rgba(255,213,0,.5);color:inherit}';
    c += '.lnr-flash{animation:lnrflash 1.6s ease-out}@keyframes lnrflash{0%{background:rgba(255,235,59,.45)}100%{background:rgba(255,235,59,0)}}';
    styleEl.textContent = c;
  }
  function applyOverlays() {
    if (!warmEl) {
      warmEl = ui(el('div', 'position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:99990;background:#ffa24d;mix-blend-mode:multiply;display:none;'));
      dimEl = ui(el('div', 'position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:99991;background:#000;display:none;'));
      document.body.appendChild(warmEl); document.body.appendChild(dimEl);
    }
    warmEl.style.display = prefs.warm ? 'block' : 'none'; warmEl.style.opacity = prefs.warm / 100;
    dimEl.style.display = prefs.dim ? 'block' : 'none'; dimEl.style.opacity = prefs.dim / 100;
  }
  function applyAmoled() {
    var n = document.querySelector('[id="LNReader-chapter"]') || document.body;
    while (n && n.nodeType === 1) {
      if (prefs.amoled) {
        if (!n.__lnrBg) n.__lnrBg = [n.style.getPropertyValue('background-color'), n.style.getPropertyPriority('background-color')];
        n.style.setProperty('background-color', '#000', 'important');
      } else if (n.__lnrBg) {
        n.style.removeProperty('background-color');
        if (n.__lnrBg[0]) n.style.setProperty('background-color', n.__lnrBg[0], n.__lnrBg[1]);
        n.__lnrBg = null;
      }
      n = n.parentNode;
    }
  }

  /* ================= Reading time ================= */
  var lastAct = Date.now();
  function currentBlock() {
    var bl = chapterBlocks(), e = null;
    try { e = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2); } catch (x) {}
    if (e) for (var i = 0; i < bl.length; i++) if (bl[i].contains(e)) return bl[i];
    return bl[0];
  }
  function curSeconds() {
    var b = currentBlock(), k = b && blockKey(b);
    return k && logd[k] ? logd[k].t : 0;
  }
  ['touchstart', 'scroll', 'click', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true, capture: true });
  });
  setInterval(function () {
    if (document.hidden || Date.now() - lastAct > 25000) return;
    var b = currentBlock(), k = b && blockKey(b);
    if (!k) return;
    var e = logd[k]; e.t++; e.d = Date.now(); logDirty = true;
  }, 1000);
  setInterval(saveLog, 15000);
  document.addEventListener('visibilitychange', saveLog);
  window.addEventListener('pagehide', saveLog);

  /* ================= Bottom bar ================= */
  var ftObs = null, ftWrap = null, ftBusy = false, ftTouched = false, ftInfo = '', ftRow = null;
  /* the lowest element that contains all the recognised items (battery / time / %), so they can be laid out as ONE row */
  function lcaOf(nodes, root) {
    if (nodes.length < 2) return root;
    var a = nodes[0].parentNode;
    while (a && a !== root) {
      var ok = nodes.every(function (x) { return a.contains(x); });
      if (ok) return a;
      a = a.parentNode;
    }
    return root;
  }
  function fmtTime(t) {
    var m = /^\s*(\d{1,2}):(\d{2})\s*(AM|PM|\u0635|\u0645)?\s*$/i.exec(t);
    if (!m) return null;
    var h = +m[1], mm = m[2], sfx = m[3];
    if (sfx) h = (h % 12) + (/^(PM|\u0645)$/i.test(sfx) ? 12 : 0);
    if (!prefs.f12) return (h < 10 ? '0' : '') + h + ':' + mm;
    var suf = h >= 12 ? (prefs.f12 === 2 ? '\u0645' : 'PM') : (prefs.f12 === 2 ? '\u0635' : 'AM');
    return (h % 12 || 12) + ':' + mm + ' ' + suf;
  }
  function directChild(w, n) { while (n && n.parentNode !== w) n = n.parentNode; return n; }
  function chapterPct() {
    try {
      var n = document.getElementById('LNReader-chapter') || document.body, sc = null;
      while (n && n.nodeType === 1 && n !== document.body && n !== document.documentElement) {
        var oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 10) { sc = n; break; }
        n = n.parentNode;
      }
      var top, max;
      if (sc) { top = sc.scrollTop; max = sc.scrollHeight - sc.clientHeight; }
      else { var se = document.scrollingElement || document.documentElement; top = se.scrollTop; max = se.scrollHeight - se.clientHeight; }
      return max > 0 ? Math.max(0, Math.min(100, Math.round(top / max * 100))) : 0;
    } catch (e) { return 0; }
  }
  var pctTimer = 0;
  document.addEventListener('scroll', function () {
    if (pctTimer) return;
    pctTimer = setTimeout(function () { pctTimer = 0; if (!ftBusy) updateFooter(); }, 250);
  }, true);
  function updateFooter() {
    var w = document.getElementById('reader-footer-wrapper');
    if (!w) { ftInfo = 'Footer bar not found (#reader-footer-wrapper)'; return; }
    if (w !== ftWrap) {
      if (ftObs) ftObs.disconnect();
      ftWrap = w;
      ftObs = new MutationObserver(function () { if (!ftBusy) updateFooter(); });
      ftObs.observe(w, { subtree: true, childList: true, characterData: true });
    }
    ftBusy = true;
    try {
      var tw = document.createTreeWalker(w, NodeFilter.SHOW_TEXT, null), n, pct = 0, info = [], nodes = [], found = [];
      while ((n = tw.nextNode())) { if (n.nodeValue.trim() && !(n.parentNode.closest && n.parentNode.closest('.lnr-fi-rt, .lnr-fi-cp'))) nodes.push(n); }
      nodes.forEach(function (nd) {
        var t = nd.nodeValue, kind = null;
        if (/^\s*\d{1,2}:\d{2}\s*(AM|PM|\u0635|\u0645)?\s*$/i.test(t)) kind = 'time';
        else if (/^\s*\d{1,3}\s*%\s*$/.test(t)) { kind = pct === 0 ? 'bat' : 'pct'; pct++; }
        if (!kind) return;
        if (kind === 'time' && (prefs.f12 || ftTouched)) {
          var f = fmtTime(t);
          if (f && f !== t) nd.nodeValue = f;
          ftTouched = prefs.f12 !== 0;
          t = nd.nodeValue;
        }
        info.push((kind === 'bat' ? 'Battery' : kind === 'pct' ? 'Progress' : 'Time') + ': ' + t.trim());
        found.push({ nd: nd, kind: kind });
      });
      var row = lcaOf(found.map(function (x) { return x.nd; }), w);
      if (ftRow && ftRow !== row && ftRow.classList) ftRow.classList.remove('lnr-row');
      ftRow = row; row.classList.add('lnr-row');
      found.forEach(function (x) {
        var item = directChild(row, x.nd.parentNode);
        if (item && item.classList) {
          item.classList.add('lnr-fi-' + x.kind);
          var hide = (x.kind === 'time' && prefs.fhtime) || (x.kind === 'bat' && prefs.fhbat) || (x.kind === 'pct' && prefs.fhpct);
          item.classList.toggle('lnr-fh', !!hide);
        }
      });
      var mine = w.querySelector('.lnr-fi-cp');
      if (!prefs.fcp) { if (mine) mine.remove(); }
      else {
        if (!mine) { mine = ui(el('span', 'white-space:nowrap;')); mine.className += ' lnr-fi-pct lnr-fi-cp'; }
        if (mine.parentNode !== row) row.appendChild(mine);
        var ptxt = '\uD83D\uDCD6 ' + chapterPct() + '%';
        if (mine.textContent !== ptxt) mine.textContent = ptxt;
        mine.classList.toggle('lnr-fh', !!prefs.fhpct);
        info.push('Chapter completion: ' + ptxt);
      }
      var rt = w.querySelector('.lnr-fi-rt');
      if (prefs.frt) {
        if (!rt) { rt = ui(el('span', 'white-space:nowrap;')); rt.className += ' lnr-fi-rt'; }
        if (rt.parentNode !== row) row.appendChild(rt);
        var txt = '⏱ ' + fmtDur(curSeconds());
        if (rt.textContent !== txt) rt.textContent = txt;
      } else if (rt) rt.remove();
      ftInfo = info.length ? info.join('  |  ') : 'Found the bar but could not understand its contents';
    } finally { ftBusy = false; }
  }
  function applyAll() { applyCss(); applyOverlays(); applyAmoled(); updateFooter(); if (typeof placeGear === 'function') placeGear(); }

  /* ================= Colors: simple picker ================= */
  function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    var a = s * Math.min(l, 1 - l);
    function f(n) {
      var k = (n + h / 30) % 12, c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      var x = Math.round(255 * c).toString(16);
      return x.length < 2 ? '0' + x : x;
    }
    return '#' + f(0) + f(8) + f(4);
  }
  function hexToHsl(hex) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
    if (!m) return [210, 80, 60];
    var r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) {
      var d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
  }
  function colorPicker(init, okLabel, onPick, withName) {
    var hsl = hexToHsl(init), box = el('div', 'padding:6px 0;');
    var prev = el('div', 'height:28px;line-height:28px;border-radius:8px;margin-bottom:6px;text-align:center;font-size:12px;');
    function mk(min, max, val, bg) {
      var s = document.createElement('input');
      s.type = 'range'; s.min = min; s.max = max; s.value = val;
      s.style.cssText = 'width:100%;margin:2px 0;' + (bg ? 'background:' + bg + ';border-radius:6px;' : '');
      return s;
    }
    var hs = mk(0, 360, hsl[0], 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)');
    var ss = mk(15, 100, hsl[1]), ls = mk(20, 90, hsl[2]);
    var typed = null;
    var inCss = 'width:100%;box-sizing:border-box;padding:7px 8px;border-radius:8px;border:0;background:#333;color:#fff;font:13px sans-serif;margin:4px 0;direction:ltr;';
    var hx = document.createElement('input');
    hx.type = 'text'; hx.maxLength = 7; hx.placeholder = 'Type a color code, e.g. #FF6B6B'; hx.style.cssText = inCss;
    var nameIn = null;
    if (withName) {
      nameIn = document.createElement('input');
      nameIn.type = 'text'; nameIn.maxLength = 24; nameIn.placeholder = 'Color name (optional, e.g. Sona)'; nameIn.style.cssText = inCss;
    }
    function upd() {
      var hex = typed || hslToHex(+hs.value, +ss.value, +ls.value);
      prev.style.background = hex; prev.textContent = hex; prev.style.color = hexToHsl(hex)[2] > 60 ? '#000' : '#fff';
      box.__hex = hex;
      if (document.activeElement !== hx) hx.value = hex;
    }
    [hs, ss, ls].forEach(function (s) { s.addEventListener('input', function () { typed = null; upd(); }); });
    hx.addEventListener('change', function () {
      var v = hx.value.trim();
      if (!/^#?[0-9a-f]{6}$/i.test(v)) { upd(); return; }
      if (v.charAt(0) !== '#') v = '#' + v;
      typed = v.toUpperCase();
      var h2 = hexToHsl(typed); hs.value = h2[0]; ss.value = h2[1]; ls.value = h2[2];
      upd();
    });
    upd();
    var ok = pill(okLabel || 'Apply', '#4DA3FF', '#000', function () { onPick(box.__hex, nameIn ? nameIn.value : ''); });
    box.appendChild(prev); box.appendChild(hs); box.appendChild(ss); box.appendChild(ls); box.appendChild(hx);
    if (nameIn) box.appendChild(nameIn);
    box.appendChild(ok);
    return box;
  }

  /* ================= UI elements ================= */
  function row(label) {
    var r = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 2px;border-bottom:1px solid rgba(255,255,255,.08);');
    r.appendChild(el('span', 'flex:1;', label));
    return r;
  }
  function pill(label, bg, fg, fn) {
    var b = el('button', 'border:0;border-radius:14px;padding:6px 14px;font:13px sans-serif;margin:3px;background:' + bg + ';color:' + fg + ';', label);
    b.addEventListener('click', fn);
    return b;
  }
  function toggleRow(label, key, after) {
    var r = row(label), b = el('button', 'border:0;border-radius:14px;padding:5px 14px;font:13px sans-serif;');
    function paint() {
      b.textContent = prefs[key] ? 'On' : 'Off';
      b.style.background = prefs[key] ? '#3DDC84' : '#555';
      b.style.color = prefs[key] ? '#000' : '#fff';
    }
    paint();
    b.addEventListener('click', function () { prefs[key] = !prefs[key]; savePrefs(); paint(); applyAll(); if (after) after(); });
    r.appendChild(b);
    return r;
  }
  function sliderRow(label, key, min, max, step, unit, def) {
    var r = row(label), v = el('span', 'min-width:54px;text-align:center;opacity:.8;font-size:12px;');
    var s = document.createElement('input');
    s.type = 'range'; s.min = min; s.max = max; s.step = step; s.value = prefs[key] || min;
    s.style.cssText = 'width:36%;';
    function paint() { v.textContent = (def === undefined && !prefs[key]) ? 'Default' : prefs[key] + unit; }
    paint();
    s.addEventListener('input', function () { prefs[key] = +s.value; paint(); applyAll(); });
    s.addEventListener('change', savePrefs);
    var z = el('button', 'border:0;border-radius:8px;padding:4px 8px;background:#444;color:#fff;font-size:12px;', '↺');
    z.addEventListener('click', function () { prefs[key] = def === undefined ? 0 : def; s.value = prefs[key] || min; paint(); savePrefs(); applyAll(); });
    r.appendChild(v); r.appendChild(s); r.appendChild(z);
    return r;
  }
  function segRow(label, key, opts, after) {
    var r = row(label);
    opts.forEach(function (o) {
      var on = prefs[key] === o[0];
      r.appendChild(pill(o[1], on ? '#4DA3FF' : '#444', on ? '#000' : '#fff', function () {
        prefs[key] = o[0]; savePrefs(); applyAll(); if (after) after(); renderTab();
      }));
    });
    return r;
  }
  function copyText(str, cb) {
    function legacy() {
      var ok = false;
      try {
        var ta = ui(el('textarea', 'position:fixed;opacity:0;'));
        ta.value = str; document.body.appendChild(ta); ta.select();
        ok = document.execCommand('copy'); ta.remove();
      } catch (e) {}
      cb(ok);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(str).then(function () { cb(true); }, legacy); return; }
    } catch (e) {}
    legacy();
  }
  function jumpTo(node) {
    var p = node.nodeType === 3 ? node.parentNode : node;
    var blk = (p.closest && p.closest('p,li,blockquote')) || p;
    if (blk.scrollIntoView) blk.scrollIntoView({ block: 'center', behavior: 'smooth' });
    blk.classList.remove('lnr-flash'); void blk.offsetWidth; blk.classList.add('lnr-flash');
    setTimeout(function () { blk.classList.remove('lnr-flash'); }, 1800);
  }

  /* ================= Translation ================= */
  var trCache = {}, trToken = 0, TMKEY = 'lnr_tm_v1', tm = {};
  try { tm = JSON.parse(localStorage.getItem(TMKEY) || '{}') || {}; } catch (e) { tm = {}; }
  function tmSave(text, r) {
    if (!r || r.offline || !r.text) return;
    pgSet(text, r);
    tm[text] = { text: r.text, alts: r.alts || [] };
    var ks = Object.keys(tm);
    if (ks.length > 1500) ks.slice(0, ks.length - 1500).forEach(function (k) { delete tm[k]; });
    try { localStorage.setItem(TMKEY, JSON.stringify(tm)); }
    catch (e) { ks.slice(0, Math.floor(ks.length / 2)).forEach(function (k) { delete tm[k]; }); try { localStorage.setItem(TMKEY, JSON.stringify(tm)); } catch (e2) {} }
  }
  function withTimeout(p, ms) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { rej(new Error('timeout')); }, ms);
      p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); });
    });
  }
  var lastNet = 0;
  function getJSON(url, ms) {
    var ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    lastNet = Date.now();
    var p = fetch(url, ac ? { signal: ac.signal, cache: 'no-store' } : { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
    return withTimeout(p, ms || 10000).catch(function (e) { if (ac) { try { ac.abort(); } catch (x) {} } throw e; });
  }
  /* ---- Google translate, 3 different endpoints (v = 0,1,2). Long text is split into sentence chunks so the URL never gets too long. ---- */
  function parseG(d) {
    var out = '', alts = [];
    if (d && d.sentences) {
      d.sentences.forEach(function (x) { if (x && x.trans) out += x.trans; });
      (d.dict || []).forEach(function (g) { if (g && g.pos && g.terms) alts.push(g.pos + ': ' + g.terms.slice(0, 5).join(', ')); });
    } else if (d && d[0]) {
      d[0].forEach(function (x) { if (x && x[0]) out += x[0]; });
      (d[1] || []).forEach(function (g) { if (g && g[0] && g[1]) alts.push(g[0] + ': ' + g[1].slice(0, 5).join(', ')); });
    }
    if (!out) throw new Error('empty');
    return { text: out, alts: alts };
  }
  function chunkText(t, max) {
    if (t.length <= max) return [t];
    var parts = t.match(/[^.!?\u2026\n]+[.!?\u2026]*\s*|\n+/g) || [t], out = [], cur = '';
    parts.forEach(function (x) {
      while (x.length > max) { if (cur) { out.push(cur); cur = ''; } out.push(x.slice(0, max)); x = x.slice(max); }
      if ((cur + x).length > max) { out.push(cur); cur = x; } else cur += x;
    });
    if (cur) out.push(cur);
    return out.filter(function (x) { return x.trim(); });
  }
  function googleOne(q, v, single) {
    var host = v === 1 ? 'translate.google.com' : 'translate.googleapis.com';
    var client = v === 2 ? 'dict-chrome-ex' : 'gtx';
    var url = 'https://' + host + '/translate_a/single?client=' + client + '&sl=' + SOURCE_LANG + '&tl=' + TARGET_LANG + '&dt=t' + (single ? '&dt=bd' : '') + '&dj=' + (v === 2 ? '1' : '0') + '&q=' + encodeURIComponent(q);
    return getJSON(url, q.length > 200 ? 14000 : 9000).then(parseG);
  }
  function googleVia(text, v) {
    var q = applyTerms(text), chunks = chunkText(q, 700), single = text.trim().split(/\s+/).length === 1;
    if (chunks.length === 1) return googleOne(chunks[0], v, single);
    return Promise.all(chunks.map(function (c) { return googleOne(c, v, false); })).then(function (rs) {
      return { text: rs.map(function (r) { return r.text; }).join(' '), alts: [] };
    });
  }
  function googleTr(text, alt) { return googleVia(text, alt ? 1 : 0); }
  function myMemoryTr(text) {
    var sl = SOURCE_LANG === 'auto' ? 'en' : SOURCE_LANG;
    var url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text.slice(0, 480)) + '&langpair=' + sl + '|' + TARGET_LANG;
    return getJSON(url, 9000).then(function (d) {
      var t = d && d.responseData && d.responseData.translatedText;
      if (!t || /MYMEMORY WARNING/i.test(t)) throw new Error('empty');
      return { text: t, alts: [] };
    });
  }
  /* ---- Offline English dictionary (FreeDict eng-ara, GPL-2.0+): imported from dict-en-ar.tsv, stored in IndexedDB ---- */
  var OFFLINE_B64 = (function () {
    var p = window.__LNR_OFF; window.__LNR_OFF = null;
    if (!p || p.length !== 4 || !p[0] || !p[1] || !p[2] || !p[3]) { banner('Dictionary parts 1-4 missing: paste them before part 5', '#b00020'); return ''; }
    return p.join('');
  })();
  var offDict = null, offLoading = null, offSaved = false;
  /* Extra / corrected entries that override the embedded dictionary (edit freely, one per line: 'english': 'arabic|alternative') */
  var EXTRA_DICT = {
    "don't": "لا",
    "doesn't": "لا",
    "didn't": "لم",
    "can't": "لا يستطيع",
    "cannot": "لا يستطيع",
    "couldn't": "لم يستطع",
    "won't": "لن",
    "wouldn't": "لن",
    "shouldn't": "لا ينبغي",
    "isn't": "ليس",
    "aren't": "ليسوا",
    "wasn't": "لم يكن",
    "weren't": "لم يكونوا",
    "haven't": "لم",
    "hasn't": "لم",
    "hadn't": "لم",
    "mustn't": "يجب ألا",
    "ain't": "ليس",
    "i'm": "أنا",
    "i've": "أنا قد",
    "i'll": "أنا سوف",
    "i'd": "أنا",
    "you're": "أنت",
    "you've": "أنت قد",
    "you'll": "أنت سوف",
    "you'd": "أنت",
    "he's": "هو",
    "he'll": "هو سوف",
    "he'd": "هو",
    "she's": "هي",
    "she'll": "هي سوف",
    "she'd": "هي",
    "it's": "إنه|هو",
    "it'll": "سوف",
    "we're": "نحن",
    "we've": "نحن قد",
    "we'll": "نحن سوف",
    "we'd": "نحن",
    "they're": "هم",
    "they've": "هم قد",
    "they'll": "هم سوف",
    "they'd": "هم",
    "that's": "ذلك هو",
    "there's": "هناك",
    "here's": "هنا",
    "what's": "ما",
    "who's": "من",
    "where's": "أين",
    "how's": "كيف",
    "let's": "هيا",
    "gonna": "سوف",
    "wanna": "يريد أن",
    "gotta": "يجب أن",
    "kinda": "نوعًا ما",
    "a": "واحد|أداة نكرة",
    "an": "واحد|أداة نكرة",
    "smiled": "ابتسم",
    "laughed": "ضحك",
    "chuckled": "ضحك ضحكة خفيفة",
    "grinned": "ابتسم ابتسامة عريضة",
    "shouted": "صرخ|صاح",
    "yelled": "صاح",
    "screamed": "صرخ",
    "whispered": "همس",
    "murmured": "تمتم",
    "muttered": "تمتم|غمغم",
    "sighed": "تنهّد",
    "nodded": "أومأ",
    "glared": "حدّق بغضب",
    "frowned": "عبس",
    "trembled": "ارتجف",
    "gasped": "شهق",
    "stared": "حدّق",
    "sneered": "سخر|ازدرى",
    "scoffed": "سخر",
    "replied": "ردّ|أجاب",
    "snapped": "صاح بحدّة|انكسر|فرقع",
    "growled": "زمجر",
    "hissed": "هسّ|فحّ",
    "sobbed": "نشج|بكى",
    "walked": "مشى",
    "climbed": "تسلّق|صعد",
    "lay": "استلقى|وضع",
    "turned": "استدار|التفت|تحوّل",
    "looked": "نظر",
    "watched": "راقب|شاهد",
    "noticed": "لاحظ",
    "realized": "أدرك",
    "decided": "قرّر",
    "hesitated": "تردّد",
    "paused": "توقّف",
    "stepped": "خطا",
    "opened": "فتح",
    "closed": "أغلق",
    "grabbed": "أمسك|انتزع",
    "pulled": "سحب",
    "pushed": "دفع",
    "raised": "رفع",
    "lowered": "خفض",
    "lifted": "رفع|حمل",
    "dropped": "أسقط|ألقى|سقط",
    "swung": "لوّح|أرجح",
    "slashed": "شقّ|قطع",
    "stabbed": "طعن",
    "blocked": "صدّ|سدّ",
    "dodged": "تفادى|راوغ",
    "killed": "قتل",
    "lived": "عاش",
    "loved": "أحبّ",
    "hated": "كره",
    "feared": "خاف",
    "hoped": "تمنّى|أمل",
    "wished": "تمنّى",
    "wanted": "أراد",
    "needed": "احتاج",
    "managed": "تمكّن|استطاع",
    "failed": "فشل",
    "escaped": "هرب",
    "chased": "طارد|لاحق",
    "followed": "تبع",
    "shrugged": "هزّ كتفيه",
    "leaned": "انحنى|اتّكأ",
    "reached": "وصل|مدّ يده",
    "touched": "لمس",
    "pressed": "ضغط",
    "gripped": "قبض على|أمسك بقوة",
    "clenched": "شدّ|قبض",
    "released": "أطلق|حرّر",
    "vanished": "اختفى",
    "emerged": "ظهر|برز",
    "surged": "اندفع",
    "erupted": "انفجر|ثار",
    "shattered": "تحطّم|حطّم",
    "collapsed": "انهار",
    "exploded": "انفجر",
    "glowed": "توهّج",
    "flashed": "لمع|ومض",
    "echoed": "تردّد صداه",
    "rumbled": "دوّى|قرقع",
    "roared": "زأر|هدر",
    "continued": "واصل",
    "started": "بدأ",
    "ended": "انتهى|أنهى",
    "remembered": "تذكّر",
    "entered": "دخل",
    "returned": "عاد",
    "ordered": "أمر|طلب",
    "commanded": "أمر",
    "declared": "أعلن",
    "explained": "شرح|وضّح",
    "agreed": "وافق|اتّفق",
    "refused": "رفض",
    "argued": "جادل",
    "warned": "حذّر",
    "promised": "وعد",
    "thanked": "شكر",
    "greeted": "حيّا",
    "offered": "عرض",
    "suggested": "اقترح",
    "insisted": "أصرّ",
    "demanded": "طالب",
    "begged": "توسّل",
    "pleaded": "ترجّى|توسّل",
    "cursed": "لعن|شتم",
    "praised": "أثنى على|مدح",
    "complained": "اشتكى",
    "added": "أضاف",
    "called": "نادى|اتصل|سمّى",
    "isekai": "إيسيكاي (عالم آخر)",
    "senpai": "سينباي (الأقدم)",
    "sensei": "سنسي (المعلّم)",
    "kouhai": "كوهاي (الأحدث)",
    "onii-chan": "أخي الكبير",
    "oniichan": "أخي الكبير",
    "onee-chan": "أختي الكبيرة",
    "onee-san": "أختي الكبيرة",
    "otaku": "أوتاكو",
    "tsundere": "تسونديري",
    "yandere": "يانديري",
    "kun": "كون",
    "qi": "تشي (طاقة الحياة)|طاقة",
    "dantian": "دانتيان (مركز الطاقة)",
    "daoist": "طاوي",
    "cooldown": "وقت التبريد|فترة الانتظار",
    "aggro": "استفزاز الأعداء",
    "nerf": "إضعاف",
    "buff": "تعزيز|تأثير إيجابي",
    "debuff": "تأثير سلبي|إضعاف",
    "npc": "شخصية غير لاعبة",
    "awakened": "مستيقظ|أيقظ",
    "martial": "قتالي|حربي",
    "guildmaster": "قائد النقابة",
    "fiancé": "خطيب"
  };
  function idbOpen() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open('lnr_dict_db', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('d'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function idbGet(k) {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var q = db.transaction('d').objectStore('d').get(k);
        q.onsuccess = function () { res(q.result); };
        q.onerror = function () { rej(q.error); };
      });
    });
  }
  function idbSet(k, v) {
    return idbOpen().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('d', 'readwrite'), st = tx.objectStore('d');
        if (v === undefined) st.delete(k); else st.put(v, k);
        tx.oncomplete = function () { res(); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function offParse(t) {
    var m = Object.create(null), n = 0;
    t.split('\n').forEach(function (l) {
      var k = l.indexOf('\t');
      if (k > 0) { m[l.slice(0, k)] = l.slice(k + 1).replace(/\r$/, ''); n++; }
    });
    return { map: m, n: n };
  }
  function offBuiltin() {
    return new Promise(function (res, rej) {
      if (!OFFLINE_B64) { rej(new Error('no dictionary imported yet (Dictionary tab > Import offline dictionary file)')); return; }
      if (typeof DecompressionStream === 'undefined') { rej(new Error('offline dictionary unsupported')); return; }
      var bin = atob(OFFLINE_B64), u = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(function (t) {
        offDict = offParse(t).map; res(offDict);
      }, rej);
    });
  }
  function offLoad() {
    return offLoad0().then(function (d) {
      var m = offDict || d, k;
      if (m) for (k in EXTRA_DICT) m[k] = EXTRA_DICT[k];
      return m;
    });
  }
  function offLoad0() {
    if (offDict) return Promise.resolve(offDict);
    if (offLoading) return offLoading;
    offLoading = idbGet('en-ar').catch(function () { return null; }).then(function (txt) {
      if (txt) { var p = offParse(txt); if (p.n > 100) { offDict = p.map; return offDict; } }
      return offBuiltin();
    });
    offLoading.catch(function () { offLoading = null; });
    return offLoading;
  }
  function offFromTei(x) {
    var d = Object.create(null), keys = [], re = /<entry[^>]*>([\s\S]*?)<\/entry>/g, m;
    function dec(t) { return t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }
    while ((m = re.exec(x))) {
      var o = /<orth[^>]*>([^<]*)<\/orth>/.exec(m[1]);
      if (!o) continue;
      var w = dec(o[1]).trim().toLowerCase();
      if (!/^[a-z][a-z'\-]*$/.test(w)) continue;
      var qre = /<quote[^>]*>([^<]*)<\/quote>/g, q, arr = d[w];
      while ((q = qre.exec(m[1]))) {
        var t = dec(q[1]).trim().replace(/[|\t\n]/g, ' ');
        if (!t) continue;
        if (!arr) { arr = d[w] = []; keys.push(w); }
        if (arr.indexOf(t) < 0 && arr.length < 6) arr.push(t);
      }
    }
    keys.sort();
    return keys.map(function (k) { return k + '\t' + d[k].join('|'); }).join('\n') + '\n';
  }
  function offParsePairs(t) {
    var m = Object.create(null), n = 0;
    t.split('\n').forEach(function (l) {
      l = l.trim();
      if (!l) return;
      var k = l.search(/\s/);
      if (k <= 0) return;
      var w = l.slice(0, k).toLowerCase(), a = l.slice(k).trim();
      if (!/^[a-z][a-z'\-]*$/.test(w) || !a || !/[\u0600-\u06FF]/.test(a)) return;
      if (!m[w]) { m[w] = []; n++; }
      if (m[w].indexOf(a) < 0 && m[w].length < 5) m[w].push(a);
    });
    Object.keys(m).forEach(function (w) { m[w] = m[w].join('|'); });
    return { map: m, n: n };
  }
  function offMergeInto(base, src) {
    for (var k in src) {
      if (!base[k]) { base[k] = src[k]; continue; }
      var have = base[k].split('|'), add = src[k].split('|');
      add.forEach(function (x) { if (have.length < 6 && have.indexOf(x) < 0) have.push(x); });
      base[k] = have.join('|');
    }
  }
  function offInstall(text) {
    if (text.indexOf('<entry') >= 0 && text.indexOf('<orth') >= 0) text = offFromTei(text);
    var p = text.indexOf('\t') >= 0 ? offParse(text) : offParsePairs(text);
    if (p.n < 100) return Promise.reject(new Error('not a dictionary file'));
    return (offDict ? Promise.resolve(offDict) : offBuiltin().catch(function () { return null; })).then(function (base) {
      base = base || Object.create(null);
      offMergeInto(base, p.map);
      offDict = base; offLoading = null;
      return idbSet('en-ar', text).then(function () { offSaved = true; return p.n; }, function () { offSaved = false; return p.n; });
    });
  }
  function offReadFile(f) {
    if (/\.gz$/i.test(f.name)) return new Response(f.stream().pipeThrough(new DecompressionStream('gzip'))).text();
    return f.text();
  }
  function pgNorm(t) { return (t || '').replace(/[\s\u00A0]+/g, ' ').trim(); }
  function pgGet(t) { t = pgNorm(t); if (!t) return Promise.resolve(null); return idbGet('p:' + t).then(function (v) { return v || null; }, function () { return null; }); }
  function pgSet(t, r) { t = pgNorm(t); if (!t || !r || !r.text) return; idbSet('p:' + t, { text: r.text, alts: r.alts || [] }).catch(function () {}); }
  function pgClear() {
    tm = {}; try { localStorage.removeItem(TMKEY); } catch (e) {}
    return idbOpen().then(function (db) {
      return new Promise(function (res) {
        var c = db.transaction('d', 'readwrite').objectStore('d').openCursor();
        c.onsuccess = function () { var cur = c.result; if (cur) { if (String(cur.key).indexOf('p:') === 0) cur.delete(); cur.continue(); } else res(); };
        c.onerror = function () { res(); };
      });
    });
  }
  var preBusy = false, preDone = {}, ctxPara = '', lastLookup = 0;
  function preFetch() {
    if (!prefs.pre || preBusy || !navigator.onLine) return;
    var list = [];
    chapterBlocks().forEach(function (b) {
      paras(b).forEach(function (p) {
        if (p.closest && p.closest('.lnr-junk,.lnr-meta')) return;
        var t = pgNorm(p.textContent).slice(0, MAX_SELECT);
        if (t.length >= 12 && /[A-Za-z]{3}/.test(t) && !preDone[t] && list.indexOf(t) < 0) list.push(t);
      });
    });
    if (!list.length) return;
    preBusy = true;
    var i = 0, fails = 0, total = list.length;
    (function next() {
      if (!prefs.pre || fails >= 3 || i >= list.length) {
        preBusy = false;
        if (fails >= 3) statusNote('Pre-translation paused (network or rate limit)', true);
        else { statusNote('Chapter saved for offline reading \u2713', true); setTimeout(preFetch, 1500); }
        return;
      }
      if (Date.now() - lastLookup < 7000) { setTimeout(next, 1200); return; }
      var t = list[i++];
      if (preDone[t]) { next(); return; }
      pgGet(t).then(function (hit) {
        if (hit) { preDone[t] = 1; return; }
        return googleTr(t).then(function (r) { pgSet(t, r); preDone[t] = 1; fails = 0; }, function () { fails++; });
      }).then(function () { statusNote('Saving translation for offline… ' + i + '/' + total); setTimeout(next, 350); });
    })();
  }
  var DICT_URLS = [
    'https://cdn.jsdelivr.net/gh/freedict/fd-dictionaries@master/eng-ara/eng-ara.tei',
    'https://raw.githubusercontent.com/freedict/fd-dictionaries/master/eng-ara/eng-ara.tei',
    'https://github.com/freedict/fd-dictionaries/raw/master/eng-ara/eng-ara.tei'
  ];
  var MUSE_URL = 'https://dl.fbaipublicfiles.com/arrival/dictionaries/en-ar.txt';
  function offFetchText(u, note) {
    return withTimeout(fetch(u), 60000).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      if (/\.gz(\?|$)/i.test(u)) return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text();
      if (!r.body || !r.body.getReader) return r.text();
      var rd = r.body.getReader(), chunks = [], got = 0;
      return (function pump() {
        return rd.read().then(function (x) {
          if (x.done) return new Blob(chunks).text();
          chunks.push(x.value); got += x.value.length;
          note('Downloading dictionary… ' + (got / 1048576).toFixed(1) + ' MB');
          return pump();
        });
      })();
    });
  }
  function offDownload(urls, note) {
    var errs = [];
    return urls.reduce(function (p, u) {
      return p.catch(function () {
        var h = u.split('/')[2];
        note('Trying ' + h + '…');
        return offFetchText(u, note).then(offInstall).catch(function (e) { errs.push(h + ': ' + ((e && e.message) || 'error')); throw e; });
      });
    }, Promise.reject(new Error('start'))).catch(function () { throw new Error(errs.join(' | ')); });
  }
  function offReset() { return idbSet('en-ar', undefined).then(function () { offDict = null; offLoading = null; }); }
  var IRR = {went:'go',gone:'go',was:'be',were:'be',been:'be',am:'be',is:'be',are:'be',had:'have',has:'have',did:'do',done:'do',does:'do',said:'say',made:'make',took:'take',taken:'take',came:'come',saw:'see',seen:'see',knew:'know',known:'know',thought:'think',got:'get',gotten:'get',gave:'give',given:'give',found:'find',told:'tell',felt:'feel',left:'leave',kept:'keep',began:'begin',begun:'begin',ran:'run',brought:'bring',bought:'buy',fought:'fight',caught:'catch',taught:'teach',sought:'seek',stood:'stand',understood:'understand',held:'hold',heard:'hear',met:'meet',led:'lead',lost:'lose',paid:'pay',sat:'sit',spoke:'speak',spoken:'speak',wrote:'write',written:'write',rose:'rise',risen:'rise',fell:'fall',fallen:'fall',flew:'fly',flown:'fly',drew:'draw',drawn:'draw',grew:'grow',grown:'grow',threw:'throw',thrown:'throw',broke:'break',broken:'break',chose:'choose',chosen:'choose',drove:'drive',driven:'drive',ate:'eat',eaten:'eat',drank:'drink',drunk:'drink',sang:'sing',sung:'sing',swam:'swim',woke:'wake',woken:'wake',wore:'wear',worn:'wear',tore:'tear',torn:'tear',stole:'steal',stolen:'steal',hid:'hide',hidden:'hide',shook:'shake',shaken:'shake',slept:'sleep',sent:'send',spent:'spend',built:'build',lent:'lend',bent:'bend',dealt:'deal',meant:'mean',dug:'dig',hung:'hang',struck:'strike',stuck:'stick',sold:'sell',won:'win',shot:'shoot',bit:'bite',bitten:'bite',blew:'blow',blown:'blow',forgot:'forget',forgotten:'forget',forgave:'forgive',forgiven:'forgive',children:'child',men:'man',women:'woman',feet:'foot',teeth:'tooth',mice:'mouse',wolves:'wolf',knives:'knife',lives:'life',wives:'wife',leaves:'leaf',halves:'half',thieves:'thief',better:'good',best:'good',worse:'bad',worst:'bad'};
  function offFind(w) {
    w = w.toLowerCase().replace(/\u2019/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!w) return null;
    var c = [w], i;
    if (IRR[w]) c.push(IRR[w]);
    if (/'s$/.test(w)) c.push(w.slice(0, -2));
    if (/ies$/.test(w)) c.push(w.slice(0, -3) + 'y');
    if (/(s|x|z|ch|sh)es$/.test(w)) c.push(w.slice(0, -2));
    if (/s$/.test(w)) c.push(w.slice(0, -1));
    if (/ied$/.test(w)) c.push(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { c.push(w.slice(0, -1)); c.push(w.slice(0, -2)); if (/(.)\1ed$/.test(w)) c.push(w.slice(0, -3)); }
    if (/ing$/.test(w)) { c.push(w.slice(0, -3) + 'e'); c.push(w.slice(0, -3)); if (/(.)\1ing$/.test(w)) c.push(w.slice(0, -4)); }
    if (/ily$/.test(w)) c.push(w.slice(0, -3) + 'y');
    if (/ness$/.test(w)) c.push(w.slice(0, -4));
    if (/ly$/.test(w)) c.push(w.slice(0, -2));
    if (/er$/.test(w)) { c.push(w.slice(0, -2)); c.push(w.slice(0, -1)); }
    if (/est$/.test(w)) c.push(w.slice(0, -3));
    for (i = 0; i < c.length; i++) if (c[i] && offDict[c[i]]) return { word: c[i], tr: offDict[c[i]] };
    return null;
  }
  function offTranslate(text) {
    if (!/[A-Za-z]/.test(text)) return Promise.reject(new Error('not English text'));
    return offLoad().then(function () {
      var words = text.match(/[A-Za-z][A-Za-z'\u2019\-]*/g) || [];
      if (words.length > 1 && words.length <= 5) {
        var key = words.join(' ').toLowerCase().replace(/\u2019/g, "'");
        if (offDict[key]) {
          var pp = offDict[key].split('|');
          return { text: pp[0], alts: pp.length > 1 ? [key + ': ' + pp.slice(1).join(', ')] : [], offline: true };
        }
      }
      if (text.trim().split(/\s+/).length === 1 && words.length === 1) {
        var h = offFind(words[0]);
        if (!h) throw new Error('not in offline dictionary');
        var parts = h.tr.split('|');
        return { text: parts[0], alts: parts.length > 1 ? [h.word + ': ' + parts.slice(1).join(', ')] : [], offline: true };
      }
      var out = [], hit = 0, i = 0, n, ph, f;
      while (i < words.length) {
        f = null;
        for (n = Math.min(4, words.length - i); n >= 2 && !f; n--) {
          ph = words.slice(i, i + n).join(' ').toLowerCase();
          if (offDict[ph]) { f = { tr: offDict[ph] }; i += n; }
        }
        if (!f) { if (/^(a|an|the)$/i.test(words[i])) { i++; continue; } f = offFind(words[i]); i++; }
        if (f) { hit++; out.push(f.tr.split('|')[0]); } else out.push(words[i - 1]);
      }
      if (!hit) throw new Error('not in offline dictionary');
      return { text: out.join(' '), alts: ['(offline, word by word)'], offline: true };
    });
  }
  /* ---- Small status box (background translation save, dictionary download) ---- */
  var noteBox = null;
  function statusNote(msg, done) {
    try {
      if (!noteBox) { noteBox = ui(el('div', 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;background:#222;color:#fff;font:12px sans-serif;padding:6px 8px;border-radius:8px;text-align:center;direction:ltr;')); document.body.appendChild(noteBox); }
      noteBox.textContent = msg;
      if (done) { var b = noteBox; noteBox = null; setTimeout(function () { b.remove(); }, done === 'err' ? 25000 : 3000); }
    } catch (e) {}
  }
  function googleTr2(text) { return googleTr(text, true); }
  /* Google first (best quality). If it has not answered after a short delay, or fails, a backup starts IN PARALLEL
     (MyMemory for short text, second Google host for long text). The first good answer wins. */
  function raceOnline(text) {
    var long = text.length > 450;
    var provs = [
      function () { return googleVia(text, 0); },
      function () { return googleVia(text, 1); },
      function () { return googleVia(text, 2); }
    ];
    if (!long) provs.push(function () { return myMemoryTr(text); });
    var ROUNDS = 3, total = provs.length * ROUNDS;
    return new Promise(function (res, rej) {
      var done = false, live = 0, started = 0, lastErr = null, timer = 0, dead = 0;
      function finish(r) { if (done) return; done = true; clearTimeout(timer); clearTimeout(dead); res(r); }
      function fail() { if (done) return; done = true; clearTimeout(timer); clearTimeout(dead); rej(lastErr || new Error('translation failed')); }
      function next(fromTimer) {
        if (done || started >= total) return;
        if (fromTimer && live >= 2) { timer = setTimeout(function () { next(true); }, 1500); return; }
        var fn = provs[started % provs.length]; started++; live++;
        var p; try { p = fn(); } catch (e) { p = Promise.reject(e); }
        p.then(finish, function (e) {
          lastErr = e; live--;
          if (done) return;
          if (started >= total) { if (live <= 0) fail(); return; }
          setTimeout(function () { next(false); }, Math.min(1500, 150 * Math.floor(started / provs.length) * 2));
        });
        clearTimeout(timer);
        timer = setTimeout(function () { next(true); }, long ? 3500 : 2000);
      }
      dead = setTimeout(fail, 45000);
      next(false);
    });
  }
  function onlineTr(text) { return raceOnline(text).then(function (r) { tmSave(text, r); return r; }); }
  function savedPara() {
    return pgGet(ctxPara ? ctxPara.slice(0, MAX_SELECT) : '').then(function (h) {
      if (!h) throw new Error('no saved paragraph');
      return { text: h.text, alts: ['(saved Google translation of the whole paragraph)'], offline: true, para: true };
    });
  }
  var inflight = {};
  function translateText(text) {
    if (trCache[text]) return Promise.resolve(trCache[text]);
    if (tm[text]) return Promise.resolve(tm[text]);
    if (inflight[text]) return inflight[text];
    var p = pgGet(text).then(function (hit) { return hit || translateFresh(text); });
    inflight[text] = p;
    var clr = function () { delete inflight[text]; };
    p.then(clr, clr);
    return p;
  }
  /* keep the connection to Google warm and load the offline dictionary in the background */
  function warmNet() {
    if (!navigator.onLine || Date.now() - lastNet < 20000) return;
    lastNet = Date.now();
    try { fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=a').catch(function () {}); } catch (e) {}
  }
  setTimeout(function () { try { if (prefs.translate) warmNet(); } catch (e) {} }, 1200);
  setTimeout(function () { try { if (prefs.translate) offLoad().catch(function () {}); } catch (e) {} }, 2500);
  function translateFresh(text) {
    var single = text.trim().split(/\s+/).length === 1, p;
    function online() { return onlineTr(text); }
    if (single && prefs.wordOnline) {
      p = online().catch(function (e) {
        return offTranslate(text).catch(function () { return savedPara().catch(function () { throw e; }); });
      });
    } else if (single) {
      p = offTranslate(text).then(function (r) { onlineTr(text).catch(function () {}); return r; }, function () {
        return online().catch(function (e) { return savedPara().catch(function () { throw e; }); });
      });
    } else {
      p = online().catch(function (e) {
        return savedPara().catch(function () { return offTranslate(text); }).catch(function () { throw e; });
      });
    }
    return p.then(function (r) { if ((!r.offline || single) && !r.para) trCache[text] = r; return r; });
  }

  /* ================= Selection bar ================= */
  var bar = null, barLabel = null, panelT = null, trBtn = null, trParaBtn = null, editRow = null, editInp = null;
  var catRow = null, palRow = null, pickBox = null, delBtn = null, delArmed = false;
  var barTab = 'tr', barCollapsed = false, barFlip = false, secTr = null, secCol = null, secEdit = null, tabBtn2 = {}, bodyWrap = null;
  var curTargets = [], curRange = null, curTerm = '', curText = '', curPara = '', barTouched = 0, selTimer = null;
  var tDown = false, tStart = { t: 0, x: 0, y: 0 }, tEnd = 0, moved = false, ownT = null, holdT = null, forceShow = false;

  /* ---- Context sense picking: translate the sentence, then mark the dictionary sense that appears in it ---- */
  function normAr(s) { return (s || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[\u0625\u0623\u0622]/g, '\u0627').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647'); }
  function arCore(w) {
    w = w.replace(/^\u0627\u0644(?=.{3})/, '');
    w = w.replace(/^[\u0648\u0641\u0628\u0644\u0643](?=.{3})/, '');
    w = w.replace(/^[\u064A\u062A\u0646\u0627](?=.{3})/, '');
    return w;
  }
  function lcs(a, b) {
    var best = 0, i, j, k;
    for (i = 0; i < a.length; i++) for (j = 0; j < b.length; j++) {
      k = 0;
      while (i + k < a.length && j + k < b.length && a.charAt(i + k) === b.charAt(j + k)) k++;
      if (k > best) best = k;
    }
    return best;
  }
  function arTokens(str, minLen) {
    return normAr(str).split(/[^\u0621-\u064A]+/).filter(function (t) { return t.length >= minLen; }).map(arCore);
  }
  function bestSense(senses, sentence) {
    var toks = arTokens(sentence, 2), best = 0, bi = -1;
    senses.forEach(function (sn, idx) {
      var sc = 0;
      arTokens(sn, 3).forEach(function (c) {
        toks.forEach(function (t) {
          var l = lcs(c, t);
          if (l >= Math.min(3, c.length) && l / c.length >= 0.66 && l > sc) sc = l;
        });
      });
      if (sc > best) { best = sc; bi = idx; }
    });
    return bi;
  }
  function sentenceOf(para, word) {
    var parts = para.split(/(?<=[.!?\u2026])\s+/), w = word.toLowerCase();
    for (var i = 0; i < parts.length; i++) if (parts[i].toLowerCase().indexOf(w) >= 0) return parts[i];
    return '';
  }
  /* ---- Part-of-speech hint from the word position (no AI): verb after to/can/pronouns, noun after the/a/my ---- */
  var VERB_PRE = /^(to|will|would|can|could|shall|should|may|might|must|did|do|does|don't|didn't|doesn't|cannot|can't|won't|wouldn't|couldn't|shouldn't|i|you|we|they|he|she|it|let|please)$/;
  var NOUN_PRE = /^(the|a|an|his|her|my|your|its|our|their|this|that|these|those|some|any|no|each|every|another|of)$/;
  var BE_PRE = /^(am|is|are|was|were|be|been|being)$/;
  var Y_NOUNS = ['\u064A\u062F', '\u064A\u0648\u0645', '\u064A\u0645\u064A\u0646', '\u064A\u0633\u0627\u0631', '\u064A\u0642\u064A\u0646', '\u064A\u0623\u0633', '\u064A\u0627\u0642\u0629', '\u064A\u0646\u0628\u0648\u0639', '\u064A\u062E\u062A', '\u064A\u062A\u064A\u0645'];
  function isVerbSense(s) {
    var f = (s || '').trim().split(/\s+/)[0];
    return /^\u064A[\u0621-\u064A]{2,}/.test(f) && Y_NOUNS.indexOf(f) < 0;
  }
  function posHint(word, r) {
    var w = word.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!w || !curPara) return;
    var senses = [r.text];
    (r.alts || []).forEach(function (a) {
      var i = a.indexOf(': ');
      if (i >= 0) a.slice(i + 2).split(/,\s*/).forEach(function (x) { if (x) senses.push(x); });
    });
    if (senses.length < 2) return;
    var m = new RegExp("(^|[^A-Za-z'])([A-Za-z']+)[\\s,]+" + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "(?![A-Za-z])", 'i').exec(curPara);
    if (!m) return;
    var prev = m[2].toLowerCase(), want = '';
    if (VERB_PRE.test(prev)) want = 'v';
    else if (NOUN_PRE.test(prev)) want = 'n';
    else if (BE_PRE.test(prev) && /(ing|ed)$/.test(w)) want = 'v';
    if (!want) return;
    var pick = -1, i;
    for (i = 0; i < senses.length; i++) if (isVerbSense(senses[i]) === (want === 'v')) { pick = i; break; }
    if (pick <= 0) return;
    panelT.appendChild(el('div', 'margin-top:6px;font-size:14px;direction:rtl;text-align:right;color:#8BC34A;', '\u2713 \u062D\u0633\u0628 \u0645\u0648\u0636\u0639 \u0627\u0644\u0643\u0644\u0645\u0629 (' + (want === 'v' ? '\u0641\u0639\u0644' : '\u0627\u0633\u0645') + '): ' + senses[pick]));
  }
  function contextOf(para, word) {
    var parts = para.split(/(?<=[.!?\u2026])\s+/), w = word.toLowerCase();
    for (var i = 0; i < parts.length; i++) if (parts[i].toLowerCase().indexOf(w) >= 0) {
      return (i > 0 && parts[i].length < 70) ? parts[i - 1] + ' ' + parts[i] : parts[i];
    }
    return '';
  }
  function ctxSentence(word, my) {
    var sent = sentenceOf(curPara, word), nw = word.trim().split(/\s+/).length;
    if (!sent || sent.length > 400 || nw > 8 || sent.trim().length <= word.trim().length + 3) return;
    var box = el('div', 'margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,.18);font-size:14px;direction:rtl;text-align:right;line-height:1.6;', '\u2026');
    panelT.appendChild(box);
    translateText(sent).then(function (rs) {
      if (my !== trToken) return;
      if (rs.offline) { box.remove(); return; }
      box.textContent = '';
      box.appendChild(el('div', 'opacity:.85;', '\u0627\u0644\u062C\u0645\u0644\u0629 \u0643\u0627\u0645\u0644\u0629: ' + rs.text));
    }).catch(function () { box.remove(); });
  }
  function ctxSense(word, r, my) {
    if (!curPara) return;
    if (/\s/.test(word.trim())) { ctxSentence(word, my); return; }
    try { posHint(word, r); } catch (e) {}
    var sent = contextOf(curPara, word);
    if (!sent || sent.length > 400) return;
    var box = el('div', 'margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,.18);font-size:14px;direction:rtl;text-align:right;line-height:1.6;', '\u2026');
    panelT.appendChild(box);
    translateText(sent).then(function (rs) {
      if (my !== trToken) return;
      if (rs.offline) { box.remove(); return; }
      box.textContent = '';
      box.appendChild(el('div', 'opacity:.85;', rs.text));
      var senses = [r.text];
      (r.alts || []).forEach(function (a) {
        var i = a.indexOf(': ');
        if (i >= 0) a.slice(i + 2).split(/,\s*/).forEach(function (x) { if (x) senses.push(x); });
      });
      var bi = bestSense(senses, rs.text);
      if (bi >= 0) box.appendChild(el('div', 'margin-top:4px;font-weight:bold;color:#3DDC84;', '\u2713 \u0627\u0644\u0645\u0639\u0646\u0649 \u0627\u0644\u0623\u0646\u0633\u0628 \u0647\u0646\u0627: ' + senses[bi]));
    }).catch(function () { box.remove(); });
  }
  /* start translating the context sentence at the same time as the word (it is reused by ctxSense / ctxSentence) */
  function kickCtx(text) {
    if (!curPara || !navigator.onLine) return;
    var multi = /\s/.test(text.trim()), sent = multi ? sentenceOf(curPara, text) : contextOf(curPara, text);
    if (!sent || sent.length > 400) return;
    if (multi && (text.trim().split(/\s+/).length > 8 || sent.trim().length <= text.trim().length + 3)) return;
    translateText(sent).catch(function () {});
  }
  function runTranslate(text) {
    if (!prefs.translate || !text) return;
    var my = ++trToken;
    lastLookup = Date.now();
    ctxPara = curPara || '';
    panelT.style.display = 'block';
    panelT.textContent = 'Translating…';
    var t = text.slice(0, MAX_SELECT);
    var single = t.trim().split(/\s+/).length === 1, done = false;
    try { kickCtx(t); } catch (e) {}
    function paint(r, tentative) {
      panelT.textContent = '';
      panelT.appendChild(el('div', 'font-size:16px;line-height:1.6;', r.text));
      (r.alts || []).forEach(function (a) { panelT.appendChild(el('div', 'font-size:13px;opacity:.75;margin-top:4px;', a)); });
      if (tentative) panelT.appendChild(el('div', 'font-size:11px;opacity:.6;margin-top:4px;direction:ltr;text-align:left;', '\u23F3 getting a more accurate translation…'));
    }
    /* single word: show the offline dictionary answer instantly while the accurate online one loads */
    if (single && prefs.wordOnline && !trCache[t] && !tm[t]) {
      offTranslate(t).then(function (r) { if (!done && my === trToken) paint(r, true); }, function () {});
    }
    translateText(t).then(function (r) {
      done = true;
      if (my !== trToken) return;
      paint(r, false);
      ctxSense(text, r, my);
    }).catch(function (e) {
      done = true;
      if (my !== trToken) return;
      panelT.textContent = 'Not in the built-in dictionary and no internet (' + ((e && e.message) || 'error') + ')';
    });
  }
  function hideBar() {
    if (bar) { bar.style.display = 'none'; pickBox.style.display = 'none'; }
    try { CSS.highlights.delete('lnr-sel'); } catch (e) {}
    curRange = null; curTargets = [];
    try { window.speechSynthesis.cancel(); } catch (e) {}
    if (spokeApp) { spokeApp = false; try { window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'stop-speak' })); } catch (e) {} }
    lockNow(1000);
    trToken++;
  }
  function clearSel() {
    function once() {
      try { var s = window.getSelection(); if (s) { s.removeAllRanges(); if (s.empty) s.empty(); } } catch (e) {}
      try { var a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); } catch (e) {}
    }
    once();
    /* Android keeps the floating Copy / Share / Select all toolbar after removeAllRanges():
       briefly making everything non-selectable forces it to close */
    try {
      var k = document.createElement('style');
      k.textContent = '*{-webkit-user-select:none !important;user-select:none !important;-webkit-touch-callout:none !important}';
      (document.head || document.documentElement).appendChild(k);
      setTimeout(once, 30);
      setTimeout(function () { try { k.remove(); } catch (e) {} once(); }, 200);
      setTimeout(once, 450);
    } catch (e) {}
  }
  function finish(msg) {
    saveAll(); buildRe(); clearSel(); curText = ''; hideBar(); run(true);
    banner(msg, '#067');
  }
  function applyCategory(kind) {
    if (!curTerm) return;
    user.terms[curTerm] = kind;
    delete user.block[curTerm.toLowerCase()];
    finish('Saved: ' + curTerm);
  }
  function applyCustom(hex) {
    var t = edgeTrim(curText);
    if (!t) return;
    if (t.length > 300) { banner('Sentence is too long (limit 300 characters)', '#c60'); return; }
    if (Object.keys(user.custom).length >= 400) { banner('Reached the maximum number of custom colorings', '#c60'); return; }
    user.custom[t] = hex;
    finish('Colored: ' + t.slice(0, 30));
  }
  function containsRange(e, r) { return e.contains(r.startContainer) && e.contains(r.endContainer); }
  function fullySelected(e, r) {
    try {
      var rr = document.createRange(); rr.selectNode(e);
      return r.compareBoundaryPoints(Range.START_TO_START, rr) <= 0 && r.compareBoundaryPoints(Range.END_TO_END, rr) >= 0;
    } catch (x) { return false; }
  }
  /* which colored elements does this range point at? (null range = none) */
  function pickTargets(r) {
    if (!r) return [];
    var els = document.querySelectorAll('.nh,.lnr-cust'), hit = [], i;
    for (i = 0; i < els.length; i++) {
      var ok = false;
      try { ok = inContent(els[i]) && r.intersectsNode(els[i]); } catch (x) {}
      if (ok) hit.push(els[i]);
    }
    var customs = hit.filter(function (e) { return e.classList.contains('lnr-cust'); });
    var names = hit.filter(function (e) { return e.classList.contains('nh'); });
    var innerN = names.filter(function (n) { return containsRange(n, r); });
    var innerC = customs.filter(function (c) { return containsRange(c, r); });
    if (innerN.length) return [innerN[innerN.length - 1]];
    if (innerC.length) return [innerC[innerC.length - 1]];
    return hit.filter(function (e) {
      if (!e.classList.contains('nh')) return true;
      var cu = e.closest('.lnr-cust');
      return !(cu && customs.indexOf(cu) >= 0 && fullySelected(cu, r));
    });
  }
  function removeColors() {
    var sel = window.getSelection();
    var r = (sel && sel.rangeCount && !sel.isCollapsed) ? sel.getRangeAt(0) : curRange;
    var items = [], seenT = {};
    function add(t, custom) { var k = (custom ? 'c:' : 'n:') + t.toLowerCase(); if (!t || seenT[k]) return; seenT[k] = 1; items.push({ t: t, custom: custom }); }
    function fromEls(list) { list.forEach(function (e) { add(e.getAttribute('data-t') || e.textContent, e.classList.contains('lnr-cust')); }); }
    /* 1) the live range, 2) the colored words captured when the bar opened (the page may have been re-scanned since) */
    try { fromEls(pickTargets(r)); } catch (x) {}
    if (!items.length) fromEls(curTargets.filter(function (e) { return e && e.isConnected; }));
    /* 3) by the text itself */
    if (!items.length && curText) {
      var want = [curText, curTerm, edgeTrim(curText)].filter(Boolean).map(function (x) { return x.toLowerCase(); });
      Array.prototype.forEach.call(document.querySelectorAll('.nh,.lnr-cust'), function (e) {
        if (inContent(e) && want.indexOf((e.getAttribute('data-t') || e.textContent).toLowerCase()) >= 0) fromEls([e]);
      });
      if (!items.length) {
        var et = edgeTrim(curText);
        if (et && user.custom[et]) add(et, true);
        else if (curTerm) add(curTerm, false);
      }
    }
    if (!items.length) { banner('No color here', '#c60'); return; }
    items.forEach(function (it) {
      var t = it.t;
      if (it.custom) delete user.custom[t];
      else { user.block[t.toLowerCase()] = 1; delete user.terms[t]; delete learned[t]; }
    });
    finish('Color removed (' + items.length + ')');
  }
  function doDelete() {
    if (!curText) return;
    if (!delArmed) {
      delArmed = true; delBtn.textContent = 'Sure? Tap again';
      setTimeout(function () { delArmed = false; if (delBtn) delBtn.textContent = '🗑 Delete text'; }, 3000);
      return;
    }
    delArmed = false; delBtn.textContent = '🗑 Delete text';
    if (user.del.indexOf(curText) < 0 && user.del.length < 300) user.del.push(curText);
    editsVer++;
    finish('Text deleted from all chapters');
  }
  function doReplace(to) {
    if (!curText) return;
    if (user.rep.length >= 300) { banner('Reached the maximum number of replacements', '#c60'); return; }
    user.rep.push([curText, to]);
    editsVer++;
    finish('Replaced: ' + curText.slice(0, 24));
  }
  /* ---- Listen to the English word / paragraph (like Google Translate) ---- */
  var ttsVoice = null, ttsInfo = '', spokeApp = false, lastSpeak = null, ownSpeak = false;
  function pickVoice() {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      var en = vs.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
      var loc = en.filter(function (v) { return v.localService; });
      ttsVoice = loc.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] || loc[0] || null;
      ttsInfo = 'voices ' + vs.length + ', English ' + en.length + ', offline ' + loc.length;
    } catch (e) { ttsInfo = 'speechSynthesis unavailable'; }
  }
  function ttsFail() {
    pickVoice();
    banner('No English voice (' + ttsInfo + (navigator.onLine === false ? ', offline' : '') + ')', '#c00');
  }
  /* online: Google's voice as an audio file */
  function speakOnline(text, onFail) {
    try {
      var a = new Audio('https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=en&q=' + encodeURIComponent(text));
      var failed = false;
      function bad() { if (failed) return; failed = true; onFail(); }
      a.onerror = bad;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(bad);
    } catch (e) { onFail(); }
  }
  /* offline: the app's own TTS. If the app has already sent a 'speak' message (you started its reader TTS once), its exact format is copied. */
  function speakApp(text) {
    if (prefs.ttsApp && window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
      try {
        var T = null;
        try { T = eval('typeof tts !== "undefined" ? tts : null'); } catch (e) {}
        if (T && typeof T.next === 'function' && !T.reading) {
          var on = T.next;
          T.next = function () { T.next = on; };
          setTimeout(function () { if (T.next !== on) T.next = on; }, 6000 + text.length * 120);
        }
        var msg = lastSpeak ? JSON.parse(JSON.stringify(lastSpeak)) : { type: 'speak', data: text };
        if (lastSpeak) {
          var fk = ['data', 'text', 'content', 'message'].filter(function (k) { return typeof msg[k] === 'string'; })[0];
          msg[fk || 'data'] = text;
        }
        ownSpeak = true;
        try { window.ReactNativeWebView.postMessage(JSON.stringify(msg)); } finally { ownSpeak = false; }
        spokeApp = true;
        if (DEBUG) banner('speak -> app (' + Object.keys(msg).join(',') + (lastSpeak ? ', learned' : '') + ')', '#067');
        return;
      } catch (e) {}
    }
    try {
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        var ss = window.speechSynthesis, started = false;
        ss.cancel(); pickVoice();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.9;
        if (ttsVoice) u.voice = ttsVoice;
        u.onstart = function () { started = true; };
        u.onerror = function (ev) { if (!ev || (ev.error !== 'canceled' && ev.error !== 'interrupted')) ttsFail(); };
        ss.speak(u);
        setTimeout(function () { if (!started && !ss.speaking) { try { ss.cancel(); } catch (e) {} ttsFail(); } }, 1500);
        return;
      }
    } catch (e) {}
    ttsFail();
  }
  function speak(text) {
    text = (text || '').replace(/\s+/g, ' ').trim().slice(0, 400);
    if (!/[A-Za-z]/.test(text)) { banner('Select English text first', '#c60'); return; }
    if (navigator.onLine === false) speakApp(text);
    else speakOnline(text, function () { speakApp(text); });
  }
  try { window.speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
  function mkBtn(label, bg, fg, fn) {
    var b = el('button', 'margin:2px;padding:8px 12px;border:0;border-radius:8px;font:13px sans-serif;color:' + (fg || '#000') + ';background:' + bg + ';', label);
    b.addEventListener('click', function (e) { e.preventDefault(); fn(); });
    return b;
  }
  function renderPalette() {
    palRow.textContent = '';
    user.palette.forEach(function (item) {
      var hex = palHex(item), nm = palName(item);
      var s = nm
        ? el('button', 'height:30px;border-radius:15px;border:2px solid rgba(255,255,255,.5);margin:3px;padding:0 10px;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;background:' + hex + ';color:' + (hexToHsl(hex)[2] > 60 ? '#000' : '#fff') + ';', nm)
        : el('button', 'width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.5);margin:3px;background:' + hex + ';');
      s.addEventListener('click', function (e) { e.preventDefault(); applyCustom(hex); });
      palRow.appendChild(s);
    });
    palRow.appendChild(mkBtn('＋ New color', '#E8EAED', '#000', function () {
      if (pickBox.style.display === 'block') { pickBox.style.display = 'none'; return; }
      pickBox.textContent = '';
      pickBox.appendChild(colorPicker('#4DA3FF', 'Color the text with it', function (hex, name) {
        palAdd(hex, name);
        applyCustom(hex);
        renderPalette();
      }, true));
      pickBox.style.display = 'block';
    }));
    palRow.appendChild(mkBtn('✕ Remove color', '#FF8A80', '#000', removeColors));
  }
  function setBarTab(t) {
    barTab = t; barCollapsed = false;
    secTr.style.display = t === 'tr' ? 'block' : 'none';
    secCol.style.display = t === 'col' ? 'block' : 'none';
    secEdit.style.display = t === 'edit' ? 'block' : 'none';
    bodyWrap.style.display = 'block';
    [['tr', 'Translate'], ['col', 'Color'], ['edit', 'Edit']].forEach(function (x) {
      tabBtn2[x[0]].style.background = x[0] === t ? '#4DA3FF' : '#444';
      tabBtn2[x[0]].style.color = x[0] === t ? '#000' : '#fff';
    });
    if (t === 'tr' && prefs.translate && curText && panelT.style.display === 'none') runTranslate(curText);
  }
  function buildBar() {
    bar = ui(el('div', 'position:fixed;left:8px;right:8px;z-index:99998;display:none;background:rgba(28,28,32,.97);border-radius:12px;padding:8px;box-shadow:0 2px 12px rgba(0,0,0,.7);font:13px sans-serif;color:#fff;text-align:center;max-height:46vh;overflow:auto;-webkit-user-select:none;user-select:none;'));
    var head = el('div', 'display:flex;align-items:center;gap:6px;margin-bottom:6px;');
    barLabel = el('div', 'flex:1;opacity:.7;font-size:12px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;direction:ltr;text-align:left;');
    function sq(label, fn) { var x = el('button', 'border:0;border-radius:8px;padding:6px 11px;background:#444;color:#fff;font:14px sans-serif;', label); x.addEventListener('click', function (e) { e.preventDefault(); fn(); }); return x; }
    head.appendChild(barLabel);
    head.appendChild(sq('🔊', function () { speak(curText); }));
    head.appendChild(sq('⇅', function () { barFlip = !barFlip; placeBar(); }));
    head.appendChild(sq('▾', function () { barCollapsed = !barCollapsed; bodyWrap.style.display = barCollapsed ? 'none' : 'block'; }));
    head.appendChild(sq('✕', function () { clearSel(); curText = ''; hideBar(); }));
    bar.appendChild(head);
    var tabs = el('div', 'display:flex;gap:6px;margin-bottom:6px;');
    [['tr', '🌐 Translate'], ['col', '🎨 Color'], ['edit', '✏️ Edit']].forEach(function (x) {
      var t = el('button', 'flex:1;border:0;border-radius:10px;padding:9px 4px;font:14px sans-serif;', x[1]);
      t.addEventListener('click', function (e) { e.preventDefault(); setBarTab(x[0]); });
      tabBtn2[x[0]] = t; tabs.appendChild(t);
    });
    bar.appendChild(tabs);
    bodyWrap = el('div', '');
    bar.appendChild(bodyWrap);
    /* --- Translation --- */
    secTr = el('div', '');
    panelT = el('div', 'display:none;direction:ltr;text-align:left;background:rgba(255,255,255,.08);border-radius:8px;padding:8px;margin-bottom:6px;max-height:26vh;overflow:auto;');
    secTr.appendChild(panelT);
    trBtn = mkBtn('🌐 Translate', '#E8EAED', '#000', function () { runTranslate(curText); });
    trParaBtn = mkBtn('¶ Whole paragraph', '#E8EAED', '#000', function () { if (curPara) runTranslate(curPara); });
    secTr.appendChild(trBtn); secTr.appendChild(trParaBtn);
    secTr.appendChild(mkBtn('🔊 Listen', '#E8EAED', '#000', function () { speak(curText); }));
    secTr.appendChild(mkBtn('🔊 Paragraph', '#E8EAED', '#000', function () { speak(curPara); }));
    bodyWrap.appendChild(secTr);
    /* --- Color --- */
    secCol = el('div', '');
    catRow = el('div', '');
    CATS.forEach(function (c) { catRow.appendChild(mkBtn(c[1], colorOf(c[0]), '#000', function () { applyCategory(c[0]); })); });
    secCol.appendChild(catRow);
    palRow = el('div', 'margin-top:4px;');
    secCol.appendChild(palRow);
    pickBox = el('div', 'display:none;text-align:left;');
    secCol.appendChild(pickBox);
    bodyWrap.appendChild(secCol);
    /* --- Edit (delete + replace) --- */
    secEdit = el('div', '');
    delBtn = mkBtn('🗑 Delete text from all chapters', '#E8EAED', '#000', doDelete);
    secEdit.appendChild(delBtn);
    editRow = el('div', 'margin:6px 0;');
    editInp = document.createElement('input');
    editInp.type = 'text'; editInp.placeholder = 'Type the replacement and press Apply…';
    editInp.style.cssText = 'width:58%;padding:8px;border-radius:8px;border:0;background:#333;color:#fff;font:14px sans-serif;';
    editRow.appendChild(editInp);
    editRow.appendChild(mkBtn('✎ Replace', '#3DDC84', '#000', function () { doReplace(editInp.value); }));
    secEdit.appendChild(editRow);
    secEdit.appendChild(el('div', 'opacity:.55;font-size:11px;padding:2px;', 'Applies to all chapters (you can undo it from the ⚙ panel → Dictionary)'));
    bodyWrap.appendChild(secEdit);
    ['touchstart', 'mousedown'].forEach(function (ev) { bar.addEventListener(ev, function (e) { barTouched = Date.now(); e.stopPropagation(); }); });
    ['touchend', 'mouseup', 'click'].forEach(function (ev) { bar.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(bar);
    setBarTab('tr');
  }
  function placeBar() {
    var top = false, p = prefs.barPos;
    if (p === 1) top = true;
    else if (p === 0) {
      try { var s0 = window.getSelection(), rc = ((s0 && s0.rangeCount && !s0.isCollapsed) ? s0.getRangeAt(0) : curRange).getBoundingClientRect(); top = (rc.top + rc.bottom) / 2 > window.innerHeight * 0.5; } catch (e) {}
    }
    if (barFlip) top = !top;
    if (top) { bar.style.top = '44px'; bar.style.bottom = 'auto'; } else { bar.style.bottom = '64px'; bar.style.top = 'auto'; }
  }
  function showBar(changed) {
    if (!bar) buildBar();
    barLabel.textContent = '«' + curText + '»';
    trBtn.style.display = trParaBtn.style.display = prefs.translate ? '' : 'none';
    catRow.style.display = curTerm ? 'block' : 'none';
    renderPalette();
    placeBar();
    var was = bar.style.display === 'block';
    bar.style.display = 'block';
    if (changed || !was) {
      panelT.style.display = 'none'; pickBox.style.display = 'none';
      if (!was) barFlip = false;
      setBarTab('tr');
      placeBar();
      if (prefs.translate && prefs.auto) runTranslate(curText);
    }
    scanAppPopup(); setTimeout(scanAppPopup, 250); setTimeout(scanAppPopup, 700);
    if (prefs.hideTb) hideNativeTb(0);
    if (prefs.lockBars) lockNow(1500);
  }
  function paragraphText(sel) {
    try {
      var n = sel.getRangeAt(0).commonAncestorContainer;
      if (n.nodeType === 3) n = n.parentNode;
      while (n && n !== document.body && !/^(P|DIV|LI|H[1-6]|BLOCKQUOTE)$/.test(n.nodeName)) n = n.parentNode;
      return (n && n !== document.body) ? n.textContent.replace(/[\s\u00A0]+/g, ' ').trim() : '';
    } catch (e) { return ''; }
  }
  function onSel() {
    var sel = window.getSelection(), raw = '', inRoot = false;
    if (sel && sel.rangeCount) { raw = sel.toString(); inRoot = inContent(sel.getRangeAt(0).commonAncestorContainer); }
    var full = raw.replace(/[\s\u00A0]+/g, ' ').trim();
    if (inRoot && full.length >= 2 && full.length <= MAX_SELECT) {
      var now = Date.now();
      var active = tDown || (tStart.t > 0 && tEnd >= tStart.t && now - tEnd < 2500);
      var heldFor = (tDown ? now : tEnd) - tStart.t;
      if (prefs.hold > 420 && active && !forceShow && heldFor < prefs.hold) {
        if (tDown) { clearTimeout(holdT); holdT = setTimeout(onSel, prefs.hold - heldFor + 30); }
        return;
      }
      forceShow = false;
      var changed = full !== curText;
      curText = full;
      curPara = paragraphText(sel);
      try { curRange = sel.getRangeAt(0).cloneRange(); } catch (e) { curRange = null; }
      try { curTargets = pickTargets(curRange); } catch (e) { curTargets = []; }
      var term = cleanTerm(raw);
      curTerm = (term.length >= 2 && term.length <= 40 && term.split(' ').length <= 4) ? term : '';
      showBar(changed);
    } else if (prefs.hideTb && barOpen() && (!sel || !sel.rangeCount || sel.isCollapsed || Date.now() < keepBarUntil)) {
      /* the native selection was cleared on purpose: keep our bar */
    } else if (Date.now() - barTouched > 1500) { curText = ''; hideBar(); }
  }
  function selectWordAt(x, y) {
    try {
      var r = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
      if (!r || r.startContainer.nodeType !== 3 || !inContent(r.startContainer)) return;
      var node = r.startContainer, txt = node.nodeValue, a = r.startOffset, b = a;
      var wr = new RegExp('[' + AL + '0-9\'’-]', UNI ? 'u' : '');
      while (a > 0 && wr.test(txt.charAt(a - 1))) a--;
      while (b < txt.length && wr.test(txt.charAt(b))) b++;
      if (a === b) return;
      var rg = document.createRange(); rg.setStart(node, a); rg.setEnd(node, b);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(rg);
      forceShow = true;
      clearTimeout(selTimer); setTimeout(onSel, 0);
    } catch (e) {}
  }
  document.addEventListener('selectionchange', function () { clearTimeout(selTimer); selTimer = setTimeout(onSel, 250); });
  var tScroll = '';
  function scrollPos() {
    try { var se = document.scrollingElement || document.documentElement || document.body; return (se.scrollTop || 0) + '|' + (se.scrollLeft || 0) + '|' + (window.pageYOffset || 0); } catch (e) { return ''; }
  }
  document.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length > 1) { tDown = false; moved = true; clearTimeout(ownT); return; }   // pinch / two fingers: never a long-press
    if (!e.touches || e.touches.length !== 1 || !inContent(e.target)) return;
    var t = e.touches[0];
    tDown = true; moved = false; tStart = { t: Date.now(), x: t.clientX, y: t.clientY }; tScroll = scrollPos();
    clearTimeout(ownT);
    try { if (prefs.translate) warmNet(); } catch (x) {}
    /* the word is selected only if the finger did not move AND the page did not scroll while holding */
    if (prefs.hold <= 420) ownT = setTimeout(function () { if (tDown && !moved && scrollPos() === tScroll) selectWordAt(tStart.x, tStart.y); }, prefs.hold);
  }, { passive: true, capture: true });
  document.addEventListener('touchmove', function (e) {
    if (!tDown || !e.touches || !e.touches.length) return;
    var t = e.touches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y;
    if (dx * dx + dy * dy > 64) { moved = true; clearTimeout(ownT); }   // more than ~8px = a drag / scroll, not a hold
  }, { passive: true, capture: true });
  /* any scroll (in the page or in an inner container) while the finger is down cancels the long-press */
  window.addEventListener('scroll', function () {
    if (tDown && Date.now() - tStart.t > 80) { moved = true; clearTimeout(ownT); }
  }, { passive: true, capture: true });
  ['touchend', 'touchcancel'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (tDown) { tDown = false; tEnd = Date.now(); if (selActive() || barOpen()) lockNow(1200); } clearTimeout(ownT); }, { passive: true, capture: true });
  });

  /* ---- Tapping to close the selection bar must not open app menus ---- */
  var gSwallow = false, gMoved = false, gx = 0, gy = 0, swallowUntil = 0;
  function barOpen() { return bar && bar.style.display === 'block'; }
  /* a real text selection in the chapter exists (so the native toolbar may be showing, even if our bar is not yet) */
  function selActive() {
    try { var s = window.getSelection(); return !!(s && s.rangeCount && !s.isCollapsed && inContent(s.getRangeAt(0).commonAncestorContainer)); } catch (e) { return false; }
  }
  function ours(e) { return e.target && e.target.closest && e.target.closest('.lnr-ui'); }
  window.addEventListener('touchstart', function (e) {
    if (!prefs.swallow || !(barOpen() || selActive()) || ours(e) || !e.touches || e.touches.length !== 1) { gSwallow = false; return; }
    gSwallow = true; gMoved = false; gx = e.touches[0].clientX; gy = e.touches[0].clientY;
    e.stopImmediatePropagation();
  }, { capture: true, passive: true });
  window.addEventListener('touchmove', function (e) {
    if (!gSwallow || !e.touches || !e.touches.length) return;
    if (Math.abs(e.touches[0].clientX - gx) + Math.abs(e.touches[0].clientY - gy) > 10) gMoved = true;
  }, { capture: true, passive: true });
  ['touchend', 'touchcancel'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (!gSwallow) return;
      gSwallow = false;
      e.stopImmediatePropagation();
      swallowUntil = Date.now() + 600; lockNow(1200);
      if (ev === 'touchend' && !gMoved) { clearTimeout(selTimer); clearSel(); curText = ''; barTouched = 0; hideBar(); }
    }, { capture: true, passive: true });
  });
  ['click', 'mousedown', 'mouseup', 'pointerdown', 'pointerup'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (Date.now() < swallowUntil && !ours(e)) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); }
    }, true);
  });

  /* ---- Lock the app top/bottom/side bars during translation ---- */
  var lockUntil = 0, keepBarUntil = 0;
  function lockNow(ms) { lockUntil = Math.max(lockUntil || 0, Date.now() + ms); }
  function barsLocked() {
    return !!prefs.lockBars && (barOpen() || selActive() || (tDown && Date.now() - tStart.t > 250) || Date.now() < lockUntil);
  }
  /* the app toggles its bars by posting {type:'hide'} to React Native: drop that message while translating */
  (function () {
    var tries = 0;
    function install() {
      var rn = window.ReactNativeWebView;
      if (!rn) { if (tries++ < 40) setTimeout(install, 500); return; }
      if (rn.__lnrW) return;
      var orig = rn.postMessage;
      var wrapped = function (m) {
        try {
          var o = typeof m === 'string' ? JSON.parse(m) : m;
          if (o && o.type === 'hide' && barsLocked()) { if (DEBUG) banner('app bars blocked', '#555'); return; }
          if (o && o.type === 'speak' && !ownSpeak && typeof o === 'object') lastSpeak = o;
        } catch (e) {}
        return orig.apply(rn, arguments);
      };
      try { rn.postMessage = wrapped; rn.__lnrW = 1; } catch (e) {}
      if (rn.postMessage !== wrapped) {
        try { Object.defineProperty(window, 'ReactNativeWebView', { value: { postMessage: wrapped, __lnrW: 1 }, configurable: true, writable: true }); } catch (e) {}
      }
    }
    install();
  })();
  /* hide the native Copy / Share / Select all toolbar: keep a visual highlight, then clear the real selection */
  function hideNativeTb(n) {
    if (tDown && n < 30) { setTimeout(function () { hideNativeTb(n + 1); }, 150); return; }
    setTimeout(function () {
      if (!prefs.hideTb || !barOpen()) return;
      try {
        var s = window.getSelection();
        if (s && s.rangeCount && !s.isCollapsed && window.CSS && CSS.highlights && window.Highlight) {
          CSS.highlights.set('lnr-sel', new Highlight(s.getRangeAt(0).cloneRange()));
        }
      } catch (e) {}
      keepBarUntil = Date.now() + 1500;
      clearSel();
    }, 150);
  }

  /* ---- Hide the app Remove / Replace bar (if part of the page) ---- */
  function scanAppPopup() {
    if (!prefs.hidePop) return;
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = tw.nextNode())) {
      var v = n.nodeValue.trim();
      if (v.length > 12 || !/^(remove|replace)$/i.test(v)) continue;
      if (n.parentNode.closest && n.parentNode.closest('.lnr-ui,#LNReader-chapter p,.nh')) continue;
      list.push(n);
    }
    list.forEach(function (t) {
      var e = t.parentNode, found = null, i = 0;
      while (e && e !== document.body && i < 5) {
        var pos = getComputedStyle(e).position;
        if ((pos === 'fixed' || pos === 'absolute' || pos === 'sticky') && e.textContent.replace(/\s+/g, '').length <= 24) found = e;
        e = e.parentNode; i++;
      }
      if (found && !found.__lnrHid) {
        found.__lnrHid = true;
        found.style.setProperty('display', 'none', 'important');
      }
    });
  }

  /* ================= Settings panel ⚙ ================= */
  var gear = null, sheet = null, sheetBody = null, curTab = 'look', tabBtns = {}, gearAwake = false, gearT = null;
  var TABS = [['look', 'Appearance'], ['feat', 'Features'], ['colors', 'Colors'], ['chap', 'Chapter'], ['foot', 'Bar'], ['log', 'Log'], ['dict', 'Dictionary']];
  var FNAMES = { bat: 'Battery level', pct: 'Chapter progress', time: 'Clock', rt: 'Reading time' };
  var hits = [], hitIdx = -1;

  function allTextNodes() {
    var out = [], n;
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (x) {
        if (x.nodeType === 1) return x.matches(UI_SEL) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
        return x.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while ((n = tw.nextNode())) out.push(n);
    return out;
  }
  function findHits(q) {
    hits = []; hitIdx = -1;
    if (q.length < 2) return;
    var low = q.toLowerCase();
    allTextNodes().forEach(function (n) {
      var v = n.nodeValue.toLowerCase(), i = v.indexOf(low);
      while (i >= 0) { hits.push(n); i = v.indexOf(low, i + low.length); }
    });
  }
  function namesInChapter() {
    var map = {}, order = [], nh = document.querySelectorAll('b.nh:not(.lnr-soft)');
    for (var i = 0; i < nh.length; i++) {
      var t = nh[i].textContent;
      if (!map[t]) { map[t] = { t: t, n: 0, el: nh[i], color: nh[i].style.color }; order.push(map[t]); }
      map[t].n++;
    }
    order.sort(function (a, b) { return b.n - a.n; });
    return order;
  }
  function moveOrder(k, d) {
    var o = prefs.forder, i = o.indexOf(k), j = i + d;
    if (i < 0 || j < 0 || j >= o.length) return;
    o.splice(i, 1); o.splice(j, 0, k);
    savePrefs(); applyAll(); renderTab();
  }
  function recolorNow() {
    var ns = document.querySelectorAll('b.nh');
    for (var i = 0; i < ns.length; i++) ns[i].style.setProperty('color', colorOf(ns[i].getAttribute('data-c')), 'important');
  }

  function renderTab() {
    sheetBody.textContent = '';
    Object.keys(tabBtns).forEach(function (k) {
      tabBtns[k].style.background = k === curTab ? '#4DA3FF' : '#444';
      tabBtns[k].style.color = k === curTab ? '#000' : '#fff';
    });
    var b = sheetBody;
    if (!storageOK) b.appendChild(el('div', 'background:#7a2a00;border-radius:8px;padding:8px;margin-bottom:8px;font-size:12px;line-height:1.5;', 'Storage is not working on this page, so settings revert to the defaults with every chapter. Open the Dictionary tab, press "Copy my settings as code" and paste the result at the top of the code in place of PRESET and USER_PRESET to make them permanent.'));
    if (curTab === 'look') {
      b.appendChild(sliderRow('Line height', 'lh', 1.2, 2.6, 0.1, ''));
      b.appendChild(sliderRow('Paragraph spacing', 'ps', 0.2, 2, 0.1, ' em'));
      b.appendChild(sliderRow('Warm filter (eye comfort)', 'warm', 5, 60, 5, '%'));
      b.appendChild(sliderRow('Extra dimming', 'dim', 5, 70, 5, '%'));
      b.appendChild(toggleRow('Justify text', 'justify'));
      b.appendChild(toggleRow('Pure black background (AMOLED)', 'amoled'));
      b.appendChild(toggleRow('Bold names', 'bold'));
      b.appendChild(toggleRow('SoftHand font', 'font'));
      b.appendChild(el('div', 'margin-top:10px;font-weight:bold;', '⚙ icon (you can drag it with your finger)'));
      b.appendChild(segRow('Side', 'gside', [['r', 'Right'], ['l', 'Left']]));
      b.appendChild(sliderRow('Position from top', 'gy', 2, 92, 1, '%', 42));
      b.appendChild(toggleRow('Semi-hidden and transparent at the edge', 'ghide'));
    } else if (curTab === 'feat') {
      b.appendChild(toggleRow('Color names', 'colors', function () { if (prefs.colors) run(true); else { resetColors(); } }));
      b.appendChild(toggleRow('Translate selected text', 'translate'));
      b.appendChild(toggleRow('Auto-translate on selection', 'auto'));
      b.appendChild(toggleRow('Single words: online dictionary first (better quality); offline dictionary when there is no internet', 'wordOnline'));
      b.appendChild(toggleRow('Save Google translations of chapter paragraphs in the background (for offline)', 'pre', function () { if (prefs.pre) preFetch(); }));
      b.appendChild(sliderRow('Long-press duration on a word', 'hold', 150, 1500, 50, ' ms', 350));
      b.appendChild(el('div', 'opacity:.55;font-size:11px;padding:2px 2px 6px;', 'Under 420 = faster than Android. Over 600 = you must keep holding for that long'));
      b.appendChild(segRow('Selection bar position', 'barPos', [[0, 'Auto'], [1, 'Top'], [2, 'Bottom']]));
      b.appendChild(toggleRow('Tapping to close the selection bar does not open app menus', 'swallow'));
      b.appendChild(toggleRow('Hide the Remove/Replace bar of the app', 'hidePop'));
      b.appendChild(toggleRow('Speak with the app voice (offline)', 'ttsApp'));
      b.appendChild(toggleRow('Block the app top/bottom/side bars during translation', 'lockBars'));
      b.appendChild(toggleRow('Hide the Copy/Share/Select-all floating toolbar', 'hideTb'));
      b.appendChild(toggleRow('Try to hide the sidebar (if part of the page)', 'hideSide'));
      b.appendChild(el('div', 'opacity:.55;font-size:11px;padding:2px 2px 6px;', 'If the sidebar or Remove/Replace are still visible, they are part of the app UI itself and cannot be hidden by the code'));
      b.appendChild(toggleRow('Thoughts { } in italics', 'thoughts'));
      b.appendChild(toggleRow('Scene dividers ◆ ◆ ◆', 'scene'));
      b.appendChild(toggleRow('System messages [ ] in a frame', 'sys'));
      b.appendChild(toggleRow('Hide ads and site lines', 'junk'));
      b.appendChild(toggleRow('Hide first/last chapter lines (follow me…)', 'junkEdge', function () { run(false); renderTab(); }));
      b.appendChild(toggleRow('Reading time line', 'meta'));
      b.appendChild(toggleRow('18+ rating in the chapter line', 'rate', function () { run(false); }));
      var hid = document.querySelectorAll('p.lnr-junk');
      b.appendChild(el('div', 'margin-top:8px;opacity:.7;font-size:12px;', 'Hidden on page: ' + hid.length + (hid.length ? ' (press Restore if hidden by mistake)' : '')));
      for (var hI = 0; hI < Math.min(6, hid.length); hI++) (function (p) {
        var t = p.textContent.replace(/[\s\u00A0]+/g, ' ').trim();
        var r = row(t.slice(0, 70));
        r.firstChild.style.fontSize = '12px'; r.firstChild.style.opacity = '.8';
        r.appendChild(pill('Restore', '#4DA3FF', '#000', function () { user.keep[t] = 1; saveAll(); run(false); renderTab(); }));
        b.appendChild(r);
      })(hid[hI]);
    } else if (curTab === 'colors') {
      CATS.forEach(function (c) {
        var r = row(c[1]);
        r.appendChild(el('span', 'display:inline-block;width:34px;height:20px;border-radius:6px;border:1px solid #888;background:' + colorOf(c[0]) + ';'));
        var holder = el('div', 'display:none;');
        r.appendChild(pill('Change', '#444', '#fff', function () {
          if (holder.style.display === 'block') { holder.style.display = 'none'; return; }
          holder.textContent = '';
          holder.appendChild(colorPicker(colorOf(c[0]), 'Apply', function (hex) {
            prefs.cols[c[0]] = hex; savePrefs(); recolorNow(); renderTab();
          }));
          holder.style.display = 'block';
        }));
        r.appendChild(pill('↺', '#444', '#fff', function () { delete prefs.cols[c[0]]; savePrefs(); recolorNow(); renderTab(); }));
        b.appendChild(r); b.appendChild(holder);
      });
      b.appendChild(toggleRow('Color emotions and emotional expressions', 'emo', function () { run(true); }));
      b.appendChild(toggleRow('Color sensitive words (18+)', 'sex', function () { run(true); }));
      b.appendChild(el('div', 'margin-top:10px;font-weight:bold;', 'My custom colors (shown in the selection bar)'));
      var pal = el('div', 'padding:6px 0;');
      user.palette.forEach(function (item, i) {
        var hex = palHex(item), r = el('div', 'display:flex;align-items:center;gap:6px;margin:4px 0;');
        r.appendChild(el('div', 'width:26px;height:26px;border-radius:50%;flex:none;border:2px solid rgba(255,255,255,.5);background:' + hex + ';'));
        var ni = document.createElement('input');
        ni.type = 'text'; ni.value = palName(item); ni.placeholder = 'Name (optional)'; ni.maxLength = 24;
        ni.style.cssText = 'flex:1;min-width:0;box-sizing:border-box;padding:6px 8px;border-radius:8px;border:0;background:#333;color:#fff;font:13px sans-serif;';
        ni.addEventListener('change', function () {
          var nv = ni.value.replace(/\s+/g, ' ').trim().slice(0, 24);
          user.palette[i] = nv ? { c: hex, n: nv } : hex; saveAll();
        });
        r.appendChild(ni);
        var del = el('button', 'flex:none;border:0;border-radius:8px;padding:6px 10px;background:#FF8A80;color:#000;font-size:12px;', '✕');
        del.addEventListener('click', function () { user.palette.splice(i, 1); saveAll(); renderTab(); });
        r.appendChild(del);
        pal.appendChild(r);
      });
      b.appendChild(pal);
      var addBox = el('div', '');
      b.appendChild(addBox);
      b.appendChild(pill('＋ New color in the list', '#4DA3FF', '#000', function () {
        addBox.textContent = '';
        addBox.appendChild(colorPicker('#FF6B6B', 'Add', function (hex, name) {
          palAdd(hex, name); renderTab();
        }, true));
      }));
    } else if (curTab === 'chap') {
      var inp = document.createElement('input');
      inp.type = 'text'; inp.placeholder = 'Search the chapter…';
      inp.style.cssText = 'width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:0;background:#333;color:#fff;font:14px sans-serif;margin:6px 0;';
      var info = el('div', 'font-size:12px;opacity:.75;margin-bottom:4px;', '');
      var nav = el('div', '');
      var step = function (d) {
        if (!hits.length) return;
        hitIdx = (hitIdx + d + hits.length) % hits.length;
        info.textContent = (hitIdx + 1) + ' / ' + hits.length;
        jumpTo(hits[hitIdx]);
      };
      nav.appendChild(pill('◀ Previous', '#444', '#fff', function () { step(-1); }));
      nav.appendChild(pill('Next ▶', '#4DA3FF', '#000', function () { step(1); }));
      var st = null;
      inp.addEventListener('input', function () {
        clearTimeout(st);
        st = setTimeout(function () {
          findHits(inp.value.trim());
          info.textContent = hits.length ? hits.length + ' results' : (inp.value.trim().length > 1 ? 'No results' : '');
          if (hits.length) step(1);
        }, 300);
      });
      b.appendChild(inp); b.appendChild(info); b.appendChild(nav);
      b.appendChild(el('div', 'margin-top:10px;font-weight:bold;', 'Names on the page (tap to jump)'));
      var list = namesInChapter();
      if (!list.length) b.appendChild(el('div', 'opacity:.6;padding:6px 0;', 'No colored names'));
      list.forEach(function (x) {
        var r = row('');
        r.firstChild.textContent = x.t; r.firstChild.style.color = x.color; r.firstChild.style.fontWeight = 'bold';
        r.appendChild(el('span', 'opacity:.7;font-size:12px;', '×' + x.n));
        r.addEventListener('click', function () { jumpTo(x.el); });
        b.appendChild(r);
      });
    } else if (curTab === 'foot') {
      updateFooter();
      b.appendChild(el('div', 'padding:6px 2px;opacity:.75;font-size:12px;direction:ltr;', 'Detected: ' + ftInfo));
      b.appendChild(segRow('Clock format', 'f12', [[0, '24-hour'], [1, 'AM / PM'], [2, 'Arabic AM / PM']]));
      b.appendChild(toggleRow('Reading time icon ⏱ in the bar', 'frt'));
      b.appendChild(el('div', 'margin-top:8px;font-weight:bold;', 'Item order (applies when customization is on)'));
      prefs.forder.forEach(function (k, i) {
        var r = row((i + 1) + '. ' + FNAMES[k]);
        r.appendChild(pill('▲', '#444', '#fff', function () { moveOrder(k, -1); }));
        r.appendChild(pill('▼', '#444', '#fff', function () { moveOrder(k, 1); }));
        b.appendChild(r);
      });
      b.appendChild(toggleRow('Customize bar appearance (turn on for the options below to work)', 'fcustom'));
      b.appendChild(sliderRow('Font size', 'fsz', 9, 24, 1, 'px', 13));
      b.appendChild(sliderRow('Frame background transparency', 'fbg', 0, 100, 5, '%', 35));
      b.appendChild(sliderRow('Whole bar visibility', 'fop', 0, 100, 5, '%', 100));
      b.appendChild(sliderRow('Text visibility', 'ftx', 0, 100, 5, '%', 100));
      b.appendChild(sliderRow('Distance from edge', 'fbot', 0, 140, 2, 'px', 0));
      b.appendChild(sliderRow('Side margin (frame width)', 'fside', 0, 90, 2, 'px', 0));
      b.appendChild(sliderRow('Spacing between items', 'fgap', 4, 40, 1, 'px', 6));
      b.appendChild(sliderRow('Frame height', 'fpad', 0, 20, 1, 'px', 4));
      b.appendChild(sliderRow('Corner radius', 'frad', 0, 30, 1, 'px', 10));
      b.appendChild(segRow('Frame color', 'fcol', [[0, 'Black'], [1, 'Gray'], [2, 'White']]));
      b.appendChild(segRow('Item distribution', 'fjust', [[0, 'Spread'], [1, 'Center'], [2, 'Start'], [3, 'End'], [4, 'Around']]));
      b.appendChild(pill('Compact bar preset', '#FFD93D', '#000', function () { prefs.fjust = 1; prefs.fgap = 4; prefs.fsz = 11; prefs.fpad = 2; prefs.fcustom = true; savePrefs(); applyAll(); renderTab(); }));
      b.appendChild(toggleRow('Bar at top of screen', 'ftop'));
      b.appendChild(toggleRow('Hide clock', 'fhtime'));
      b.appendChild(toggleRow('Hide battery percentage', 'fhbat'));
      b.appendChild(toggleRow('Show chapter completion percentage (\uD83D\uDCD6)', 'fcp'));
      b.appendChild(toggleRow('Hide chapter percentage', 'fhpct'));
      b.appendChild(toggleRow('Hide the whole bar', 'fhide'));
    } else if (curTab === 'log') {
      var ks = Object.keys(logd).sort(function (a, c) { return (logd[c].d || 0) - (logd[a].d || 0); });
      var total = 0;
      ks.forEach(function (k) { total += logd[k].t || 0; });
      b.appendChild(el('div', 'padding:6px 2px;opacity:.8;font-size:13px;', 'Logged chapters: ' + ks.length + '  •  Total reading time: ' + fmtDur(total)));
      b.appendChild(el('div', 'padding:0 2px 6px;opacity:.55;font-size:11px;', 'The rating is computed from sensitive words in the chapter (an estimate, not 100% accurate)'));
      ks.slice(0, 60).forEach(function (k) {
        var e = logd[k], r = row((e.nv ? e.nv + ' — ' : '') + (e.n || k));
        r.firstChild.style.fontSize = '12px';
        if (e.lv) r.appendChild(el('span', 'font-size:11px;font-weight:bold;color:' + LV_COLORS[e.lv] + ';', '🔞' + e.lv));
        r.appendChild(el('span', 'opacity:.8;font-size:12px;min-width:48px;text-align:left;', '⏱ ' + fmtDur(e.t || 0)));
        b.appendChild(r);
      });
      var armed = null;
      var clr = pill('Clear log', '#B33', '#fff', function () {
        if (armed !== clr) { armed = clr; clr.textContent = 'Sure? Tap again'; setTimeout(function () { armed = null; clr.textContent = 'Clear log'; }, 3000); return; }
        logd = {}; logDirty = true; saveLog(); renderTab();
      });
      b.appendChild(clr);
    } else {
      var nU = Object.keys(user.terms).length, nB = Object.keys(user.block).length, nL = Object.keys(learned).length, nC = Object.keys(user.custom).length;
      b.appendChild(el('div', 'padding:6px 2px;opacity:.8;font-size:13px;', 'Learned: ' + nL + ' • Names added: ' + nU + ' • Custom colors: ' + nC + ' • Removed: ' + nB + ' • Storage: ' + (storageOK ? 'working' : 'not working')));
      var ta = document.createElement('textarea');
      ta.style.cssText = 'width:100%;box-sizing:border-box;height:80px;background:#333;color:#fff;border:0;border-radius:8px;padding:6px;font:12px monospace;direction:ltr;';
      ta.placeholder = 'The dictionary will appear here after "Copy" — or paste a saved dictionary and press Import';
      b.appendChild(ta);
      var bt = el('div', '');
      bt.appendChild(pill('Copy dictionary', '#4DA3FF', '#000', function () {
        var str = JSON.stringify({ v: 2, user: user, learned: learned });
        ta.value = str;
        copyText(str, function (ok) { banner(ok ? 'Copied' : 'Copy it manually from the box', ok ? '#067' : '#c60'); });
      }));
      bt.appendChild(pill('Copy my settings as code', '#FFD93D', '#000', function () {
        var diff = {};
        Object.keys(prefs).forEach(function (k) { if (JSON.stringify(prefs[k]) !== JSON.stringify(DEFAULTS[k])) diff[k] = prefs[k]; });
        var us = { terms: user.terms, block: user.block, custom: user.custom, keep: user.keep, rep: user.rep, del: user.del, palette: user.palette };
        var code = 'var PRESET = ' + JSON.stringify(diff) + ';\nvar USER_PRESET = ' + JSON.stringify(us) + ';';
        ta.value = code;
        copyText(code, function (ok) { banner(ok ? 'Copied — paste it in place of the PRESET and USER_PRESET lines at the top of the code' : 'Copy it manually from the box', ok ? '#067' : '#c60'); });
      }));
      bt.appendChild(pill('\uD83D\uDCBE Save settings now', '#FFD93D', '#000', function () { snapSave(); renderTab(); }));
      bt.appendChild(pill('\u21A9 Back one step', '#FF9F43', '#000', function () { snapBack(); renderTab(); }));
      bt.appendChild(pill('Import', '#3DDC84', '#000', function () {
        try {
          snapAdd('before import');
          var d = JSON.parse(ta.value), k;
          var u = d.user || {};
          ['terms', 'block', 'custom', 'keep'].forEach(function (f) { if (u[f]) for (k in u[f]) user[f][k] = u[f][k]; });
          (u.rep || []).forEach(function (x) { if (!user.rep.some(function (y) { return y[0] === x[0] && y[1] === x[1]; })) user.rep.push(x); });
          (u.del || []).forEach(function (x) { if (user.del.indexOf(x) < 0) user.del.push(x); });
          (u.palette || []).forEach(function (x) { if (palIndex(palHex(x)) < 0) user.palette.push(x); else if (palName(x)) palAdd(palHex(x), palName(x)); });
          if (d.learned) for (k in d.learned) learned[k] = d.learned[k];
          editsVer++; saveAll(); buildRe(); run(true);
          banner('Import complete', '#067'); renderTab();
        } catch (e) { banner('Invalid JSON', '#c00'); }
      }));
      bt.appendChild(pill('Import offline dictionary file', '#C77DFF', '#000', function () {
        var inp = document.createElement('input');
        inp.type = 'file'; inp.accept = '*/*';
        inp.onchange = function () {
          var f = inp.files && inp.files[0];
          if (!f) return;
          banner('Reading file…', '#067');
          offReadFile(f).then(offInstall).then(function (n) { banner('Offline dictionary loaded: ' + n + ' words' + (offSaved ? '' : ' (memory only, until the page reloads)'), '#067'); })
            .catch(function (e) { banner('Import failed: ' + ((e && e.message) || 'error'), '#c00'); });
        };
        inp.click();
      }));
      bt.appendChild(pill('Download dictionary (automatic, or paste a link in the box first)', '#C77DFF', '#000', function () {
        var u = ta.value.trim(), urls = /^https?:\/\//.test(u) ? [u].concat(DICT_URLS) : DICT_URLS;
        statusNote('Starting download…');
        offDownload(urls, function (m) { statusNote(m); }).then(function (n) {
          statusNote('Offline dictionary loaded: ' + n + ' words', true);
        }, function (e) { statusNote('Download failed', true); banner('Download failed: ' + ((e && e.message) || 'error'), '#c00'); });
      }));
      bt.appendChild(pill('Download BIG dictionary (FreeDict + MUSE, several MB)', '#C77DFF', '#000', function () {
        var errs = [];
        statusNote('Starting download…');
        offDownload(DICT_URLS, function (m) { statusNote(m); }).then(null, function (e) { errs.push('FreeDict: ' + ((e && e.message) || 'error')); })
          .then(function () { return offDownload([MUSE_URL], function (m) { statusNote(m); }).then(null, function (e) { errs.push('MUSE: ' + ((e && e.message) || 'error')); }); })
          .then(function () {
            statusNote('Dictionary ready: ' + (offDict ? Object.keys(offDict).length : 0) + ' words', true);
            if (errs.length) banner(errs.join(' | '), '#c60');
          });
      }));
      var armed2 = null;
      var danger = function (label, fn) {
        var p = pill(label, '#B33', '#fff', function () {
          if (armed2 !== p) { armed2 = p; p.textContent = 'Sure? Tap again'; setTimeout(function () { armed2 = null; p.textContent = label; }, 3000); return; }
          fn(); renderTab();
        });
        return p;
      };
      bt.appendChild(danger('Clear learned', function () { learned = {}; saveAll(); buildRe(); run(true); }));
      bt.appendChild(danger('Clear my edits', function () { user.terms = {}; user.block = {}; user.custom = {}; user.keep = {}; saveAll(); buildRe(); run(true); }));
      bt.appendChild(danger('Clear saved translations', function () { pgClear(); }));
      bt.appendChild(danger('Remove imported dictionary', function () { offReset(); }));
      b.appendChild(bt);
      var hist = el('div', 'margin-top:10px;');
      hist.appendChild(el('div', 'font-weight:bold;font-size:13px;', 'Saved versions (newest first, ● = current)'));
      var curS = snapState();
      if (!snaps.length) hist.appendChild(el('div', 'opacity:.6;font-size:12px;padding:4px 2px;', 'Nothing saved yet'));
      snaps.slice().reverse().slice(0, 8).forEach(function (sn) {
        var hr = el('div', 'display:flex;align-items:center;gap:8px;margin:4px 0;font-size:12px;direction:ltr;');
        hr.appendChild(el('div', 'flex:1;min-width:0;', (sn.s === curS ? '\u25CF ' : '') + (SNLAB[sn.l] || sn.l) + '  \u00B7  ' + snapTime(sn.t)));
        if (sn.s !== curS) hr.appendChild(pill('Restore', '#444', '#fff', function () { snapGo(sn.s); renderTab(); }));
        hist.appendChild(hr);
      });
      b.appendChild(hist);
      function listSec(title, items, labelFn, delFn, note) {
        if (!items.length) return;
        b.appendChild(el('div', 'margin-top:10px;font-weight:bold;', title + ' (' + items.length + ')'));
        items.slice(0, 40).forEach(function (it) {
          var r = row(labelFn(it));
          r.firstChild.style.fontSize = '12px';
          r.appendChild(pill('✕', '#444', '#fff', function () { delFn(it); saveAll(); buildRe(); run(true); if (note) banner(note, '#c60'); renderTab(); }));
          b.appendChild(r);
        });
      }
      listSec('My custom colors', Object.keys(user.custom), function (t) { return '● ' + t.slice(0, 60); }, function (t) { delete user.custom[t]; });
      listSec('Words I removed color from', Object.keys(user.block), function (t) { return '🚫 ' + t; }, function (t) { delete user.block[t]; });
      listSec('Replacements', user.rep, function (x) { return x[0].slice(0, 30) + ' ← ' + x[1].slice(0, 30); }, function (x) { user.rep = user.rep.filter(function (y) { return y !== x; }); }, 'Undo takes effect after reopening the chapter');
      listSec('Deleted texts', user.del, function (t) { return '🗑 ' + t.slice(0, 60); }, function (t) { user.del = user.del.filter(function (y) { return y !== t; }); }, 'Undo takes effect after reopening the chapter');
    }
  }
  function toggleSheet() {
    if (!sheet) {
      sheet = ui(el('div', 'position:fixed;left:6px;right:6px;bottom:6px;max-height:64vh;overflow:auto;z-index:99999;background:rgba(22,22,26,.98);color:#fff;border-radius:14px;padding:10px;font:14px sans-serif;direction:ltr;text-align:left;box-shadow:0 4px 20px rgba(0,0,0,.8);display:none;'));
      var head = el('div', 'display:flex;align-items:center;gap:4px;margin-bottom:6px;');
      var tabs = el('div', 'flex:1;display:flex;gap:4px;overflow-x:auto;white-space:nowrap;');
      TABS.forEach(function (t) {
        var tb = el('button', 'flex:0 0 auto;border:0;border-radius:10px;padding:7px 10px;font:13px sans-serif;', t[1]);
        tb.addEventListener('click', function () { curTab = t[0]; renderTab(); });
        tabBtns[t[0]] = tb; tabs.appendChild(tb);
      });
      var x = el('button', 'border:0;border-radius:10px;padding:7px 12px;font:13px sans-serif;background:#444;color:#fff;', '✕');
      x.addEventListener('click', function () { sheet.style.display = 'none'; placeGear(); });
      head.appendChild(tabs); head.appendChild(x);
      sheetBody = el('div', '');
      sheet.appendChild(head); sheet.appendChild(sheetBody);
      ['touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(function (ev) { sheet.addEventListener(ev, function (e) { e.stopPropagation(); }); });
      document.body.appendChild(sheet);
    }
    if (sheet.style.display === 'block') { sheet.style.display = 'none'; placeGear(); return; }
    sheet.style.display = 'block';
    renderTab(); placeGear();
  }

  /* ---- Draggable ⚙ icon ---- */
  function placeGear() {
    if (!gear) return;
    var side = prefs.gside === 'l' ? 'l' : 'r';
    var top = Math.max(0, Math.min(window.innerHeight - 46, window.innerHeight * prefs.gy / 100));
    gear.style.top = top + 'px';
    if (side === 'r') { gear.style.right = '0'; gear.style.left = 'auto'; gear.style.borderRadius = '12px 0 0 12px'; }
    else { gear.style.left = '0'; gear.style.right = 'auto'; gear.style.borderRadius = '0 12px 12px 0'; }
    var hidden = prefs.ghide && !gearAwake && !(sheet && sheet.style.display === 'block');
    gear.style.transform = hidden ? 'translateX(' + (side === 'r' ? '55%' : '-55%') + ')' : 'none';
    gear.style.opacity = hidden ? '.35' : '.7';
  }
  function wakeGear() {
    gearAwake = true; placeGear();
    clearTimeout(gearT);
    gearT = setTimeout(function () { gearAwake = false; placeGear(); }, 3000);
  }
  function buildGear() {
    gear = ui(el('div', 'position:fixed;width:34px;height:46px;line-height:46px;text-align:center;background:rgba(70,70,80,.9);color:#fff;font-size:18px;z-index:99997;touch-action:none;-webkit-user-select:none;user-select:none;transition:transform .2s,opacity .2s;', '⚙'));
    document.body.appendChild(gear);
    var drag = null, usedTouch = false;
    gear.addEventListener('touchstart', function (e) {
      e.stopPropagation(); usedTouch = true;
      var t = e.touches[0];
      drag = { x: t.clientX, y: t.clientY, moved: false, top: gear.getBoundingClientRect().top, lx: t.clientX };
      wakeGear();
    }, { passive: true });
    gear.addEventListener('touchmove', function (e) {
      if (!drag) return;
      var t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 8) drag.moved = true;
      if (drag.moved) {
        e.preventDefault();
        drag.lx = t.clientX;
        gear.style.top = Math.max(0, Math.min(window.innerHeight - 46, drag.top + dy)) + 'px';
        gear.style.left = (t.clientX - 17) + 'px'; gear.style.right = 'auto'; gear.style.transform = 'none';
      }
    }, { passive: false });
    gear.addEventListener('touchend', function (e) {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
      if (drag && drag.moved) {
        var top = parseFloat(gear.style.top) || 0;
        prefs.gy = Math.round(top * 100 / window.innerHeight);
        prefs.gside = drag.lx < window.innerWidth / 2 ? 'l' : 'r';
        savePrefs(); placeGear(); wakeGear();
      } else toggleSheet();
      drag = null;
    });
    gear.addEventListener('click', function (e) { e.stopPropagation(); if (!usedTouch) toggleSheet(); usedTouch = false; });
    ['mousedown', 'mouseup'].forEach(function (ev) { gear.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    placeGear();
  }
  window.addEventListener('resize', placeGear);

  /* ================= Run ================= */
  styleEl = document.createElement('style');
  document.head.appendChild(styleEl);
  ensureFont();
  if (DEBUG && prefs.font && FONT_B64) setTimeout(function () { banner('font: ' + (fontOk ? 'OK' : 'loading…'), fontOk ? '#080' : '#c60'); }, 1500);
  applyAll();
  buildGear();
  run(false);
  try { snapAdd('auto'); } catch (e) {}
  updateFooter();
  setInterval(updateFooter, 1500);
  if (DEBUG) banner('colors: ' + document.querySelectorAll('.nh').length + ' | saved: ' + loadedCount + ' | storage: ' + (storageOK ? 'ok' : 'NO') + ' | chapters: ' + chapterBlocks().length, storageOK ? '#067' : '#c60');

  function isOurs(n) {
    if (n.nodeType === 3) { return seen.has(n) || !n.parentNode || !!(n.parentNode.closest && n.parentNode.closest('.lnr-ui,#reader-footer-wrapper,#reader-ui')); }
    if (n.nodeType !== 1) return true;
    return !!(n.closest && n.closest('.lnr-ui,.nh,.lnr-cust,.lnr-meta,#reader-footer-wrapper,#reader-ui'));
  }
  var obsT = null, rescanT = null;
  new MutationObserver(function (muts) {
    var rel = false;
    for (var i = 0; i < muts.length && !rel; i++) {
      var add = muts[i].addedNodes;
      for (var j = 0; j < add.length; j++) { if (!isOurs(add[j])) { rel = true; break; } }
    }
    if (rel) { clearTimeout(obsT); obsT = setTimeout(function () { run(false); }, 350); }
  }).observe(document.documentElement, { childList: true, subtree: true });
  function rescan() { clearTimeout(rescanT); rescanT = setTimeout(function () { try { ensureFont(); run(false); updateFooter(); } catch (e) {} }, 150); }
  window[APP_KEY].onExec = function (ctx) { try { ctxQueue.push(ctx || {}); rescan(); setTimeout(rescan, 800); } catch (e) {} };
  window[APP_KEY].rescan = rescan;

  /* ---- Watchdog: if the app re-renders the page, put our style / ⚙ / bars back and rescan ---- */
  var wdChap = document.getElementById('LNReader-chapter'), wdFix = 0;
  setInterval(function () {
    try {
      var fixed = false;
      if (styleEl && !styleEl.isConnected) { document.head.appendChild(styleEl); fixed = true; }
      [gear, sheet, bar, warmEl, dimEl].forEach(function (x) { if (x && !x.isConnected && document.body) { document.body.appendChild(x); fixed = true; } });
      if (fixed) { applyAll(); if (DEBUG && wdFix++ < 3) banner('UI restored', '#067'); }
      var ch = document.getElementById('LNReader-chapter');
      if (ch !== wdChap) { wdChap = ch; if (ch) run(true); }
      ensureFont();
    } catch (e) {}
  }, 1500);
  ['pageshow', 'visibilitychange', 'load'].forEach(function (ev) { window.addEventListener(ev, function () { try { rescan(); } catch (e) {} }); });

  } catch (e) { banner('JS ERROR: ' + e.message, '#c00'); }
})();
