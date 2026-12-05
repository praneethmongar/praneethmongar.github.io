/* Homepage interactions: case studies, skills filter, Data Vault demo, read aloud, certificate. */
var CASES = [
 {art:"dv",tags:["Snowflake","Data Vault","Stored procedures","SQL","Azure DevOps","Git","CI/CD","Job scheduler"],tag:"Flagship", name:"Data Vault 2.0 ingestion for 17+ ERP systems",
  pitch:"I took each ERP system from raw data profiling to production support on one reusable Data Vault 2.0 model in Snowflake, and repeated the same proven pattern 17+ times.",
  stats:[["17+","ERP systems on one model"],["4","environments: Dev, QA, Pre-Prod, Prod"],["1 to 2 weeks","of post go-live support per ERP"]],
  phases:[
   ["Understand",["Profiled and analysed the data in each ERP source","Did source-to-target mapping analysis"]],
   ["Align",["Found gaps between the source data and the mapping","Raised each gap as an ADO ticket","Presented and discussed them with the business"]],
   ["Build",["Developed HUB, LINK and SAT objects","Wrote the load stored procedures","Ran initial unit testing"]],
   ["Ship",["Set up loads in the scheduler integrated with Snowflake","Kept code in GitHub","Promoted through ADO pipelines: Dev, QA, Pre-Prod, Prod"]],
   ["Verify",["Took part in SIT, UAT and smoke testing","Joined the result meetings with the business"]],
   ["Operate",["Checked the loaded data was correct and refreshed the Snowflake load dashboard","Ran orphan analysis, since satellite data changes often, and explained the causes","Documented findings daily for production support"]]
  ],
  out:"The same Data Vault 2.0 model and delivery pattern carried 17+ ERP systems to production, each with documented support findings."},
 {tags:["Azure Data Factory","SQL","Stored procedures"],tag:"Current", name:"Legacy system to new ERP platform migration",
  pitch:"A data migration that moves business data from a legacy system into a new ERP platform on a fixed business timeline.",
  stages:[["Legacy system","source"],["Azure Data Factory","pipelines"],["SQL stored procedures","transformation",1],["New ERP platform","target"]],
  did:["Build and manage the Azure Data Factory pipelines between source and target environments.","Write and tune the stored procedures that handle transformation logic.","Turn requirements from data architects and the platform team into ETL workflows built to scale."],
  ran:["Monitor pipeline runs daily and fix failures before they reach downstream processes.","Keep configuration, transformation logic and data flow documented for support.","Land data accurately within the timelines agreed with the business."],
  out:"Data reaches the target accurately and on schedule, with a clear reference document for the support team."},
 {tags:["Snowflake","Snow SQL","SQL"],tag:"Migration", name:"SAS to Snowflake for supply chain analytics",
  pitch:"I led the move of legacy SAS workflows to Snowflake and redesigned the data architecture for cloud based, scalable analytics.",
  stages:[["Legacy SAS workflows","source"],["Redesigned architecture","cloud design",1],["Snowflake","warehouse"],["Supply chain analytics","consumers"]],
  did:["Led the migration end to end.","Redesigned the data architecture for the cloud instead of copying the old structure.","Worked across project managers, engineers and QA to bring analytics into the development cycle."],
  ran:["Tuned SQL across large Snowflake datasets.","Kept processing inside SLA limits and improved pipeline throughput."],
  out:"Analytics for the supply chain domain now run on a scalable cloud platform instead of legacy SAS."},
  {tags:["Python"],tag:"Award", name:"Python validation framework and the INSTA Award",
  pitch:"An automated test framework that re-runs the full test suite on pre-prod and production data during SIT and UAT.",
  stages:[["Failed test case","raised in testing"],["Trace to data gap","pre-prod and prod"],["Code update","latest business logic",1],["Python framework","full test suite re-run",1],["Results","pre-prod and prod"]],
  did:["Handled every failed test case clarification on the spot during live demos.","Traced issues back to data gaps in pre-prod and prod environments.","Coordinated instant code updates to reflect changes in business logic."],
  ran:["Built the Python framework to re-run the full suite on both environments.","Delivered faster and more accurate test results."],
  out:"The framework cut QA effort by 30%, and the delivery earned an INSTA Award from Infosys."}
];

var ART={dv:'<svg class="lg" viewBox="0 0 800 130" role="img" aria-label="17 ERP sources flow into one reusable Data Vault 2.0 model in Snowflake and then to production"><defs><linearGradient id="agL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--b1)"/><stop offset="1" stop-color="var(--b2)"/></linearGradient></defs><rect width="800" height="130" fill="url(#agL)"/>'+
 (function(){var o='';for(var i=0;i<18;i++){var x=36+(i%6)*28,y=20+Math.floor(i/6)*28;if(i<17)o+='<rect x="'+x+'" y="'+y+'" width="22" height="22" rx="5" fill="var(--b-ink)" fill-opacity=".22" stroke="var(--b-ink)" stroke-opacity=".6"/>';else o+='<text x="'+(x+11)+'" y="'+(y+16)+'" text-anchor="middle" font-size="16" fill="var(--b-ink)">+</text>'}return o})()+
 '<g fill="var(--b-ink)" text-anchor="middle"><text class="m" x="117" y="118" font-size="11" opacity=".85">17+ ERP sources</text></g>'+
 '<path class="flowline" d="M215 59H262" stroke="var(--b-ink)" stroke-width="2" fill="none" opacity=".8"/><polygon points="262,53 273,59 262,65" fill="var(--b-ink)" opacity=".8"/>'+
 '<rect x="275" y="24" width="210" height="70" rx="12" fill="var(--b-hot)" fill-opacity=".25" stroke="var(--b-hot)" stroke-width="1.5"/>'+
 '<text x="380" y="43" text-anchor="middle" font-size="13" font-weight="600" fill="var(--b-ink)">Data Vault 2.0</text>'+
 '<g stroke="var(--b-ink)" stroke-opacity=".7" fill="var(--b-ink)" fill-opacity=".12"><rect x="287" y="54" width="56" height="28" rx="7"/><rect x="352" y="54" width="56" height="28" rx="7"/><rect x="417" y="54" width="56" height="28" rx="7"/></g>'+
 '<g class="m" fill="var(--b-ink)" text-anchor="middle" font-size="11"><text class="m" x="315" y="72">HUB</text><text class="m" x="380" y="72">LINK</text><text class="m" x="445" y="72">SAT</text></g>'+
 '<text class="m" x="380" y="118" text-anchor="middle" font-size="11" fill="var(--b-ink)" opacity=".85">one reusable model</text>'+
 '<path class="flowline" d="M485 59H520" stroke="var(--b-ink)" stroke-width="2" fill="none" opacity=".8"/><polygon points="520,53 531,59 520,65" fill="var(--b-ink)" opacity=".8"/>'+
 '<rect x="533" y="34" width="110" height="50" rx="10" fill="var(--b-ink)" fill-opacity=".12" stroke="var(--b-ink)" stroke-opacity=".6"/><text x="588" y="56" text-anchor="middle" font-size="14" font-weight="600" fill="var(--b-ink)">Snowflake</text><text class="m" x="588" y="72" text-anchor="middle" font-size="10" fill="var(--b-ink)" opacity=".8">warehouse</text>'+
 '<path class="flowline" d="M643 59H672" stroke="var(--b-ink)" stroke-width="2" fill="none" opacity=".8"/><polygon points="672,53 683,59 672,65" fill="var(--b-ink)" opacity=".8"/>'+
 '<rect x="686" y="34" width="90" height="50" rx="10" fill="var(--b-hot)" fill-opacity=".25" stroke="var(--b-hot)" stroke-width="1.5"/><text x="731" y="56" text-anchor="middle" font-size="14" font-weight="600" fill="var(--b-ink)">Prod</text><text class="m" x="731" y="72" text-anchor="middle" font-size="10" fill="var(--b-ink)" opacity=".8">via ADO</text></svg>'+
 '<svg class="sm" viewBox="0 0 360 120" role="img" aria-label="17 ERP sources flow into one reusable Data Vault 2.0 model"><defs><linearGradient id="agS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--b1)"/><stop offset="1" stop-color="var(--b2)"/></linearGradient></defs><rect width="360" height="120" fill="url(#agS)"/>'+
 (function(){var o='';for(var i=0;i<18;i++){var x=20+(i%6)*18,y=14+Math.floor(i/6)*18;if(i<17)o+='<rect x="'+x+'" y="'+y+'" width="14" height="14" rx="4" fill="var(--b-ink)" fill-opacity=".22" stroke="var(--b-ink)" stroke-opacity=".6"/>';else o+='<text x="'+(x+7)+'" y="'+(y+11)+'" text-anchor="middle" font-size="12" fill="var(--b-ink)">+</text>'}return o})()+
 '<text class="m" x="72" y="92" text-anchor="middle" font-size="10" fill="var(--b-ink)" opacity=".85">17+ ERP sources</text>'+
 '<path class="flowline" d="M140 46H166" stroke="var(--b-ink)" stroke-width="2" fill="none" opacity=".8"/><polygon points="166,40 176,46 166,52" fill="var(--b-ink)" opacity=".8"/>'+
 '<rect x="180" y="14" width="160" height="76" rx="12" fill="var(--b-hot)" fill-opacity=".25" stroke="var(--b-hot)" stroke-width="1.5"/><text x="260" y="34" text-anchor="middle" font-size="12" font-weight="600" fill="var(--b-ink)">Data Vault 2.0</text>'+
 '<g stroke="var(--b-ink)" stroke-opacity=".7" fill="var(--b-ink)" fill-opacity=".12"><rect x="188" y="46" width="44" height="26" rx="6"/><rect x="238" y="46" width="44" height="26" rx="6"/><rect x="288" y="46" width="44" height="26" rx="6"/></g>'+
 '<g fill="var(--b-ink)" text-anchor="middle" font-size="10"><text class="m" x="210" y="63">HUB</text><text class="m" x="260" y="63">LINK</text><text class="m" x="310" y="63">SAT</text></g>'+
 '<text class="m" x="260" y="108" text-anchor="middle" font-size="10" fill="var(--b-ink)" opacity=".85">one reusable model</text></svg>'};
var ICONS=['<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/>','<path d="M4 5h16v11H10l-5 4v-4H4z"/>','<rect x="3" y="12" width="7" height="7" rx="1"/><rect x="14" y="12" width="7" height="7" rx="1"/><rect x="8.5" y="4" width="7" height="7" rx="1"/>','<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>','<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>','<path d="M3 12h4l2-6 4 12 2-6h6"/>'];
function icon(k){return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[k]+'</svg>'}
var walkT=null;
function stopWalk(){if(walkT){clearInterval(walkT);walkT=null}var w=document.getElementById('walk');if(w)w.textContent='Play walkthrough'}
function focusStep(n){var ph=document.getElementById('phases');if(!ph)return;[].forEach.call(ph.children,function(c,k){var on=(k===n);c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')});if(n<0)ph.removeAttribute('data-focus');else ph.setAttribute('data-focus','1')}
function wirePhases(){
  var ph=document.getElementById('phases'); if(!ph) return;
  stopWalk();
  var sc=-1;
  [].forEach.call(ph.children,function(c,k){
    function pick(){stopWalk();sc=(sc===k)?-1:k;focusStep(sc)}
    c.addEventListener('click',pick);
    c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}});
  });
  var w=document.getElementById('walk');
  w.addEventListener('click',function(){
    if(walkT){stopWalk();return}
    var k=0;sc=0;focusStep(0);w.textContent='Pause';
    walkT=setInterval(function(){k++;if(k>=ph.children.length){stopWalk();sc=-1;focusStep(-1);return}sc=k;focusStep(k)},1800);
  });
}
var tabs=document.getElementById('tabs'), panel=document.getElementById('panel');
function li(a){return a.map(function(x){return '<li>'+x+'</li>'}).join('')}
var cur=0;
function render(i){
  cur=i;
  var p=CASES[i];
  [].forEach.call(tabs.children,function(b,j){b.setAttribute('aria-selected',j===i?'true':'false')});
  var flow=(p.stages||[]).map(function(s,k){
    return (k?'<span class="arrow" aria-hidden="true">→</span>':'')+'<div class="stage'+(s[2]?' hot':'')+'"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('');
  var body;
  if(p.phases){
    body=(p.stats?'<div class="statrow">'+p.stats.map(function(x){return '<div><span class="num">'+x[0]+'</span><small>'+x[1]+'</small></div>'}).join('')+'</div>':'')+
      '<div class="walk"><button type="button" class="ghost" id="walk">Play walkthrough</button><span class="walknote">Or select a step to focus on it.</span></div>'+
      '<div class="phases" id="phases">'+p.phases.map(function(ph,k){return '<div class="phase" role="button" tabindex="0" aria-pressed="false"><div class="phase-head"><div><span class="label">Step '+(k+1)+'</span><h4>'+ph[0]+'</h4></div>'+icon(k)+'</div><ul>'+li(ph[1])+'</ul></div>'}).join('')+'</div>';
  } else {
    body='<div class="flow">'+flow+'</div>'+
      '<div class="cols"><div><span class="label">What I did</span><ul>'+li(p.did)+'</ul></div>'+
      '<div><span class="label">How it runs</span><ul>'+li(p.ran)+'</ul></div></div>';
  }
  panel.innerHTML=
    '<div class="project-top"><h3>'+p.name+'</h3><p>'+p.pitch+'</p></div>'+(p.art?'<div class="case-art">'+ART[p.art]+'</div>':'')+body+
    '<div class="outcome"><span class="label">Outcome</span><p>'+p.out+'</p></div>';
  if(p.phases) wirePhases(); else stopWalk();
}
CASES.forEach(function(p,i){
  var b=document.createElement('button');
  b.className='tab'; b.type='button'; b.setAttribute('role','tab');
  b.innerHTML='<span class="tag">'+p.tag+'</span>'+p.name;
  b.addEventListener('click',function(){render(i)});
  tabs.appendChild(b);
});
render(0);
tabs.addEventListener('keydown',function(e){
  var k=e.key; if(k!=='ArrowRight'&&k!=='ArrowLeft'&&k!=='ArrowDown'&&k!=='ArrowUp')return;
  e.preventDefault();
  var n=(cur+((k==='ArrowRight'||k==='ArrowDown')?1:-1)+CASES.length)%CASES.length;
  render(n); tabs.children[n].focus();
});

document.getElementById('copy').addEventListener('click',function(){
  var btn=this, el=document.getElementById('email');
  function sel(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Selected, press copy'}
  try{navigator.clipboard.writeText(el.textContent).then(function(){btn.textContent='Copied'},sel)}catch(e){sel()}
});

var sel={}, bar=document.getElementById('filterbar');
function matches(t){var k=Object.keys(sel);return !k.length||t.some(function(x){return sel[x]})}
function applyFilter(){
  var keys=Object.keys(sel);
  [].forEach.call(tabs.children,function(b,j){b.classList.toggle('dim',!matches(CASES[j].tags))});
  [].forEach.call(document.querySelectorAll('.job[data-tags]'),function(j){j.classList.toggle('dim',!matches(j.getAttribute('data-tags').split('|')))});
  bar.textContent='';
  if(!keys.length){bar.textContent='';return}
  var n=CASES.filter(function(c){return matches(c.tags)}).length;
  var first=CASES.findIndex(function(c){return matches(c.tags)});
  if(first>-1&&!matches(CASES[cur].tags)) render(first);
  var msg=document.createElement('span');
  msg.textContent=n?('Used in '+n+' of '+CASES.length+' case studies: '+keys.join(', ')+'.'):('Listed on my resume, with no case study here yet: '+keys.join(', ')+'.');
  var clr=document.createElement('button');clr.type='button';clr.className='linkbtn';clr.textContent='Clear';
  clr.addEventListener('click',function(){sel={};[].forEach.call(document.querySelectorAll('[data-skill]'),function(c){c.setAttribute('aria-pressed','false')});applyFilter()});
  bar.appendChild(msg);bar.appendChild(clr);
}
[].forEach.call(document.querySelectorAll('[data-skill]'),function(c){
  c.addEventListener('click',function(){
    var k=c.getAttribute('data-skill');
    if(sel[k])delete sel[k];else sel[k]=1;[].forEach.call(document.querySelectorAll('[data-skill]'),function(o){if(o.getAttribute('data-skill')===k)o.setAttribute('aria-pressed',sel[k]?'true':'false')});
    applyFilter();
  });
});
applyFilter();

[].forEach.call(document.querySelectorAll('[data-go]'),function(b){
  b.addEventListener('click',function(){
    var el=document.getElementById(b.getAttribute('data-go'));
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(el) el.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});
  });
});


(function(){
  var dlg=document.getElementById('certdlg'), open=document.getElementById('certopen'), img=document.getElementById('certimg');
  open.addEventListener('click',function(){
    dlg.querySelector('img').src=img.src;
    try{dlg.showModal()}catch(e){}
  });
  document.getElementById('certclose').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
(function(){
  var D={
    hub:{c:'var(--hub)',title:'Hub: the business key',body:'A hub stores each unique business key once, with its load date and record source. Every ERP system follows the same hub pattern.',mine:'I built the hub objects and the stored procedures that load them.'},
    link:{c:'var(--link)',title:'Link: the relationship',body:'A link stores the relationship between hubs, such as a customer and an order. It holds the keys and load details only, so a changed relationship adds a row and leaves old rows untouched.',mine:'I built the link objects and their load stored procedures.'},
    sat:{c:'var(--sat)',title:'Satellite: the history',body:'A satellite stores the descriptive attributes of a hub or link, with a load date. When a source record changes, a new row is added, so the full history is kept. Orphan analysis checks that every satellite row has a parent key.',mine:'I built the satellite objects, then ran orphan analysis on frequently changing satellite data and documented the causes for production support.'}
  };
  var box=document.getElementById('dvdetail'), nodes=[].slice.call(document.querySelectorAll('.dvn'));
  function show(g){
    var k=g.getAttribute('data-n'), x=D[k];
    nodes.forEach(function(n){n.classList.toggle('sel',n===g)});
    box.textContent='';
    var l=document.createElement('span');l.className='label';l.textContent='Selected block';
    var h=document.createElement('h3');h.textContent=x.title;h.style.color=x.c;
    var p=document.createElement('p');p.textContent=x.body;
    var m=document.createElement('p');m.className='mine';m.textContent=x.mine;
    box.appendChild(l);box.appendChild(h);box.appendChild(p);box.appendChild(m);
  }
  nodes.forEach(function(g){
    g.addEventListener('click',function(){show(g)});
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(g)}});
  });
  show(nodes[0]);

  var states=[['2026-01-05','Active'],['2026-02-12','On hold'],['2026-03-03','Active'],['2026-04-20','Closed'],['2026-05-11','Active'],['2026-06-02','On hold']];
  var n=1, body=document.getElementById('simbody'), cnt=document.getElementById('simcount'), btn=document.getElementById('simchange'), satA=nodes[3];
  function paint(){
    body.textContent='';
    states.slice(0,n).forEach(function(r,i){
      var tr=document.createElement('tr'); if(i===n-1&&n>1) tr.className='new';
      ['CUST-1001',r[0],r[1]].forEach(function(v){var td=document.createElement('td');td.textContent=v;tr.appendChild(td)});
      body.appendChild(tr);
    });
    cnt.textContent='Hub rows: 1. Satellite rows: '+n+'.';
    btn.disabled=n>=states.length;
  }
  btn.addEventListener('click',function(){
    if(n>=states.length)return; n++; paint(); show(satA);
  });
  document.getElementById('simreset').addEventListener('click',function(){n=1;paint()});
  paint();
})();

(function(){
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  [].forEach.call(document.querySelectorAll('.proof .num'),function(el){
    var m=el.textContent.match(/^(\d+)(.*)$/); if(!m)return;
    var target=+m[1], c=document.createElement('span'); c.className='cnt'; c.textContent=String(target);
    el.textContent=''; el.appendChild(c); el.appendChild(document.createTextNode(m[2]));
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return; io.disconnect(); var t0=null;
      function step(t){if(t0===null)t0=t;var p=Math.min(1,(t-t0)/900);c.textContent=String(Math.round(target*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(step)}
      requestAnimationFrame(step);
    })},{threshold:.6});
    io.observe(el);
  });
})();
(function(){
  var navEl=document.querySelector('.nav');
  if(navEl){var upd=function(){navEl.classList.toggle('more',navEl.scrollWidth>navEl.clientWidth+2&&navEl.scrollLeft+navEl.clientWidth<navEl.scrollWidth-2)};navEl.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);window.addEventListener('load',upd);upd();}
  var ids=['proj-h','oss-h','exp-h','skills-h','blog-h','contact-h'], btns={};
  [].forEach.call(document.querySelectorAll('.nav button[data-go]'),function(b){btns[b.getAttribute('data-go')]=b});
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var id=e.target.getAttribute('aria-labelledby');
    Object.keys(btns).forEach(function(k){btns[k].setAttribute('aria-current',k===id?'true':'false')});
  })},{rootMargin:'-25% 0px -65% 0px'});
  ids.forEach(function(id){var h=document.getElementById(id);var sec=h&&h.closest('section');if(sec)io.observe(sec)});
})();

(function(){
  if(!window.PMListen)return;
  var b1=document.getElementById('listen'), b2=document.getElementById('listen2');
  var SECS=[
   {t:'Introduction',sel:'.hero',say:[
    'Hello, and thank you for visiting my portfolio.',
    'I am Praneeth Mongar, a data engineer with more than four years of experience building E T L and E L T pipelines and cloud data warehouses on Microsoft Azure and Snowflake.',
    'I work with Azure Data Factory, Snowflake, S Q L and Python, and I own pipelines from ingestion through to production support.']},
   {t:'Results',sel:'section[aria-labelledby="proof-h"]',say:[
    'Here is what my work has delivered.',
    'I loaded more than seventeen E R P systems into one Data Vault two point oh model on Snowflake.',
    'I built a Python validation framework that cut Q A effort by thirty percent.',
    'And I received an INSTA Award, a Certificate of Appreciation from Infosys, in November twenty twenty five.']},
   {t:'Selected work',sel:'section[aria-labelledby="proj-h"]',enter:function(){if(typeof cur!=='undefined'&&cur!==0)render(0)},say:[
    'My flagship project is a Data Vault two point oh ingestion for more than seventeen E R P systems on Snowflake.',
    'For each system, I started with data profiling and mapping analysis, found the gaps between the source data and the mapping, raised them as A D O tickets, and discussed them with the business.',
    'Then I built the hub, link and satellite objects and their load stored procedures, and ran initial unit testing.',
    'I set up the loads in the scheduler integrated with Snowflake, kept the code in GitHub, and promoted it through dev, Q A, pre prod and prod using A D O pipelines.',
    'I took part in S I T, U A T and smoke testing, and joined the result meetings with the business.',
    'After each go live, I spent one to two weeks checking that the data was correct, refreshing the Snowflake load dashboard, and running orphan analysis, because satellite data changes often. I documented the findings every day for production support.',
    'My current project moves data from a legacy system to a new E R P platform, using Azure Data Factory pipelines and S Q L stored procedures.',
    'Earlier, I led the migration of legacy S A S workflows to Snowflake for supply chain analytics.']},
   {t:'Project',sel:'section[aria-labelledby="oss-h"]',say:[
    'Outside work, I built an open source project called Retail Data Vault.',
    'It loads raw store sales files into a Data Vault two point oh model, and answers business questions with tested views.',
    'It has sixteen automated tests, and a live S Q L demo that runs in your browser on synthetic data.']},
   {t:'Data model',sel:'section[aria-labelledby="dv-h"]',say:[
    'The Data Vault model keeps business keys in hubs, relationships in links, and history in satellites.',
    'When a source record changes, a new satellite row is added, so the full history is kept. You can try this yourself with the button on this page.']},
   {t:'Experience',sel:'section[aria-labelledby="exp-h"]',say:[
    'I am a Senior Systems Engineer at Infosys in Hyderabad, since April twenty twenty five.',
    'Before that, I worked as a Systems Engineer and Snowflake Developer from March twenty twenty three to April twenty twenty five, and I joined as a trainee in Mysore in October twenty twenty two.',
    'I hold a B Tech in Computer Science and Engineering, 2018 to 2022, from Kamala Institute of Technology and Science, Karimnagar, affiliated to JNTUH. My CGPA is 6.6.']},
   {t:'Recognition',sel:'section[aria-labelledby="rec-h"]',say:[
    'I received an INSTA Award, a Certificate of Appreciation, from Infosys in November twenty twenty five, for hard work and effort in project delivery.']},
   {t:'Skills',sel:'section[aria-labelledby="skills-h"]',say:[
    'My core stack is Azure Data Factory, Snowflake, S Q L and Python.',
    'I also work with Data Vault modelling, Azure DevOps, C I C D and Git, and I have a big data foundation in Spark, Scala, Hadoop and Hive.']},
   {t:'Contact',sel:'section[aria-labelledby="contact-h"]',say:[
    'Thank you for listening.',
    'You can email me or find me on LinkedIn using the links at the bottom of this page, and you can download my resume as a P D F.']},
  ];
  PMListen.init({sections:SECS,buttons:[b1,b2],region:'Audio player for this profile',label:{el:document.querySelector('#listen2 span'),text:'Listen to my profile (about {min} min)'}});
})();
