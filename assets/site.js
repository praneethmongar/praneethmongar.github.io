/* ============================================================
   SITE SETTINGS: the only part you normally need to edit
   ============================================================ */
window.SITE = {
  // Visitor counter: free Abacus service, no sign-up needed.
  // The namespace is just a unique name for your counters. Don't change it later,
  // or the counts start again from zero.
  counterApi: 'https://abacus.jasoncameron.dev',
  counterNamespace: 'praneethmongar.github.io',
  // Hide a public counter until it reaches this number (0 = always show)
  minCountToShow: 0,
  lastUpdated: '2026-12-01',
  // Quick facts for recruiters on the homepage. Empty values stay hidden.
  recruiter: {
    role: 'Data Engineer (Senior Systems Engineer, Infosys)',
    experience: '4+ years',
    location: 'Hyderabad, India',
    stack: 'Snowflake · Azure Data Factory · SQL · Python · Data Vault 2.0',
    openTo: '',        // e.g. 'Senior Data Engineer roles'
    noticePeriod: '',  // e.g. '60 days'
    workMode: ''       // e.g. 'Hybrid or remote, open to relocation'
  },
  // Social links shown in the footer of every page.
  // Paste your profile link between the quotes. Empty links stay hidden.
  social: [
    { name: 'LinkedIn',  icon: 'linkedin',  url: 'https://www.linkedin.com/in/praneeth-mongar-a68138205/' },
    { name: 'Naukri',    icon: 'naukri',    url: '' },
    { name: 'GitHub',    icon: 'github',    url: 'https://github.com/praneethmongar' },
    { name: 'YouTube',   icon: 'youtube',   url: '' },
    { name: 'Instagram', icon: 'instagram', url: '' },
    { name: 'Email',     icon: 'email',     url: 'mailto:praneethmongar@gmail.com' }
  ],
  // Newest post first. Add one entry here each time you publish.
  // Blog series. A part without a path shows as "coming soon".
  series: {
    'big-data-to-snowflake': {
      title: 'From Big Data to Snowflake',
      parts: [
        { title: 'The tools changed. The questions didn\'t.', path: '/blog/big-data-to-snowflake-part-1.html' },
        { title: '17 ERP systems, one Data Vault', path: '/blog/17-erp-systems-one-data-vault.html' },
        { title: 'Migrating legacy SAS workflows: respect the old system', path: '' },
        { title: 'Orchestration with Azure Data Factory', path: '' },
        { title: 'What I am learning next', path: '' }
      ]
    }
  },
  posts: [
    {
      path: '/blog/big-data-to-snowflake-part-1.html',
      title: 'From Hadoop to Snowflake: the tools changed, the questions didn\'t',
      date: '2026-12-01',
      dateLabel: 'December 2026',
      mins: 7,
      series: 'big-data-to-snowflake', part: 1,
      tags: ['Career', 'Big Data', 'Snowflake'],
      summary: 'Part 1 of my journey from Hadoop, Hive and Spark to Snowflake: what carried over, what I had to unlearn, and five habits for adapting to any change.'
    },
    {
      path: '/blog/17-erp-systems-one-data-vault.html',
      title: '17 ERP systems, one Data Vault: what loading them into Snowflake taught me',
      date: '2026-11-28',
      dateLabel: 'November 2026',
      mins: 8,
      series: 'big-data-to-snowflake', part: 2,
      tags: ['Snowflake', 'Data Vault', 'Lessons'],
      summary: 'Five lessons from profiling, building, releasing and supporting 17+ supply chain ERP systems on one Data Vault 2.0 model.'
    }
  ]
};

/* ============================================================
   Below this line: analytics loader, counters and footer
   ============================================================ */
(function () {
  var S = window.SITE;
  var API = S.counterApi + '/';
  var NS = S.counterNamespace;
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

  // ---------- 1. Counter helpers ----------
  function store(kind, k, v) { // safe sessionStorage/localStorage access
    try { var st = window[kind]; if (v === undefined) return st.getItem(k); st.setItem(k, v); } catch (e) { return null; }
  }
  function keyFor(path) {
    if (path === '/' || path === '/index.html') return 'page-home';
    var k = 'page-' + path.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '').replace(/\/index$/, '').replace(/[^A-Za-z0-9_.-]+/g, '-');
    return k.slice(0, 64);
  }
  function call(verb, key) {
    return fetch(API + verb + '/' + NS + '/' + key, { keepalive: verb === 'hit' }).then(function (r) {
      if (r.status === 404) return 0;
      if (!r.ok) throw new Error('counter ' + r.status);
      return r.json().then(function (j) { return j.value || 0; });
    });
  }
  window.SITE.count = call; window.SITE.keyFor = keyFor; // used by the stats page

  // ---------- 2. Record this visit (anonymous totals only) ----------
  function source() {
    var ref = (new URLSearchParams(location.search).get('ref') || '').toLowerCase();
    var known = ['linkedin', 'resume', 'naukri', 'github', 'google', 'instagram', 'youtube', 'whatsapp'];
    if (known.indexOf(ref) > -1) return ref;
    var r = document.referrer;
    if (!r || r.indexOf(location.host) > -1) return 'direct';
    if (/linkedin|lnkd\.in/.test(r)) return 'linkedin';
    if (/google\./.test(r)) return 'google';
    if (/github\.com/.test(r)) return 'github';
    if (/naukri/.test(r)) return 'naukri';
    if (/instagram/.test(r)) return 'instagram';
    if (/youtube|youtu\.be/.test(r)) return 'youtube';
    if (/whatsapp/.test(r)) return 'whatsapp';
    return 'other';
  }
  function device() {
    var w = Math.min(screen.width, screen.height);
    var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!touch) return 'desktop'; // mouse or trackpad: laptops and PCs
    return w < 600 ? 'mobile' : 'tablet';
  }
  var known = {}; // values we already learned from a hit
  function track() {
    // Opening /stats.html marks this browser as yours, so your own visits aren't counted
    if (location.pathname === '/stats.html') store('localStorage', 'pm-owner', '1');
    if (LOCAL || store('localStorage', 'pm-owner')) return Promise.resolve();
    var jobs = [], page = keyFor(location.pathname);
    if (!store('sessionStorage', 'pm-session')) { // once per browser session
      store('sessionStorage', 'pm-session', '1');
      var returning = store('localStorage', 'pm-seen');
      store('localStorage', 'pm-seen', '1');
      jobs.push(call('hit', 'total').then(function (v) { known.total = v; }));
      ['src-' + source(), 'dev-' + device(), 'visitor-' + (returning ? 'returning' : 'new')].forEach(function (k) { call('hit', k).catch(function () {}); });
    }
    if (!store('sessionStorage', 'pm-' + page)) { // once per page per session
      store('sessionStorage', 'pm-' + page, '1');
      jobs.push(call('hit', page).then(function (v) { known[page] = v; }));
    }
    return Promise.all(jobs.map(function (j) { return j.catch(function () {}); }));
  }
  // Clicks on anything with data-track="name" (resume downloads, LinkedIn, etc.)
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-track]');
    if (el && !LOCAL && !store('localStorage', 'pm-owner')) call('hit', 'click-' + el.getAttribute('data-track')).catch(function () {});
  });

  // ---------- 3. Show counts ----------
  function getKey(k) { return k in known ? Promise.resolve(known[k]) : call('get', k); }
  function fmt(n) { return n.toLocaleString('en-IN'); }
  function show(el, n) { el.textContent = n < S.minCountToShow ? '—' : fmt(n); }
  function blogTotal() {
    var fails = 0;
    return Promise.all(S.posts.map(function (p) { return getKey(keyFor(p.path)).catch(function () { fails++; return 0; }); }))
      .then(function (a) {
        if (fails === S.posts.length) throw new Error('counter unavailable');
        return a.reduce(function (x, y) { return x + y; }, 0);
      });
  }
  function fillCounters() {
    var any = false, els = document.querySelectorAll('[data-c]'), jobs = [];
    [].forEach.call(els, function (el) {
      var key = el.getAttribute('data-c');
      var p = key === 'BLOG' ? blogTotal() : getKey(key === 'TOTAL' ? 'total' : keyFor(key === 'self' ? location.pathname : key));
      jobs.push(p.then(function (n) { any = true; show(el, n); }).catch(function () { el.textContent = '—'; }));
    });
    Promise.all(jobs).then(function () {
      var dot = document.querySelector('.sf-dot'), st = document.querySelector('.sf-state');
      if (dot) dot.classList.toggle('on', any);
      if (st) st.textContent = any ? 'live' : 'counter offline';
    });
  }

  // 3. Footer (identity + social, monitor, disclaimer, links), rendered on every page
  var ICONS = { // simple generic symbols, drawn with lines (24x24)
    linkedin:  '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16.5c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M14 10.5h4.5M14 14h3"/>',
    naukri:    '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3 13h18M12 12v2"/>',
    github:    '<path d="M8.5 8 4 12l4.5 4M15.5 8 20 12l-4.5 4M13.5 5.5l-3 13"/>',
    youtube:   '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".9" fill="currentColor"/>',
    email:     '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6.5L20.5 7"/>'
  };
  function socialLinks() {
    return S.social.filter(function (s) { return s.url; }).map(function (s) {
      var ext = s.url.indexOf('mailto:') !== 0;
      return '<a class="sf-soc" href="' + s.url + '"' + (ext ? ' target="_blank" rel="noopener me"' : '') +
        ' aria-label="' + s.name + '" title="' + s.name + '" data-track="footer-' + s.icon + '">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[s.icon] || ICONS.email) + '</svg>' +
        '<span>' + s.name + '</span></a>';
    }).join('');
  }
  function footer() {
    var f = document.getElementById('site-footer');
    if (!f) return;
    var y = new Date().getFullYear();
    f.className = 'sf';
    f.innerHTML =
      '<div class="sf-in">' +
        '<div class="sf-top">' +
          '<div class="sf-id"><b>Praneeth Mongar</b><span>Data Engineer · Snowflake · Azure Data Factory · Data Vault</span><span>Hyderabad, India</span></div>' +
          '<nav class="sf-social" aria-label="Social profiles">' + socialLinks() + '</nav>' +
        '</div>' +
        '<div class="sf-disc" role="note" aria-label="Disclaimer">' +
          '<span class="sf-badge">Disclaimer</span>' +
          '<p>This is a personal portfolio and blog. Views are my own and not those of my employer or any client. Project descriptions are generalised, and all code, table names and sample numbers are illustrative. No client names, client code or confidential information are shared.</p>' +
        '</div>' +
        '<nav class="sf-links" aria-label="Footer">' +
          '<a href="/">Portfolio</a><a href="/blog/">Blog</a><a href="/blog/#follow">Follow</a><a href="/privacy.html">Privacy</a><a href="/rss.html">RSS</a>' +
          '<a href="/Praneeth_Mongar_Data_Engineer_Resume.pdf" download="Praneeth_Mongar_Data_Engineer_Resume.pdf" target="_blank" rel="noopener" data-track="resume-download-footer">Resume</a>' +
          '<span class="sf-copy">© ' + y + ' Praneeth Mongar · <a href="#" class="sf-up">Back to top ↑</a></span>' +
        '</nav>' +
      '</div>';
  }

  // 4. Post lists
  function forms() {
    [].forEach.call(document.querySelectorAll('[data-posts]'), function (box) {
      box.innerHTML = S.posts.map(function (p) {
        return '<a class="post-item" href="' + p.path + '">' +
          '<span class="label">' + (p.series && S.series && S.series[p.series] ? 'Part ' + p.part + ' · ' + S.series[p.series].title + ' · ' : '') + p.dateLabel + ' · ' + p.mins + ' min read</span>' +
          '<b>' + p.title + '</b><span class="sum">' + p.summary + '</span>' +
          '<span class="tags">' + p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</span></a>';
      }).join('');
    });
  }

  // Recruiter snapshot (homepage)
  function snapshot() {
    var box = document.getElementById('snapshot'), R = S.recruiter;
    if (!box || !R) return;
    var rows = [['Role', R.role], ['Experience', R.experience], ['Location', R.location], ['Core stack', R.stack],
                ['Open to', R.openTo], ['Notice period', R.noticePeriod], ['Work mode', R.workMode]]
      .filter(function (r) { return r[1]; });
    box.innerHTML = '<div class="snap-head"><b>Quick facts for recruiters</b><span>Everything you need for a first screen</span></div>' +
      '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="snap-acts">' +
        '<a class="snap-main" href="/Praneeth_Mongar_Data_Engineer_Resume.pdf" download="Praneeth_Mongar_Data_Engineer_Resume.pdf" target="_blank" rel="noopener" data-track="resume-download-snapshot">Download resume (PDF)</a>' +
        '<a href="https://www.linkedin.com/in/praneeth-mongar-a68138205/" target="_blank" rel="noopener" data-track="linkedin-snapshot">LinkedIn</a>' +
        '<a href="mailto:praneethmongar@gmail.com?subject=Opportunity%20for%20Praneeth%20Mongar" data-track="email-snapshot">Email me</a>' +
      '</div>';
  }

  // 5. Display settings: text size, reading width and theme, remembered in this browser only
  var DKEY = 'pm-display';
  function getD() { try { return JSON.parse(localStorage.getItem(DKEY) || '{}') || {}; } catch (e) { return {}; } }
  function applyD(d) {
    var h = document.documentElement;
    if (d.theme === 'dark' || d.theme === 'light') h.setAttribute('data-theme', d.theme); else h.removeAttribute('data-theme');
    if (d.text === 's' || d.text === 'l' || d.text === 'xl') h.setAttribute('data-text', d.text); else h.removeAttribute('data-text');
    if (d.width === 'wide') h.setAttribute('data-width', 'wide'); else h.removeAttribute('data-width');
  }
  function setD(d) { try { localStorage.setItem(DKEY, JSON.stringify(d)); } catch (e) {} applyD(d); }
  var DOPTS = [
    ['text', 'Text size', [['s', 'A−', 'Small'], ['m', 'A', 'Normal'], ['l', 'A+', 'Large'], ['xl', 'A++', 'Extra large']], 'm'],
    ['width', 'Reading width', [['normal', 'Comfortable'], ['wide', 'Wide']], 'normal'],
    ['theme', 'Theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], 'auto']
  ];
  function display() {
    var btn = document.getElementById('display');
    if (!btn) return;
    btn.innerHTML = '<svg class="ic2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19 8.5 5h1L15 19M5 14h7"/><path d="M15.5 12.5a3 3 0 1 1 0 5.6M21 10v9"/></svg>Display';
    var p = document.createElement('div');
    p.className = 'dpanel'; p.id = 'dpanel'; p.hidden = true;
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Display settings');
    document.body.appendChild(p);
    function render() {
      var d = getD();
      p.innerHTML = '<b class="dp-title">Display settings</b>' + DOPTS.map(function (o) {
        var cur = d[o[0]] || o[3];
        return '<div class="dp-row"><span id="dp-' + o[0] + '">' + o[1] + '</span><div class="dp-seg' + (o[0] === 'text' ? ' dp-text' : '') + '" role="group" aria-labelledby="dp-' + o[0] + '">' +
          o[2].map(function (v) {
            return '<button type="button" data-k="' + o[0] + '" data-v="' + v[0] + '" aria-pressed="' + (cur === v[0]) + '"' + (v[2] ? ' aria-label="' + v[2] + '" title="' + v[2] + '"' : '') + '>' + v[1] + '</button>';
          }).join('') + '</div></div>';
      }).join('') + '<div class="dp-foot"><button type="button" class="dp-reset" data-reset>Reset</button><span>Saved in this browser only</span></div>';
    }
    function place() {
      var r = btn.getBoundingClientRect(), seen = r.bottom > 0 && r.top < window.innerHeight;
      var vw = document.documentElement.clientWidth, w = p.offsetWidth || 330;
      p.style.top = (seen ? Math.round(r.bottom + 8) : 12) + 'px'; // if the button has scrolled away, open at the top of the screen
      p.style.left = Math.round(Math.min(Math.max(12, seen ? r.right - w : vw - w - 12), vw - w - 12)) + 'px'; // always fully on screen
    }
    function open() { render(); p.hidden = false; place(); btn.setAttribute('aria-expanded', 'true'); var f = p.querySelector('[aria-pressed="true"]'); if (f) f.focus(); }
    function close(back) { if (p.hidden) return; p.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (p.hidden) open(); else close(); });
    p.addEventListener('click', function (e) {
      e.stopPropagation();
      var b = e.target.closest('button'); if (!b) return;
      var d = getD();
      if (b.hasAttribute('data-reset')) d = {};
      else {
        var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
        var def = DOPTS.filter(function (o) { return o[0] === k; })[0][3];
        if (v === def) delete d[k]; else d[k] = v;
      }
      setD(d); render(); place();
      var again = b.hasAttribute('data-reset') ? p.querySelector('[data-reset]') : p.querySelector('[data-k="' + b.getAttribute('data-k') + '"][data-v="' + b.getAttribute('data-v') + '"]');
      if (again) again.focus();
    });
    document.addEventListener('click', function () { close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
    window.addEventListener('resize', function () { if (!p.hidden) place(); });
    window.addEventListener('scroll', function () { if (!p.hidden && !p.contains(document.activeElement)) close(); }, { passive: true });
  }

  // 6. Blog posts: reading progress, "On this page" contents and an author card beside the article on wide screens
  function postExtras() {
    var art = document.querySelector('article[data-listen-article]');
    if (!art || location.pathname.indexOf('/blog/') !== 0) return;
    var bar = document.createElement('div'); bar.className = 'rprog'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
    document.body.appendChild(bar);
    var heads = [].slice.call(art.querySelectorAll(':scope > h2'));
    heads.forEach(function (h, i) { if (!h.id) h.id = (h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)) || ('section-' + i); });
    var toc = document.createElement('nav'); toc.className = 'rail rail-l'; toc.setAttribute('aria-label', 'On this page');
    toc.innerHTML = '<span class="label">On this page</span><ol>' + heads.map(function (h) {
      return '<li><a href="#' + h.id + '">' + h.textContent.replace(/</g, '&lt;') + '</a></li>';
    }).join('') + '</ol><span class="rail-pct">0% read</span>';
    var me = document.createElement('aside'); me.className = 'rail rail-r'; me.setAttribute('aria-label', 'About the author');
    me.innerHTML = '<img src="/images/praneeth-mongar.jpg" alt="" width="64" height="64" loading="lazy" decoding="async">' +
      '<b>Praneeth Mongar</b><span>Data Engineer · Snowflake · Azure Data Factory · Data Vault</span>' +
      '<a class="rail-btn" href="https://www.linkedin.com/in/praneeth-mongar-a68138205/" target="_blank" rel="noopener" data-track="post-rail-linkedin">Follow on LinkedIn</a>' +
      '<a href="/" data-track="post-rail-portfolio">View portfolio</a>' +
      '<a href="/Praneeth_Mongar_Data_Engineer_Resume.pdf" download="Praneeth_Mongar_Data_Engineer_Resume.pdf" target="_blank" rel="noopener" data-track="resume-download-post-rail">Download resume</a>';
    document.body.appendChild(toc); document.body.appendChild(me);
    var links = [].slice.call(toc.querySelectorAll('a')), pct = toc.querySelector('.rail-pct'), foot = document.getElementById('site-footer'), ticking = false;
    function update() {
      ticking = false;
      var r = art.getBoundingClientRect(), total = Math.max(1, art.offsetHeight - window.innerHeight);
      var v = Math.max(0, Math.min(1, -r.top / total));
      bar.firstChild.style.width = (v * 100) + '%';
      pct.textContent = Math.round(v * 100) + '% read';
      var act = null; heads.forEach(function (h) { if (h.getBoundingClientRect().top < 160) act = h; });
      links.forEach(function (a) { var on = !!act && a.getAttribute('href') === '#' + act.id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      var hide = foot && foot.getBoundingClientRect().top < window.innerHeight - 40;
      toc.classList.toggle('off', !!hide); me.classList.toggle('off', !!hide);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // 7. Series box on posts that belong to a series
  function series() {
    [].forEach.call(document.querySelectorAll('[data-series]'), function (box) {
      var s = S.series && S.series[box.getAttribute('data-series')];
      if (!s) return;
      var here = location.pathname;
      box.classList.add('series');
      box.innerHTML = '<span class="label">Series · ' + s.title + '</span><ol>' + s.parts.map(function (p, i) {
        var cur = p.path === here;
        var body = cur ? '<b>' + p.title + '</b><em>You are here</em>' : (p.path ? '<a href="' + p.path + '">' + p.title + '</a>' : '<span class="soon">' + p.title + '</span><em>Coming soon</em>');
        return '<li' + (cur ? ' aria-current="page"' : '') + '><span class="sn">Part ' + (i + 1) + '</span>' + body + '</li>';
      }).join('') + '</ol>';
    });
  }

  // 8. "Copy feed link" on the RSS page
  function copyFeed() {
    var b = document.getElementById('copyfeed'); if (!b) return;
    b.addEventListener('click', function () {
      var u = document.getElementById('feedurl').textContent, m = document.getElementById('copymsg');
      function fail() { m.textContent = 'Select the link above and copy it.'; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function () { m.textContent = 'Copied. Paste it into your reader app.'; }, fail); else fail();
    });
  }

  // 9. Read aloud on every page with an article. New pages and posts get it automatically.
  //    Opt out with data-no-listen on <article>. Pages that already have Listen buttons are left alone.
  function autoListen() {
    var art = document.querySelector('main article');
    if (!art || art.hasAttribute('data-no-listen') || document.querySelector('[data-listen], #listen')) return;
    var disp = document.getElementById('display');
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'themebtn'; btn.hidden = true;
    btn.setAttribute('data-listen', ''); btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('data-track', 'listen-' + (keyFor(location.pathname).replace(/^page-/, '') || 'page'));
    btn.innerHTML = '<svg class="ic2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>Listen';
    if (disp) {
      var box = disp.parentNode;
      if (!box.classList.contains('tb-tools') && !box.classList.contains('tools')) { box = document.createElement('div'); box.className = 'tb-tools'; disp.parentNode.insertBefore(box, disp); box.appendChild(disp); }
      box.insertBefore(btn, disp);
    } else return;
    art.setAttribute('data-listen-article', '');
    if (!window.PMListen) { var sc = document.createElement('script'); sc.src = '/assets/listen.js'; document.head.appendChild(sc); }
  }

  function start() {
    autoListen(); display(); series(); postExtras(); copyFeed();
    snapshot();
    footer(); forms(); track().then(fillCounters);
    var up = document.querySelector('.sf-up');
    if (up) up.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
