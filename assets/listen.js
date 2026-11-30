/* Read-aloud player shared by the portfolio and every blog post.
   Uses the browser's own speech engine: no recording, no external service, nothing leaves the device.

   Portfolio: PMListen.init({ sections: [...], buttons: [...], label: {...} })
   Blog post: put data-listen-article on <article> and data-listen on the Listen buttons.
              Sections are built automatically from the article's headings. */
(function () {
  var synth = window.speechSynthesis;
  var supported = !!synth && typeof SpeechSynthesisUtterance !== 'undefined';

  // How abbreviations should sound when read aloud
  var SAY = [
    [/Data Vault 2\.0/g, 'Data Vault two point oh'], [/\b2\.0\b/g, 'two point oh'],
    [/\bCI\/CD\b/g, 'C I C D'], [/\bSQL\b/g, 'S Q L'], [/\bERPs\b/g, 'E R Ps'], [/\bERP\b/g, 'E R P'],
    [/\bETL\b/g, 'E T L'], [/\bELT\b/g, 'E L T'], [/\bADF\b/g, 'A D F'], [/\bADO\b/g, 'A D O'],
    [/\bQA\b/g, 'Q A'], [/\bSIT\b/g, 'S I T'], [/\bUAT\b/g, 'U A T'], [/\bMD5\b/g, 'M D 5'],
    [/\bIDs\b/g, 'I Ds'], [/\bINSTA\b/g, 'Insta'], [/\bPre-Prod\b/gi, 'pre prod'],
    [/UPPER\(TRIM\(\.\.\.\)\)/g, 'Upper and trim'], [/\(\.\.\.\)/g, ''],
    [/\s*→\s*/g, ', then '], [/(\d)\s*[–-]\s*(\d)/g, '$1 to $2'], [/_/g, ' ']
  ];
  function speakable(s) { SAY.forEach(function (r) { s = s.replace(r[0], r[1]); }); return s.replace(/\s+/g, ' ').trim(); }
  function sentences(s) { // short utterances: some browsers cut off long ones
    s = s.replace(/\s+/g, ' ').trim();
    var out = [], re = /[.!?:]\s+(?=["“A-Z0-9])/g, last = 0, m;
    while ((m = re.exec(s))) { out.push(s.slice(last, m.index + 1)); last = re.lastIndex; }
    out.push(s.slice(last));
    return out.filter(function (x) { return x.trim(); });
  }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function reduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // ---------- Build sections from a blog article ----------
  function fromArticle(art) {
    var secs = [], cur = null;
    function add(text, el, whole) { if (!cur) return; (whole ? [text] : sentences(text)).forEach(function (t) { cur.say.push({ text: t, el: el }); }); }
    var h1 = art.querySelector('h1');
    cur = { t: 'Introduction', el: h1, say: [] };
    secs.push(cur);
    add((h1 ? h1.textContent.trim() : document.title) + '.', h1);
    add('By Praneeth Mongar.', h1);
    var kids = art.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i], tag = el.tagName;
      if (tag === 'HR') break; // author box and disclaimer come after this
      if (el.hasAttribute('data-listen-skip') || el === h1 || /\b(label|meta|topnote)\b/.test(el.className)) continue;
      if (tag === 'H2') { cur = { t: el.textContent.trim(), el: el, say: [] }; secs.push(cur); add(el.textContent.trim() + '.', el, true); continue; }
      if (tag === 'H3') { add(el.textContent.trim() + '.', el); continue; }
      if (tag === 'P') { add(el.textContent, el); continue; }
      if (tag === 'PRE') { add('There is a code example here on the page.', el); continue; }
      if (tag === 'FIGURE') { var fc = el.querySelector('figcaption'); add('The diagram shows this. ' + (fc ? fc.textContent : ''), el); continue; }
      if (tag === 'UL' || tag === 'OL') { [].forEach.call(el.children, function (li) { add(itemText(li), li); }); continue; }
      if (tag === 'DIV') { // summary boxes and callouts
        [].forEach.call(el.querySelectorAll(':scope > b, :scope > p, :scope > ol > li, :scope > ul > li'), function (x) { add(itemText(x), x); });
      }
    }
    var last = secs[secs.length - 1];
    last.say.push({ text: 'Thank you for listening. You can find more posts, and follow me on LinkedIn, from the links on this page.', el: null });
    return secs.filter(function (s) { return s.say.length; });
  }
  function itemText(li) { // "<b>Profile</b>Look at..." should read "Profile. Look at..."
    var b = li.querySelector(':scope > b'), t = li.textContent.trim();
    if (b && t.indexOf(b.textContent) === 0 && !/[.:!?]$/.test(b.textContent.trim()) && !/^\s*[:.,;!?]/.test(t.slice(b.textContent.length))) t = b.textContent.trim() + '. ' + t.slice(b.textContent.length);
    return /[.!?:,]$/.test(t) ? t : t + '.';
  }

  // ---------- Player ----------
  function buildPlayer(region) {
    var pl = document.createElement('div');
    pl.className = 'player'; pl.id = 'player'; pl.setAttribute('role', 'region'); pl.setAttribute('aria-label', region); pl.hidden = true;
    pl.innerHTML =
      '<div class="pl-in">' +
        '<div class="pl-info"><b id="plsec"></b><span id="plstep"></span></div>' +
        '<div class="pl-ctl">' +
          '<button type="button" id="plprev" aria-label="Previous section">Prev</button>' +
          '<button type="button" id="plplay" class="btn">Pause</button>' +
          '<button type="button" id="plnext" aria-label="Next section">Next</button>' +
          '<label>Speed <select id="plspeed" aria-label="Speed"><option value="0.9">0.9x</option><option value="1" selected>1x</option><option value="1.15">1.15x</option><option value="1.3">1.3x</option></select></label>' +
          '<label>Voice <select id="plvoice" aria-label="Voice"></select></label>' +
          '<button type="button" id="plstop">Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="pl-in"><div class="pl-bar"><div id="plfill"></div></div></div>' +
      '<p class="pl-note">The voice is generated by your device and varies by browser. Choose another voice if you prefer.</p>';
    document.body.appendChild(pl);
    return pl;
  }

  function init(o) {
    var buttons = (o.buttons || []).filter(Boolean);
    if (!supported) { buttons.forEach(function (b) { b.hidden = true; }); return; }
    buttons.forEach(function (b) { b.hidden = false; });
    var SECS = o.sections.map(function (s) {
      return { t: s.t, el: s.el, sel: s.sel, enter: s.enter, say: s.say.map(function (x) { return typeof x === 'string' ? { text: x, el: null } : x; }) };
    });
    var words = 0; SECS.forEach(function (x) { x.say.forEach(function (q) { words += q.text.split(/\s+/).length; }); });
    var mins = Math.max(1, Math.round(words / 150));
    if (o.label && o.label.el) o.label.el.textContent = o.label.text.replace('{min}', mins);

    var pl = document.getElementById('player') || buildPlayer(o.region || 'Audio player');
    function $(id) { return document.getElementById(id); }
    var plsec = $('plsec'), plstep = $('plstep'), plplay = $('plplay'), plprev = $('plprev'), plnext = $('plnext'),
        plstop = $('plstop'), plspeed = $('plspeed'), plvoice = $('plvoice'), plfill = $('plfill');
    var voices = [], voice = null, rate = 1, si = 0, qi = 0, playing = false, finished = false, token = 0, lineEl = null;

    function score(v) { var s = 0, n = v.name || ''; if (/Natural|Neural|Online/i.test(n)) s += 10; if (/Google/i.test(n)) s += 6; if (/^en[-_](GB|IN|US|AU)/i.test(v.lang || '')) s += 2; if (v.localService === false) s += 1; return s; }
    function loadVoices() {
      var all = (synth.getVoices() || []).filter(function (v) { return /^en/i.test(v.lang || ''); });
      all.sort(function (a, b) { return score(b) - score(a); });
      voices = all; plvoice.textContent = '';
      all.forEach(function (v, i) { var op = document.createElement('option'); op.value = String(i); op.textContent = v.name + ' (' + v.lang + ')'; plvoice.appendChild(op); });
      var saved = load('pm-voice'), idx = 0;
      if (saved) all.forEach(function (v, i) { if (v.name === saved) idx = i; });
      voice = all[idx] || null; if (all.length) plvoice.value = String(idx);
      plvoice.parentNode.hidden = all.length < 2;
    }
    if (synth.addEventListener) synth.addEventListener('voiceschanged', function () { if (!pl.hidden) loadVoices(); });
    var sp = load('pm-rate'); if (sp && /^[0-9.]+$/.test(sp)) { rate = +sp; plspeed.value = sp; }

    function secEl(i) { var s = SECS[i]; return s.el || (s.sel ? document.querySelector(s.sel) : null); }
    function clearHl() {
      SECS.forEach(function (x, k) { var el = secEl(k); if (el) el.classList.remove('speaking'); });
      if (lineEl) { lineEl.classList.remove('reading'); lineEl = null; }
    }
    function scrollTo(el, block) { el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: block }); }
    function padBody() { document.body.style.paddingBottom = pl.hidden ? '' : (pl.offsetHeight + 24) + 'px'; }
    function enter() {
      if (SECS[si].enter) SECS[si].enter();
      clearHl();
      if (!o.lineMode) { var el = secEl(si); if (el) { el.classList.add('speaking'); scrollTo(el, 'start'); } }
      ui();
    }
    function markLine(el) { // blog: highlight the paragraph being read and keep it on screen
      if (!o.lineMode || el === lineEl) return;
      if (lineEl) lineEl.classList.remove('reading');
      lineEl = el;
      if (!el) return;
      el.classList.add('reading');
      var r = el.getBoundingClientRect(), bottom = innerHeight - pl.offsetHeight;
      if (r.top < 70 || r.bottom > bottom) scrollTo(el, 'center');
    }
    function ui() {
      plsec.textContent = SECS[si].t;
      plstep.textContent = 'Section ' + (si + 1) + ' of ' + SECS.length;
      plplay.textContent = playing ? 'Pause' : (finished ? 'Play again' : 'Play');
      plfill.style.width = (Math.min(1, (si + qi / SECS[si].say.length) / SECS.length) * 100) + '%';
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', (playing && !pl.hidden) ? 'true' : 'false'); });
    }
    function say() {
      if (!playing) return;
      var sec = SECS[si];
      if (qi >= sec.say.length) {
        if (si + 1 < SECS.length) { si++; qi = 0; enter(); say(); }
        else { playing = false; finished = true; clearHl(); ui(); }
        return;
      }
      var q = sec.say[qi]; markLine(q.el);
      var my = token, u = new SpeechSynthesisUtterance(speakable(q.text));
      u.rate = rate; if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-US'; }
      u.onend = function () { if (my !== token || !playing) return; qi++; ui(); say(); };
      u.onerror = function (e) { if (my !== token) return; if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; playing = false; ui(); };
      synth.speak(u);
    }
    function again() { token++; synth.cancel(); setTimeout(function () { if (playing) say(); }, 80); }
    function start(i) { pl.hidden = false; document.body.classList.add('has-player'); padBody(); loadVoices(); finished = false; si = i; qi = 0; playing = true; token++; synth.cancel(); enter(); setTimeout(say, 80); }
    function pause() { playing = false; token++; synth.cancel(); ui(); }
    function resume() { if (finished) { start(0); return; } playing = true; ui(); again(); }
    function stop() { playing = false; finished = false; token++; synth.cancel(); pl.hidden = true; document.body.classList.remove('has-player'); padBody(); clearHl(); ui(); }
    function go(i) { if (i < 0 || i >= SECS.length) return; si = i; qi = 0; finished = false; playing = true; token++; synth.cancel(); enter(); setTimeout(say, 80); }
    function toggle() { if (pl.hidden) start(0); else if (playing) pause(); else resume(); }
    buttons.forEach(function (b) { b.addEventListener('click', toggle); });
    plplay.addEventListener('click', function () { if (playing) pause(); else resume(); });
    plprev.addEventListener('click', function () { go(Math.max(0, si - 1)); });
    plnext.addEventListener('click', function () { if (si + 1 < SECS.length) go(si + 1); });
    plstop.addEventListener('click', stop);
    plspeed.addEventListener('change', function () { rate = +plspeed.value; store('pm-rate', plspeed.value); if (playing) again(); });
    plvoice.addEventListener('change', function () { voice = voices[+plvoice.value] || null; if (voice) store('pm-voice', voice.name); if (playing) again(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pl.hidden) stop(); });
    window.addEventListener('resize', padBody);
    window.addEventListener('pagehide', function () { synth.cancel(); });
    ui();
  }

  window.PMListen = { init: init, fromArticle: fromArticle };

  // Blog posts set themselves up automatically
  function auto() {
    var art = document.querySelector('[data-listen-article]');
    if (!art) return;
    var btns = [].slice.call(document.querySelectorAll('[data-listen]'));
    init({ sections: fromArticle(art), buttons: btns, lineMode: true, region: 'Audio player for this post',
      label: { el: document.querySelector('[data-listen-label]'), text: 'Listen to this post (about {min} min)' } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
