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
    openTo: 'Senior Data Engineer roles',        // e.g. 'Senior Data Engineer roles'
    noticePeriod: 'On Notice <80 days',  // e.g. '60 days'
    workMode: 'Hybrid or remote, open to relocation'       // e.g. 'Hybrid or remote, open to relocation'
  },
  // Social links shown in the footer of every page.
  // Paste your profile link between the quotes. Empty links stay hidden.
  social: [
    { name: 'LinkedIn',  icon: 'linkedin',  url: 'https://www.linkedin.com/in/praneeth-mongar-a68138205/' },
    { name: 'Naukri',    icon: 'naukri',    url: '' },
    { name: 'GitHub',    icon: 'github',    url: 'https://github.com/praneethmongar' },
    { name: 'YouTube',   icon: 'youtube',   url: '' },
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/praneeth_mongar?bqrl=MWZ2dnl0dnlmZzd5Nw==' },
    { name: 'Email',     icon: 'email',     url: 'mailto:praneethmongar@gmail.com' }
  ],
  // Newest post first. Add one entry here each time you publish.
  // Comments on blog posts (giscus, stored in GitHub Discussions). Off until repoId and categoryId are filled in.
  // Setup: enable Discussions on your repo, install the giscus app, then copy the two IDs from https://giscus.app
  comments: { repo: 'praneethmongar/praneethmongar.github.io', repoId: '', category: 'Blog comments', categoryId: '' },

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
  // Channels you can tag with ?ref=<name> in links you share (see the stats page for ready-made links)
  var SOURCES = ['linkedin', 'resume', 'naukri', 'github', 'google', 'instagram', 'youtube', 'whatsapp', 'email', 'x', 'devto', 'hashnode', 'medium', 'reddit', 'facebook', 'telegram', 'qr', 'search', 'share'];
  window.SITE.sources = SOURCES;
  function source() {
    var ref = (new URLSearchParams(location.search).get('ref') || '').toLowerCase();
    if (SOURCES.indexOf(ref) > -1) return ref;
    var r = document.referrer;
    if (!r || r.indexOf(location.host) > -1) return 'direct';
    if (/(^|\.)t\.co\/|twitter\.com|\/\/x\.com/.test(r)) return 'x';
    if (/dev\.to/.test(r)) return 'devto';
    if (/hashnode/.test(r)) return 'hashnode';
    if (/medium\.com/.test(r)) return 'medium';
    if (/reddit/.test(r)) return 'reddit';
    if (/facebook|fb\.com/.test(r)) return 'facebook';
    if (/t\.me|telegram/.test(r)) return 'telegram';
    if (/bing\.|duckduckgo|yahoo\.|ecosia|brave\.com/.test(r)) return 'search';
    if (/mail\.|outlook/.test(r)) return 'email';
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
  // Counting is off on your own devices (after you unlock the stats page), on localhost and on the stats page itself
  function counting() { return !LOCAL && !store('localStorage', 'pm-owner') && location.pathname !== '/stats.html'; }
  function postSlug() { var m = location.pathname.match(/^\/blog\/([A-Za-z0-9_.-]+?)(\.html)?$/); return m && m[1] !== 'index' && m[1] !== 'reading-list' && m[1].charAt(0) !== '_' ? m[1].slice(0, 48) : ''; }
  function hitOnce(key) { // one count per browser session, for blog reading signals
    if (!counting() || store('sessionStorage', 'pm-' + key)) return;
    store('sessionStorage', 'pm-' + key, '1');
    call('hit', key).catch(function () {});
  }
  window.SITE.postSlug = postSlug;
  function track() {
    // Opening /stats.html marks this browser as yours, so your own visits aren't counted
    if (!counting()) return Promise.resolve();
    var jobs = [], page = keyFor(location.pathname);
    if (!store('sessionStorage', 'pm-session')) { // once per browser session
      store('sessionStorage', 'pm-session', '1');
      var returning = store('localStorage', 'pm-seen');
      store('localStorage', 'pm-seen', '1');
      store('sessionStorage', 'pm-src', source());
      jobs.push(call('hit', 'total').then(function (v) { known.total = v; }));
      ['src-' + store('sessionStorage', 'pm-src'), 'dev-' + device(), 'visitor-' + (returning ? 'returning' : 'new')].forEach(function (k) { call('hit', k).catch(function () {}); });
    }
    if (!store('sessionStorage', 'pm-' + page)) { // once per page per session
      store('sessionStorage', 'pm-' + page, '1');
      jobs.push(call('hit', page).then(function (v) { known[page] = v; }));
      if (postSlug()) call('hit', 'blogsrc-' + (store('sessionStorage', 'pm-src') || 'direct')).catch(function () {}); // where blog readers came from
    }
    return Promise.all(jobs.map(function (j) { return j.catch(function () {}); }));
  }
  // Clicks on anything with data-track="name" (resume downloads, LinkedIn, etc.)
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-track]');
    if (!el || !counting()) return;
    var name = el.getAttribute('data-track');
    call('hit', 'click-' + name).catch(function () {});
    var slug = postSlug(); // per-post signals for the blog monitor
    if (slug && /^listen-post/.test(name)) hitOnce('listen-' + slug);
    if (slug && /^share-(?!card)/.test(name)) hitOnce('share-' + slug);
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

  // 4. Post lists: cards on the blog page and the homepage, built from SITE.posts (new posts appear automatically)
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function slugOf(path) { var m = path.match(/\/blog\/([A-Za-z0-9_.-]+?)(\.html)?$/); return m ? m[1].slice(0, 48) : ''; }
  function seriesInfo(p) {
    var s = p.series && S.series && S.series[p.series]; if (!s) return null;
    var live = s.parts.filter(function (x) { return x.path; }).length;
    return { s: s, total: s.parts.length, live: live };
  }
  function card(p, i, h) {
    var si = seriesInfo(p);
    return '<article class="pcard' + (i === 0 ? ' latest' : '') + '">' +
      '<div class="pc-top">' + (i === 0 ? '<span class="pc-badge">Latest</span>' : '') +
        (si ? '<span class="pc-series">Series · Part ' + p.part + ' of ' + si.total + '</span>' : '') + '</div>' +
      '<' + h + ' class="pc-title"><a href="' + p.path + '" data-track="post-card-' + slugOf(p.path).slice(0, 30) + '">' + esc(p.title) + '</a></' + h + '>' +
      '<p class="pc-sum">' + esc(p.summary) + '</p>' +
      '<div class="pc-tags">' + p.tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<div class="pc-foot"><span class="pc-meta">' + p.dateLabel + ' · ' + p.mins + ' min read</span>' +
        '<span class="pc-acts"><button type="button" class="pc-share" data-share-path="' + p.path + '" data-share-title="' + esc(p.title) + '" aria-haspopup="true" aria-expanded="false" aria-label="Share this post: ' + esc(p.title) + '" title="Share">' + svg('more') + '<span>Share</span></button>' +
        '<span class="pc-read" aria-hidden="true">Read →</span></span></div></article>';
  }
  function forms() {
    [].forEach.call(document.querySelectorAll('[data-posts]'), function (box) {
      var n = +box.getAttribute('data-limit') || S.posts.length, h = box.getAttribute('data-heading') || 'h2';
      box.classList.add('pcards');
      box.innerHTML = S.posts.slice(0, n).map(function (p, i) { return card(p, i, h); }).join('');
    });
    [].forEach.call(document.querySelectorAll('[data-series-strip]'), function (box) {
      var key = box.getAttribute('data-series-strip'), s = S.series && S.series[key]; if (!s) return;
      var live = s.parts.filter(function (x) { return x.path; }), pct = Math.round(live.length / s.parts.length * 100);
      box.className = 'sstrip';
      box.innerHTML = '<div class="ss-text"><span class="label">Ongoing series</span><b>' + esc(s.title) + '</b>' +
        '<span class="ss-count">' + live.length + ' of ' + s.parts.length + ' parts published</span></div>' +
        '<div class="ss-bar" role="progressbar" aria-label="Series progress" aria-valuemin="0" aria-valuemax="' + s.parts.length + '" aria-valuenow="' + live.length + '"><i style="width:' + pct + '%"></i></div>' +
        (live[0] ? '<a class="ss-go" href="' + live[0].path + '" data-track="series-start">Start with Part 1 →</a>' : '');
    });
  }

  // Share menu for post cards: the phone's own share sheet on touch screens, a small menu elsewhere
  function shareItems(url, title) {
    function u(ref) { return encodeURIComponent(url + '?ref=' + ref); }
    return [
      ['linkedin', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u('linkedin')],
      ['whatsapp', 'WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(title + ' ') + u('whatsapp')],
      ['x', 'X', 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + u('x')],
      ['email', 'Email', 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent('Thought you might find this useful: ') + u('email')]
    ];
  }
  function copyText(text, ok, fail) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fail); else fail();
  }
  function cardShare() {
    var pop = null, owner = null;
    function place() { // keep the menu next to its button; close it once the button scrolls off screen
      var r = owner.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = pop.offsetWidth, hgt = pop.offsetHeight;
      if (r.bottom < 0 || r.top > window.innerHeight) { close(); return; }
      var top = r.bottom + 6; if (top + hgt > window.innerHeight - 8) top = Math.max(8, r.top - hgt - 6);
      pop.style.top = Math.round(top) + 'px';
      pop.style.left = Math.round(Math.min(Math.max(8, r.right - w), vw - w - 8)) + 'px';
    }
    function close(back) { if (!pop || pop.hidden) return; pop.hidden = true; owner.setAttribute('aria-expanded', 'false'); if (back) owner.focus(); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.pc-share');
      if (!b) { if (pop && !pop.contains(e.target)) close(); return; }
      e.preventDefault(); e.stopPropagation();
      var path = b.getAttribute('data-share-path'), title = b.getAttribute('data-share-title'), url = location.origin + path, slug = slugOf(path);
      if (counting()) { call('hit', 'click-share-card-open').catch(function () {}); }
      if (navigator.share && window.matchMedia && matchMedia('(pointer:coarse)').matches) {
        if (counting()) hitOnce('share-' + slug);
        navigator.share({ title: title, url: url + '?ref=share' }).catch(function () {});
        return;
      }
      if (pop && !pop.hidden && owner === b) { close(true); return; }
      if (!pop) {
        pop = document.createElement('div'); pop.className = 'sharepop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Share this post');
        document.body.appendChild(pop);
        pop.addEventListener('click', function (ev) {
          var a = ev.target.closest('a,button'); if (!a) return;
          var s = pop.getAttribute('data-slug');
          if (counting() && s) hitOnce('share-' + s);
          if (a.hasAttribute('data-copy')) {
            var link = pop.getAttribute('data-url') + '?ref=share', m = pop.querySelector('.sp-msg');
            copyText(link, function () { m.textContent = 'Link copied.'; }, function () { m.textContent = link; });
          } else setTimeout(close, 50);
        });
        document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') close(true); });
        window.addEventListener('scroll', function () { if (pop && !pop.hidden) place(); }, { passive: true });
        window.addEventListener('resize', function () { close(); });
      }
      owner = b; pop.setAttribute('data-url', url); pop.setAttribute('data-slug', slug);
      pop.innerHTML = '<b class="sp-title">Share this post</b>' + shareItems(url, title).map(function (i) {
        return '<a href="' + i[2] + '"' + (i[0] === 'email' ? '' : ' target="_blank" rel="noopener"') + ' data-track="share-card-' + i[0] + '">' + svg(i[0]) + '<span>' + i[1] + '</span></a>';
      }).join('') + '<button type="button" data-copy data-track="share-card-copy">' + svg('copy') + '<span>Copy link</span></button><p class="sp-msg" aria-live="polite"></p>';
      pop.hidden = false; b.setAttribute('aria-expanded', 'true');
      place();
      var f = pop.querySelector('a'); if (f) f.focus();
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
  function setD(d) { try { localStorage.setItem(DKEY, JSON.stringify(d)); } catch (e) {} applyD(d); themeSync(); }
  var DOPTS = [
    ['text', 'Text size', [['s', 'A−', 'Small'], ['m', 'A', 'Normal'], ['l', 'A+', 'Large'], ['xl', 'A++', 'Extra large']], 'm'],
    ['width', 'Reading width', [['normal', 'Comfortable'], ['wide', 'Wide']], 'normal'],
    ['theme', 'Theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], 'auto']
  ];
  var MQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() { var t = document.documentElement.getAttribute('data-theme'); return t ? t === 'dark' : !!(MQ && MQ.matches); }
  var ICON_SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var themeSync = function () {};
  // One-tap light/dark switch. Shows a moon in light mode and a sun in dark mode, like most apps.
  function themeToggle(disp) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'themebtn themetog'; b.id = 'themetog';
    disp.parentNode.insertBefore(b, disp);
    themeSync = function () {
      var dark = isDark(), label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      b.innerHTML = dark ? ICON_SUN : ICON_MOON;
      b.setAttribute('aria-label', label); b.title = label;
      b.setAttribute('data-track', dark ? 'theme-to-light' : 'theme-to-dark');
    };
    b.addEventListener('click', function () {
      var d = getD(), want = isDark() ? 'light' : 'dark';
      var sys = MQ && MQ.matches ? 'dark' : 'light';
      if (want === sys) delete d.theme; else d.theme = want; // matching the device setting goes back to Auto
      setD(d);
    });
    if (MQ && MQ.addEventListener) MQ.addEventListener('change', function () { themeSync(); });
    themeSync();
  }
  function display() {
    var btn = document.getElementById('display');
    if (!btn) return;
    themeToggle(btn);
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
      (document.getElementById('share') ? '<a href="#share" data-track="post-rail-share">Share this post</a>' : '') +
      '<a href="/Praneeth_Mongar_Data_Engineer_Resume.pdf" download="Praneeth_Mongar_Data_Engineer_Resume.pdf" target="_blank" rel="noopener" data-track="resume-download-post-rail">Download resume</a>';
    document.body.appendChild(toc); document.body.appendChild(me);
    var slug = postSlug();
    var links = [].slice.call(toc.querySelectorAll('a')), pct = toc.querySelector('.rail-pct'), foot = document.getElementById('site-footer'), ticking = false;
    function update() {
      ticking = false;
      var r = art.getBoundingClientRect(), total = Math.max(1, art.offsetHeight - window.innerHeight);
      var v = Math.max(0, Math.min(1, -r.top / total));
      bar.firstChild.style.width = (v * 100) + '%';
      pct.textContent = Math.round(v * 100) + '% read';
      if (slug && v >= 0.5) hitOnce('read50-' + slug);  // read halfway
      if (slug && v >= 0.9) hitOnce('read90-' + slug);  // finished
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
      var live = s.parts.filter(function (x) { return x.path; }).length;
      box.innerHTML = '<div class="sr-head"><span class="label">Series · ' + s.title + '</span><span class="sr-count">' + live + ' of ' + s.parts.length + ' published</span></div>' +
        '<div class="ss-bar" aria-hidden="true"><i style="width:' + Math.round(live / s.parts.length * 100) + '%"></i></div><ol>' + s.parts.map(function (p, i) {
        var cur = p.path === here;
        var body = cur ? '<b>' + p.title + '</b><em>You are here</em>' : (p.path ? '<a href="' + p.path + '">' + p.title + '</a>' : '<span class="soon">' + p.title + '</span><em>Coming soon</em>');
        return '<li' + (cur ? ' aria-current="page"' : '') + '><span class="sn">Part ' + (i + 1) + '</span>' + body + '</li>';
      }).join('') + '</ol>';
    });
  }

  // Previous / next part at the end of a series post
  function seriesNav() {
    var art = document.querySelector('article[data-listen-article]'), box = document.querySelector('[data-series]');
    if (!art || !box || !postSlug()) return;
    var s = S.series && S.series[box.getAttribute('data-series')]; if (!s) return;
    var i = -1; s.parts.forEach(function (p, k) { if (p.path === location.pathname) i = k; });
    if (i < 0) return;
    function cell(p, k, dir) {
      if (!p) return '<span></span>';
      var lab = (dir === 'prev' ? '← Previous' : 'Next →') + ' · Part ' + (k + 1);
      return p.path ? '<a class="sn-' + dir + '" href="' + p.path + '" data-track="series-' + dir + '"><span class="label">' + lab + '</span><b>' + esc(p.title) + '</b></a>'
                    : '<div class="sn-' + dir + ' sn-soon"><span class="label">' + lab + '</span><b>' + esc(p.title) + '</b><em>Coming soon. <a href="/blog/#follow" data-track="series-follow">Get notified</a></em></div>';
    }
    var nav = document.createElement('nav'); nav.className = 'snav'; nav.setAttribute('aria-label', 'More in this series'); nav.setAttribute('data-listen-skip', '');
    nav.innerHTML = cell(s.parts[i - 1], i - 1, 'prev') + cell(s.parts[i + 1], i + 1, 'next');
    var at = document.getElementById('share') || art.querySelector(':scope > hr');
    art.insertBefore(nav, at || null);
  }

  // Code examples: language label and a one-click copy button (like GitHub and documentation sites)
  var LANG = { sql: 'SQL', python: 'Python', py: 'Python', scala: 'Scala', bash: 'Bash', sh: 'Shell', json: 'JSON', yaml: 'YAML', js: 'JavaScript', text: 'Text' };
  function guessLang(pre) {
    var c = pre.textContent.trim();
    if (/^\/\/|\bval\s+\w+\s*=/.test(c)) return 'scala';
    if (/^#|\bdef\s+\w+\(|^\s*import\s+\w+/m.test(c) && !/\bSELECT\b/.test(c.split('\n')[0])) return 'python';
    if (/^--|\b(SELECT|INSERT|CREATE|MERGE)\b/i.test(c)) return 'sql';
    if (/^\$ |\b(pip|python3|cd|ls)\s/.test(c)) return 'bash';
    return 'text';
  }
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  function codeBlocks() {
    [].forEach.call(document.querySelectorAll('main pre'), function (pre) {
      if (pre.classList.contains('has-head')) return;
      var k = (pre.getAttribute('data-lang') || guessLang(pre)).toLowerCase(), name = LANG[k] || k.toUpperCase();
      var head = document.createElement('div'); head.className = 'code-head'; head.setAttribute('data-listen-skip', '');
      head.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="lang">' + esc(name) + '</span>' +
        '<span class="cc-msg" aria-live="polite"></span><button type="button" class="code-copy" aria-label="Copy ' + esc(name) + ' code" title="Copy code" data-track="code-copy">' + svg('copy') + '</button>';
      pre.parentNode.insertBefore(head, pre); pre.classList.add('has-head');
      var btn = head.querySelector('button'), msg = head.querySelector('.cc-msg'), timer;
      btn.addEventListener('click', function () {
        var text = pre.innerText.replace(/\n$/, '');
        function done(ok) {
          clearTimeout(timer);
          btn.innerHTML = ok ? ICON_CHECK : svg('copy'); btn.classList.toggle('ok', ok);
          msg.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
          timer = setTimeout(function () { btn.innerHTML = svg('copy'); btn.classList.remove('ok'); msg.textContent = ''; }, 2000);
        }
        copyText(text, function () { done(true); }, function () { // fallback: select the code so Ctrl+C works
          var r = document.createRange(); r.selectNodeContents(pre); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); done(false);
        });
      });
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

  // 10. Share buttons at the end of every blog post (plain links: no third-party scripts, no tracking pixels)
  var SHARE_ICONS = {
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
    whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    more: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SHARE_ICONS[k] + '</svg>'; }
  function shareBar() {
    var art = document.querySelector('article[data-listen-article]');
    if (!art || !postSlug()) return;
    var base = location.origin + location.pathname, title = (document.querySelector('h1') || {}).textContent || document.title;
    function u(ref) { return encodeURIComponent(base + '?ref=' + ref); }
    var items = [
      ['linkedin', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u('linkedin')],
      ['whatsapp', 'WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(title + ' ') + u('whatsapp')],
      ['x', 'X', 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + u('x')],
      ['email', 'Email', 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent('Thought you might find this useful: ') + u('email')]
    ];
    var box = document.createElement('section');
    box.className = 'sharebar'; box.id = 'share'; box.setAttribute('aria-labelledby', 'share-h'); box.setAttribute('data-listen-skip', '');
    box.innerHTML = '<h2 id="share-h">Found this useful? Share it</h2><p>Sharing helps someone else who is learning. It takes one tap.</p><div class="share-row">' +
      items.map(function (i) { return '<a href="' + i[2] + '"' + (i[0] === 'email' ? '' : ' target="_blank" rel="noopener"') + ' data-track="share-' + i[0] + '">' + svg(i[0]) + '<span>' + i[1] + '</span></a>'; }).join('') +
      '<button type="button" data-track="share-copy" data-copy>' + svg('copy') + '<span>Copy link</span></button>' +
      (navigator.share ? '<button type="button" data-track="share-native" data-native>' + svg('more') + '<span>More…</span></button>' : '') +
      '</div><p class="share-msg" aria-live="polite"></p>';
    var hr = art.querySelector(':scope > hr');
    art.insertBefore(box, hr || null);
    var msg = box.querySelector('.share-msg');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-copy')) {
        var link = base + '?ref=share';
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { msg.textContent = 'Link copied. Paste it anywhere.'; }, function () { msg.textContent = link; });
        else msg.textContent = link;
      } else if (b.hasAttribute('data-native')) {
        navigator.share({ title: title, url: base + '?ref=share' }).catch(function () {});
      }
    });
  }

  // 11. Comments (giscus). Shows a "discuss" box until switched on in the config above.
  function comments() {
    var art = document.querySelector('article[data-listen-article]');
    if (!art || !postSlug()) return;
    var c = S.comments || {}, on = c.repo && c.repoId && c.categoryId;
    var box = document.createElement('section');
    box.className = 'comments'; box.id = 'comments'; box.setAttribute('aria-labelledby', 'comments-h');
    box.innerHTML = '<h2 id="comments-h">Discussion</h2>' + (on
      ? '<p>Questions, corrections and your own experience are welcome. Comments use a GitHub account and are public. Please don\'t share confidential work details.</p><div class="giscus"></div>'
      : '<p>Have a question or a different experience? I\'d like to hear it.</p><div class="ways"><a class="primary" href="https://www.linkedin.com/in/praneeth-mongar-a68138205/" target="_blank" rel="noopener" data-track="discuss-linkedin">Discuss on LinkedIn</a><a href="mailto:praneethmongar@gmail.com?subject=' + encodeURIComponent('About: ' + document.title) + '" data-track="discuss-email">Email me</a></div>');
    art.parentNode.insertBefore(box, art.nextSibling);
    if (!on) return;
    function load() {
      var t = document.documentElement.getAttribute('data-theme');
      var sc = document.createElement('script');
      sc.src = 'https://giscus.app/client.js'; sc.async = true; sc.crossOrigin = 'anonymous';
      var attrs = { repo: c.repo, 'repo-id': c.repoId, category: c.category, 'category-id': c.categoryId, mapping: 'pathname', strict: '1', 'reactions-enabled': '1', 'emit-metadata': '0', 'input-position': 'top', theme: t === 'dark' ? 'dark' : t === 'light' ? 'light' : 'preferred_color_scheme', lang: 'en', loading: 'lazy' };
      for (var k in attrs) sc.setAttribute('data-' + k, attrs[k]);
      box.appendChild(sc);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px' });
      io.observe(box);
    } else load();
  }

  function start() {
    autoListen(); display(); series(); codeBlocks(); shareBar(); seriesNav(); postExtras(); comments(); copyFeed(); cardShare();
    snapshot();
    footer(); forms(); track().then(fillCounters);
    var up = document.querySelector('.sf-up');
    if (up) up.addEventListener('click', function (e) { e.preventDefault(); var far = window.scrollY > 4000; window.scrollTo({ top: 0, behavior: far ? 'auto' : 'smooth' }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
