/* Private stats page: reads anonymous totals one at a time. */
document.addEventListener('DOMContentLoaded', function () {
  var S = window.SITE;
  var GROUPS = [
    { title: 'Pages', rows: [['Homepage', '/'], ['Blog list', '/blog/']].concat(S.posts.map(function (p) { return ['Post: ' + p.title, p.path]; })).concat([['Community', '/community.html'], ['Privacy', '/privacy.html'], ['Follow by RSS', '/rss.html'], ['404 page', '/404.html']]).map(function (r) { return [r[0], S.keyFor(r[1])]; }) },
    { title: 'Where visitors came from', rows: [['Direct or bookmark', 'direct'], ['LinkedIn', 'linkedin'], ['Google', 'google'], ['Resume link (?ref=resume)', 'resume'], ['Naukri', 'naukri'], ['GitHub', 'github'], ['Instagram', 'instagram'], ['YouTube', 'youtube'], ['WhatsApp', 'whatsapp'], ['Other websites', 'other']].map(function (r) { return [r[0], 'src-' + r[1]]; }) },
    { title: 'Devices', rows: [['Phone', 'dev-mobile'], ['Tablet', 'dev-tablet'], ['Computer', 'dev-desktop']] },
    { title: 'New vs returning', rows: [['New visitors', 'visitor-new'], ['Returning visitors', 'visitor-returning']] },
    { title: 'Button clicks', wide: true, rows: [
      ['Resume: recruiter quick facts', 'resume-download-snapshot'], ['Resume: homepage hero', 'resume-download-hero'], ['Resume: "What brings you here?"', 'resume-download-start'], ['Resume: contact section', 'resume-download-contact'], ['Resume: footer', 'resume-download-footer'], ['Resume: 404 page', 'resume-download-404'],
      ['LinkedIn: contact section', 'linkedin-contact'], ['LinkedIn: footer', 'footer-linkedin'], ['LinkedIn: community page', 'community-linkedin-top'], ['LinkedIn: community (bottom)', 'community-linkedin'], ['LinkedIn: blog post', 'post-follow-linkedin'], ['LinkedIn: post author box', 'post-linkedin'],
      ['LinkedIn: recruiter quick facts', 'linkedin-snapshot'], ['Email: recruiter quick facts', 'email-snapshot'], ['Copy email', 'copy-email'], ['Footer: email', 'footer-email'], ['Footer: GitHub', 'footer-github'], ['Footer: Naukri', 'footer-naukri'], ['Footer: YouTube', 'footer-youtube'], ['Footer: Instagram', 'footer-instagram'],
      ['Listen: portfolio top bar', 'listen-home-top'], ['Listen: portfolio hero', 'listen-home-hero'], ['Listen: blog post', 'listen-post'], ['Listen: blog post top bar', 'listen-post-top'], ['Listen: privacy page', 'listen-privacy'], ['Listen: RSS page', 'listen-rss'], ['LinkedIn: homepage hero', 'linkedin-hero'],
      ['Follow: LinkedIn (blog page)', 'follow-linkedin'], ['Follow: RSS (blog page)', 'follow-rss'], ['Follow: question (blog page)', 'follow-question'], ['Follow: homepage start', 'start-follow'], ['Follow: homepage blog section', 'blog-section-follow'],
      ['Post side card: LinkedIn', 'post-rail-linkedin'], ['Post side card: portfolio', 'post-rail-portfolio'], ['Resume: post side card', 'resume-download-post-rail'],
      ['Community: top nav (old)', 'nav-community'], ['Community: "What brings you here?"', 'start-community'], ['Community: blog section', 'blog-section-community'], ['Ask a question', 'community-question-top'], ['Ask a question (bottom)', 'community-question'], ['RSS', 'community-rss'], ['RSS page: copy link', 'rss-copy'], ['RSS page: Feedly', 'rss-feedly'], ['RSS page: Inoreader', 'rss-inoreader'], ['RSS page: LinkedIn', 'rss-linkedin']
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
  function render() {
    var box = document.getElementById('groups');
    box.innerHTML = GROUPS.map(function (g) {
      var max = Math.max.apply(null, g.rows.map(function (r) { return V[r[1]] || 0; }).concat([1]));
      return '<section class="grp' + (g.wide ? ' wide' : '') + '"><h2>' + g.title + '</h2>' + g.rows.map(function (r) {
        var v = V[r[1]];
        return '<div class="row"><span>' + r[0] + '</span><span class="n">' + fmt(v) + '</span><span class="bar"><i style="width:' + Math.round(100 * (v || 0) / max) + '%"></i></span></div>';
      }).join('') + '</section>';
    }).join('');
    var sum = function (pred) { var t = 0, seen = false; for (var k in V) if (pred(k)) { t += V[k] || 0; seen = true; } return seen ? t : null; };
    document.getElementById('t-total').textContent = fmt(V.total);
    document.getElementById('t-home').textContent = fmt(V['page-home']);
    document.getElementById('t-blog').textContent = fmt(sum(function (k) { return S.posts.some(function (p) { return S.keyFor(p.path) === k; }); }));
    document.getElementById('t-resume').textContent = fmt(sum(function (k) { return k.indexOf('click-resume-download') === 0; }));
    document.getElementById('t-li').textContent = fmt(sum(function (k) { return /^click-.*linkedin/.test(k); }));
    var n = V['visitor-new'] || 0, r = V['visitor-returning'] || 0;
    document.getElementById('t-ret').textContent = n + r ? Math.round(100 * r / (n + r)) + '%' : '—';
  }
  async function load() {
    var keys = ['total'];
    GROUPS.forEach(function (g) { g.rows.forEach(function (r) { keys.push(r[1]); }); });
    var st = document.getElementById('status'), failed = 0;
    for (var i = 0; i < keys.length; i++) {
      st.textContent = 'Loading ' + (i + 1) + ' of ' + keys.length + '…';
      try { V[keys[i]] = await get(keys[i]); } catch (e) { failed++; }
      if (i % 4 === 3) render();
      await sleep(380);
    }
    render();
    st.textContent = failed ? 'Loaded with ' + failed + ' counters unavailable. Try Refresh in a minute.' : 'Updated ' + new Date().toLocaleString('en-IN');
  }
  render(); load();
  document.getElementById('refresh').addEventListener('click', function () { V = {}; render(); load(); });
});
