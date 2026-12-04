/* Private stats page.
   - Locked with your passphrase (checked in the browser; see the note on the page about what this protects).
   - Reads anonymous totals one at a time, blog monitor first.
   - Lists your tracked share links for every channel and post. */

// After you choose a passphrase on the stats page, it shows a line like the one below. Paste it here, replacing this line:
var PASS_HASH = 'b49e76c81fb3ae3869cc98ab3b28302a8a47e667e8e99e9b91428d7e33f9d28a';

document.addEventListener('DOMContentLoaded', function () {
  var S = window.SITE, SALT = 'praneethmongar-stats-v1', ITER = 150000, BASE = 'https://praneethmongar.github.io';
  var gate = document.getElementById('gate'), dash = document.getElementById('dash');
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }

  // ---------- Passphrase lock ----------
  function hash(pw) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']).then(function (key) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(SALT), iterations: ITER }, key, 256);
    }).then(function (bits) { return Array.prototype.map.call(new Uint8Array(bits), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); });
  }
  function unlock() { ls('pm-owner', '1'); gate.hidden = true; dash.hidden = false; start(); }
  document.getElementById('lockbtn').addEventListener('click', function () { ls('pm-stats-key', null); ss('pm-stats-key', null); location.reload(); });
  if (!window.crypto || !crypto.subtle) { gate.innerHTML = '<p>Open this page over https (the live site) to unlock it.</p>'; return; }

  if (!PASS_HASH) {
    gate.innerHTML = '<h2>Set your passphrase</h2><p>Choose a passphrase only you know. It is never sent anywhere; only a scrambled version is saved in your site files.</p>' +
      '<form id="setf"><label for="p1">Passphrase (at least 10 characters)</label><input type="password" id="p1" autocomplete="new-password" minlength="10" required>' +
      '<label for="p2">Repeat it</label><input type="password" id="p2" autocomplete="new-password" minlength="10" required>' +
      '<button class="go" type="submit">Create lock</button><div class="err" id="err"></div></form><div id="setout"></div>';
    document.getElementById('setf').addEventListener('submit', function (e) {
      e.preventDefault();
      var a = document.getElementById('p1').value, b = document.getElementById('p2').value, err = document.getElementById('err');
      if (a.length < 10) { err.textContent = 'Use at least 10 characters.'; return; }
      if (a !== b) { err.textContent = 'The two passphrases do not match.'; return; }
      err.textContent = 'Working…';
      hash(a).then(function (h) {
        err.textContent = '';
        document.getElementById('setf').hidden = true;
        document.getElementById('setout').innerHTML = '<p><b>Last step (2 minutes):</b> the lock turns on once this line is in your site.</p><pre>var PASS_HASH = \'' + h + '\';</pre>' +
          '<ol><li>On GitHub, open your repo, then <b>assets → stats.js</b>, and click the pencil (Edit) icon.</li><li>Replace the line <code>var PASS_HASH = \'\';</code> with the line above.</li><li>Click <b>Commit changes</b>. After 1–2 minutes the page asks for your passphrase.</li></ol>' +
          '<button class="go" type="button" id="copyh">Copy the line</button> <button class="go" type="button" id="opennow">Open stats now</button>';
        document.getElementById('copyh').addEventListener('click', function () { navigator.clipboard && navigator.clipboard.writeText("var PASS_HASH = '" + h + "';"); this.textContent = 'Copied'; });
        document.getElementById('opennow').addEventListener('click', unlock);
      });
    });
    return;
  }
  if (ls('pm-stats-key') === PASS_HASH || ss('pm-stats-key') === PASS_HASH) { unlock(); }
  else {
    gate.innerHTML = '<h2>Enter your passphrase</h2><form id="unf"><label for="pw">Passphrase</label><input type="password" id="pw" autocomplete="current-password" required>' +
      '<label class="rem"><input type="checkbox" id="rem" checked> Remember on this device</label><button class="go" type="submit">Unlock</button><div class="err" id="err"></div></form>';
    var tries = 0;
    document.getElementById('unf').addEventListener('submit', function (e) {
      e.preventDefault();
      var err = document.getElementById('err'); err.textContent = 'Checking…';
      hash(document.getElementById('pw').value).then(function (h) {
        setTimeout(function () { // small delay slows down guessing
          if (h === PASS_HASH) { (document.getElementById('rem').checked ? ls : ss)('pm-stats-key', h); unlock(); }
          else { tries++; err.textContent = 'That passphrase is not right.' + (tries > 2 ? ' Check Caps Lock.' : ''); }
        }, 400 + tries * 400);
      });
    });
    setTimeout(function () { var f = document.getElementById('pw'); if (f) f.focus(); }, 50);
  }

  // ---------- Dashboard ----------
  function slugOf(path) { var m = path.match(/^\/blog\/([A-Za-z0-9_.-]+?)(\.html)?$/); return m ? m[1].slice(0, 48) : ''; }
  var SRC_NAMES = { direct: 'Direct or bookmark', linkedin: 'LinkedIn', google: 'Google', search: 'Other search engines', resume: 'Resume link', naukri: 'Naukri', github: 'GitHub', instagram: 'Instagram', youtube: 'YouTube', whatsapp: 'WhatsApp', telegram: 'Telegram', email: 'Email', x: 'X (Twitter)', devto: 'dev.to', hashnode: 'Hashnode', medium: 'Medium', reddit: 'Reddit', facebook: 'Facebook', qr: 'QR code', share: 'Copied/shared link', other: 'Other websites' };
  var SRC = Object.keys(SRC_NAMES);
  var POSTS = S.posts.map(function (p) { var s = slugOf(p.path); return { p: p, reads: S.keyFor(p.path), half: 'read50-' + s, fin: 'read90-' + s, listen: 'listen-' + s, share: 'share-' + s }; });
  var BGROUPS = [
    { title: 'Where blog readers came from', rows: SRC.map(function (k) { return [SRC_NAMES[k], 'blogsrc-' + k]; }) },
    { title: 'How readers shared posts', rows: [['LinkedIn', 'share-linkedin'], ['WhatsApp', 'share-whatsapp'], ['X', 'share-x'], ['Email', 'share-email'], ['Copy link', 'share-copy'], ['Phone share menu', 'share-native'], ['Discuss on LinkedIn', 'discuss-linkedin'], ['Discuss by email', 'discuss-email']].map(function (r) { return [r[0], 'click-' + r[1]]; }) }
  ];
  var GROUPS = [
    { title: 'Pages', rows: [['Homepage', '/'], ['Blog list', '/blog/'], ['Reading list', '/blog/reading-list.html'], ['Project: Retail Data Vault', '/projects/retail-data-vault.html']].concat(S.posts.map(function (p) { return ['Post: ' + p.title, p.path]; })).concat([['Privacy', '/privacy.html'], ['Follow by RSS', '/rss.html'], ['404 page', '/404.html']]).map(function (r) { return [r[0], S.keyFor(r[1])]; }) },
    { title: 'Where all visitors came from', rows: SRC.map(function (k) { return [SRC_NAMES[k], 'src-' + k]; }) },
    { title: 'Devices', rows: [['Phone', 'dev-mobile'], ['Tablet', 'dev-tablet'], ['Computer', 'dev-desktop']] },
    { title: 'New vs returning', rows: [['New visitors', 'visitor-new'], ['Returning visitors', 'visitor-returning']] },
    { title: 'Button clicks', wide: true, rows: [
      ['Resume: recruiter quick facts', 'resume-download-snapshot'], ['Resume: homepage hero', 'resume-download-hero'], ['Resume: "What brings you here?"', 'resume-download-start'], ['Resume: contact section', 'resume-download-contact'], ['Resume: footer', 'resume-download-footer'], ['Resume: 404 page', 'resume-download-404'], ['Resume: post side card', 'resume-download-post-rail'],
      ['LinkedIn: contact section', 'linkedin-contact'], ['LinkedIn: footer', 'footer-linkedin'], ['LinkedIn: recruiter quick facts', 'linkedin-snapshot'], ['LinkedIn: blog post', 'post-follow-linkedin'], ['LinkedIn: post author box', 'post-linkedin'], ['LinkedIn: post side card', 'post-rail-linkedin'], ['LinkedIn: blog page Follow', 'follow-linkedin'],
      ['Email: recruiter quick facts', 'email-snapshot'], ['Copy email', 'copy-email'], ['Footer: email', 'footer-email'], ['Footer: GitHub', 'footer-github'], ['Footer: Naukri', 'footer-naukri'], ['Footer: YouTube', 'footer-youtube'], ['Footer: Instagram', 'footer-instagram'],
      ['Listen: portfolio top bar', 'listen-home-top'], ['Listen: portfolio hero', 'listen-home-hero'], ['Listen: blog post', 'listen-post'], ['Listen: blog post top bar', 'listen-post-top'], ['Listen: privacy page', 'listen-privacy'], ['Listen: RSS page', 'listen-rss'],
      ['Follow: RSS (blog page)', 'follow-rss'], ['Follow: question (blog page)', 'follow-question'], ['Follow: homepage start', 'start-follow'], ['Follow: homepage blog section', 'blog-section-follow'], ['Post side card: portfolio', 'post-rail-portfolio'], ['Post side card: share', 'post-rail-share'],
      ['Project: open from homepage card', 'oss-card-title'], ['Project: live demo link (homepage)', 'oss-demo'], ['Project: case study button', 'oss-case-study'], ['Project: GitHub (homepage)', 'oss-github'], ['Project: GitHub (project page)', 'project-github'], ['Project: demo run', 'project-demo-run'], ['Project: demo example question', 'project-demo-preset'], ['Project: demo copy SQL', 'project-demo-copy'], ['Project: email', 'project-email'], ['Listen: project page', 'listen-project'], ['RSS page: copy link', 'rss-copy'], ['RSS page: Feedly', 'rss-feedly'], ['RSS page: Inoreader', 'rss-inoreader'], ['RSS page: LinkedIn', 'rss-linkedin']
    ].map(function (r) { return [r[0], 'click-' + r[1]]; }) }
  ];
  var V = {};
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function get(key, tries) { // gentle, one at a time, to respect the service's rate limit
    return S.count('get', key).catch(function (e) {
      if ((tries || 0) < 2) return sleep(10500).then(function () { return get(key, (tries || 0) + 1); });
      throw e;
    });
  }
  function fmt(n) { return n == null ? '—' : n.toLocaleString('en-IN'); }
  function sum(pred) { var t = 0, seen = false; for (var k in V) if (pred(k)) { t += V[k] || 0; seen = true; } return seen ? t : null; }
  function groupsHtml(list) {
    return list.map(function (g) {
      var max = Math.max.apply(null, g.rows.map(function (r) { return V[r[1]] || 0; }).concat([1]));
      return '<section class="grp' + (g.wide ? ' wide' : '') + '"><h2>' + g.title + '</h2>' + g.rows.map(function (r) {
        var v = V[r[1]];
        return '<div class="row"><span>' + esc(r[0]) + '</span><span class="n">' + fmt(v) + '</span><span class="bar"><i style="width:' + Math.round(100 * (v || 0) / max) + '%"></i></span></div>';
      }).join('') + '</section>';
    }).join('');
  }
  function render() {
    document.querySelector('#bm tbody').innerHTML = POSTS.map(function (x) {
      var r = V[x.reads], f = V[x.fin];
      return '<tr><td>' + esc(x.p.title) + '</td><td>' + fmt(r) + '</td><td>' + fmt(V[x.half]) + '</td><td>' + fmt(f) + '</td><td>' + (r ? Math.round(100 * (f || 0) / r) + '%' : '—') + '</td><td>' + fmt(V[x.listen]) + '</td><td>' + fmt(V[x.share]) + '</td></tr>';
    }).join('');
    document.getElementById('bgroups').innerHTML = groupsHtml(BGROUPS);
    document.getElementById('groups').innerHTML = groupsHtml(GROUPS);
    var total = V.total;
    var resume = sum(function (k) { return k.indexOf('click-resume-download') === 0; });
    var li = sum(function (k) { return /^click-.*linkedin/.test(k) && !/^click-(share|discuss)-/.test(k); });
    var mail = sum(function (k) { return /^click-(email-snapshot|copy-email|footer-email)$/.test(k); });
    var rec = (resume || 0) + (li || 0) + (mail || 0);
    var fin = sum(function (k) { return k.indexOf('read90-') === 0; });
    document.getElementById('t-rec').textContent = resume == null && li == null ? '—' : fmt(rec);
    document.getElementById('t-recrate').textContent = total ? (Math.round(1000 * rec / total) / 10) : '—';
    document.getElementById('t-fin').textContent = fmt(fin);
    document.getElementById('reach-note').textContent = total == null ? '' : (total < 30
      ? 'Still early: under 30 visits. Share your links for a few weeks before reading too much into these numbers.'
      : 'A healthy portfolio usually sees a few recruiter actions per 100 visits. If visits come mostly from LinkedIn and Naukri and recruiter actions stay near zero, make the resume button and quick facts stand out more; if blog reads are high but finished reads are low, shorten posts or add clearer section headings.');
    document.getElementById('t-total').textContent = fmt(total);
    document.getElementById('t-home').textContent = fmt(V['page-home']);
    document.getElementById('t-blog').textContent = fmt(sum(function (k) { return POSTS.some(function (x) { return x.reads === k; }); }));
    document.getElementById('t-resume').textContent = fmt(resume);
    document.getElementById('t-li').textContent = fmt(li);
    var n = V['visitor-new'] || 0, r2 = V['visitor-returning'] || 0;
    document.getElementById('t-ret').textContent = n + r2 ? Math.round(100 * r2 / (n + r2)) + '%' : '—';
  }
  function keys() {
    var k = [];
    POSTS.forEach(function (x) { k.push(x.reads, x.half, x.fin, x.listen, x.share); });
    k.push('total');
    BGROUPS.concat(GROUPS).forEach(function (g) { g.rows.forEach(function (r) { k.push(r[1]); }); });
    return k.filter(function (x, i) { return k.indexOf(x) === i; });
  }
  var running = 0;
  async function load() {
    var my = ++running, list = keys(), st = document.getElementById('status'), failed = 0;
    for (var i = 0; i < list.length; i++) {
      if (my !== running) return;
      st.textContent = 'Loading ' + (i + 1) + ' of ' + list.length + '… (blog monitor first)';
      try { V[list[i]] = await get(list[i]); } catch (e) { failed++; }
      if (i % 5 === 4) render();
      await sleep(380);
    }
    render();
    st.textContent = failed ? 'Loaded with ' + failed + ' counters unavailable. Try Refresh in a minute.' : 'Updated ' + new Date().toLocaleString('en-IN');
  }

  // ---------- Share links ----------
  function links() {
    var PROFILE = [
      ['LinkedIn: Contact info → Website', 'linkedin'], ['LinkedIn: Featured section', 'linkedin'], ['LinkedIn: posts and About', 'linkedin'],
      ['Naukri profile', 'naukri'], ['Resume PDF (header link)', 'resume'], ['Email signature', 'email'],
      ['GitHub profile README / website field', 'github'], ['Instagram bio', 'instagram'], ['YouTube channel links', 'youtube'],
      ['WhatsApp status or chats', 'whatsapp'], ['Telegram', 'telegram'], ['X (Twitter) bio', 'x'],
      ['dev.to profile', 'devto'], ['Hashnode profile', 'hashnode'], ['Medium profile', 'medium'], ['QR code on printed resume or card', 'qr']
    ];
    var POSTCH = [['LinkedIn post', 'linkedin'], ['WhatsApp', 'whatsapp'], ['X (Twitter)', 'x'], ['Reddit', 'reddit'], ['Email', 'email'], ['Telegram', 'telegram']];
    function row(label, url) { return '<div class="lk-row"><span>' + esc(label) + '</span><code>' + esc(url) + '</code><button type="button" data-copy="' + esc(url) + '">Copy</button></div>'; }
    var html = '<div class="lk"><h3>Portfolio (homepage)</h3>' + PROFILE.map(function (x) { return row(x[0], BASE + '/?ref=' + x[1]); }).join('') + '</div>';
    html += '<div class="lk"><h3>Blog page</h3>' + [['LinkedIn', 'linkedin'], ['WhatsApp', 'whatsapp'], ['Naukri profile', 'naukri']].map(function (x) { return row(x[0], BASE + '/blog/?ref=' + x[1]); }).join('') + '</div>';
    S.posts.forEach(function (p) {
      html += '<div class="lk"><h3>Post: ' + esc(p.title) + '</h3>' + POSTCH.map(function (x) { return row(x[0], BASE + p.path + '?ref=' + x[1]); }).join('') +
        row('Cross-post canonical URL (dev.to, Hashnode, Medium)', BASE + p.path) + '</div>';
    });
    var box = document.getElementById('links');
    box.innerHTML = html;
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-copy]'); if (!b) return;
      var t = b.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); });
    });
  }

  var started = false;
  function start() {
    if (started) return; started = true;
    links(); render(); load();
    document.getElementById('refresh').addEventListener('click', function () { V = {}; render(); load(); });
  }
});
