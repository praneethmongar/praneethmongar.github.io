/* Live SQL demo for the Retail Data Vault project page.
   Runs entirely in the browser: sql.js (SQLite compiled to WebAssembly) loads
   /projects/gold_demo.db, a 120 KB file of synthetic Gold-layer tables.
   Nothing the visitor types is sent anywhere. The database is opened read-only. */
(function () {
  'use strict';
  var root = document.getElementById('demo');
  if (!root || typeof initSqlJs !== 'function') {
    if (root) { var m = root.querySelector('.d-status'); if (m) m.textContent = 'The live demo needs a modern browser with WebAssembly.'; }
    return;
  }
  var box = root.querySelector('textarea'), runBtn = root.querySelector('[data-run]'), copyBtn = root.querySelector('[data-copy-sql]'),
      status = root.querySelector('.d-status'), out = root.querySelector('.d-out'), schemaEl = root.querySelector('.d-schema'),
      db = null, MAX = 200;

  var PRESETS = {
    stores: "-- Which store is doing best, and is it improving?\nSELECT store_code, sale_month, txn_count, units_sold,\n       ROUND(revenue) AS revenue, avg_basket_value\nFROM gold_store_monthly_performance\nORDER BY store_code, sale_month;",
    floors: "-- The two-floor store: which floor and department earns the most?\nSELECT floor, department,\n       SUM(txn_count) AS transactions,\n       ROUND(SUM(revenue)) AS revenue\nFROM gold_ichoda_floor_performance\nGROUP BY floor, department\nORDER BY revenue DESC;",
    channel: "-- How much of each store's revenue is wholesale vs walk-in retail?\nSELECT store_code, channel, txn_count, units_sold,\n       ROUND(revenue) AS revenue,\n       ROUND(100.0 * revenue / SUM(revenue) OVER (PARTITION BY store_code), 1) AS pct_of_store_revenue\nFROM gold_channel_mix_by_store\nORDER BY store_code, channel;",
    price: "-- 15 items had a price rise in November: what happened to volume?\nSELECT product_code, price_before, price_after,\n       pct_price_change, units_oct, units_nov, pct_volume_change\nFROM gold_price_change_impact\nORDER BY pct_volume_change\nLIMIT 8;",
    stock: "-- What is at or below its reorder level right now?\nSELECT store_code, department, product_code, brand,\n       qty_on_hand, reorder_level\nFROM gold_stockout_risk\nORDER BY qty_on_hand, store_code, product_code\nLIMIT 15;",
    movers: "-- Fastest-growing and fastest-falling products, Oct to Nov\nSELECT product_code, category, subcategory, units_oct, units_nov, pct_change\nFROM gold_product_month_trend\nORDER BY pct_change DESC\nLIMIT 5;"
  };

  function say(t, bad) { status.textContent = t; status.classList.toggle('bad', !!bad); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function render(res, ms) {
    out.innerHTML = '';
    if (!res.length) { say('Query ran. It returned no rows (' + ms + ' ms).'); return; }
    var r = res[0], rows = r.values, shown = rows.slice(0, MAX);
    var h = '<div class="d-scroll" tabindex="0" role="region" aria-label="Query result"><table><thead><tr>' +
      r.columns.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      shown.map(function (row) { return '<tr>' + row.map(function (v) { return '<td' + (typeof v === 'number' ? ' class="n"' : '') + '>' + (v === null ? '<i>null</i>' : esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
    out.innerHTML = h;
    say(rows.length + (rows.length === 1 ? ' row' : ' rows') + ' in ' + ms + ' ms' + (rows.length > MAX ? '. Showing the first ' + MAX + '.' : '.'));
  }

  function run() {
    if (!db) { say('The demo database is still loading.', true); return; }
    var sql = box.value.trim();
    var body = sql.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim().replace(/;\s*$/, '');
    if (!body) { say('Type a query first.', true); return; }
    if (!/^(select|with)\b/i.test(body)) { say('This demo only runs SELECT queries.', true); out.innerHTML = ''; return; }
    if (body.indexOf(';') !== -1) { say('Run one query at a time.', true); out.innerHTML = ''; return; }
    runBtn.classList.remove('nudge'); out.innerHTML = ''; out.classList.remove('flash');
    say('Running…'); runBtn.disabled = true;
    setTimeout(function () { // a short pause so the visitor sees that the click did something
      try {
        var t0 = performance.now(), res = db.exec(body), ms = Math.max(1, Math.round(performance.now() - t0));
        render(res, ms);
      } catch (e) { out.innerHTML = ''; say('SQL error: ' + e.message, true); }
      runBtn.disabled = false; out.classList.add('flash');
      if (out.scrollIntoView) out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 220);
  }

  function showSchema() {
    var t = db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name");
    var html = '';
    (t[0] ? t[0].values : []).forEach(function (r) {
      var name = r[0], cols = db.exec('PRAGMA table_info(' + name + ')')[0].values.map(function (c) { return c[1]; });
      var n = db.exec('SELECT COUNT(*) FROM ' + name)[0].values[0][0];
      html += '<li><code>' + esc(name) + '</code> <span>' + n + ' rows</span><br><small>' + esc(cols.join(', ')) + '</small></li>';
    });
    schemaEl.innerHTML = html;
  }

  root.addEventListener('click', function (e) {
    var p = e.target.closest('[data-preset]');
    if (p) {
      box.value = PRESETS[p.getAttribute('data-preset')];
      [].forEach.call(root.querySelectorAll('[data-preset]'), function (b) { b.setAttribute('aria-pressed', b === p ? 'true' : 'false'); });
      say('Question loaded. Press Run query to see the answer.'); out.innerHTML = ''; runBtn.classList.add('nudge'); runBtn.focus();
      return;
    }
  });
  runBtn.addEventListener('click', run);
  box.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); } });
  box.addEventListener('input', function () { runBtn.classList.add('nudge'); [].forEach.call(root.querySelectorAll('[data-preset]'), function (b) { b.setAttribute('aria-pressed', 'false'); }); });
  var copyMsg = root.querySelector('.cc-msg'), copyIcon = copyBtn.innerHTML, copyTimer,
      checkIcon = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  copyBtn.addEventListener('click', function () {
    function done(ok) {
      clearTimeout(copyTimer);
      copyBtn.classList.toggle('ok', ok); copyBtn.innerHTML = ok ? checkIcon : copyIcon; copyMsg.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
      if (!ok) { box.focus(); box.select(); }
      copyTimer = setTimeout(function () { copyBtn.classList.remove('ok'); copyBtn.innerHTML = copyIcon; copyMsg.textContent = ''; }, 2000);
    }
    var t = box.value;
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(false); }); else done(false);
  });

  say('Loading the demo database…');
  runBtn.disabled = true;
  initSqlJs({ locateFile: function (f) { return '/assets/vendor/' + f; } }).then(function (SQL) {
    return fetch('/projects/gold_demo.db').then(function (r) { if (!r.ok) throw new Error('database not found'); return r.arrayBuffer(); }).then(function (buf) {
      db = new SQL.Database(new Uint8Array(buf));
      db.exec('PRAGMA query_only = ON');
      showSchema();
      runBtn.disabled = false;
      box.value = PRESETS.stores;
      root.querySelector('[data-preset="stores"]').setAttribute('aria-pressed', 'true');
      root.setAttribute('data-ready', '1');
      say('Ready. Pick a question above, or press Run query.');
      runBtn.classList.add('nudge');
    });
  }).catch(function (e) { say('Could not load the demo: ' + e.message, true); });
}());
