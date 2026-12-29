(function(){var d=document;
try{var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('on');setTimeout(function(){t.style.transitionDelay='0ms'},1400);io.unobserve(t)}})},{threshold:.12});d.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)})}catch(e){d.querySelectorAll('.rv').forEach(function(el){el.classList.add('on')})}
var nav=d.querySelector('nav'),b=d.querySelector('.burger');

var q=new URLSearchParams(location.search),cards=d.querySelectorAll('[data-trip]');
if(cards.length){var f={where:q.get('where')||'',style:q.get('style')||'',who:q.get('who')||'',when:q.get('when')||''},n=0,ch=d.getElementById('chips');
cards.forEach(function(c){var ok=Object.keys(f).every(function(k){return !f[k]||(c.dataset[k]||'').indexOf(f[k])>-1});c.style.display=ok?'':'none';if(ok)n++});
var e=d.getElementById('empty');if(e)e.style.display=n?'none':'block';
if(ch){var any=false;Object.keys(f).forEach(function(k){if(f[k]){any=true;var s=d.createElement('span');s.className='chip';s.textContent=f[k];ch.appendChild(s)}});
if(any){var a=d.createElement('a');a.className='chip';a.href='trips.html';a.textContent='Clear filters';a.style.cssText='background:var(--acc);color:#fff';ch.appendChild(a)}}}
var tr=q.get('trip'),m=d.getElementById('message');if(tr&&m)m.value="I'm interested in: "+tr+".";
d.querySelectorAll('form[data-thanks]').forEach(function(fm){fm.addEventListener('submit',function(ev){ev.preventDefault();var t=d.createElement('div');t.className='thanks';t.textContent=fm.dataset.thanks;fm.replaceWith(t)})});
var rm=matchMedia('(prefers-reduced-motion:reduce)'),EASE='cubic-bezier(.2,.7,.2,1)';
function shut(el){var sm=el.querySelector('summary'),cs=getComputedStyle(el);return sm.offsetHeight+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth)}
function go(el,opening){var from=el.offsetHeight;if(el._a)el._a.cancel();el.style.overflow='hidden';var to;
if(opening){el.open=true;el._closing=false;to=el.offsetHeight}else{el._closing=true;to=shut(el)}
el._a=el.animate({height:[from+'px',to+'px']},{duration:opening?520:420,easing:EASE});
el._a.onfinish=function(){if(!opening)el.open=false;el._closing=false;el._a=null;el.style.overflow='';el.style.height=''}}
d.querySelectorAll('details').forEach(function(el){el.querySelector('summary').addEventListener('click',function(ev){if(rm.matches||!el.animate)return;ev.preventDefault();go(el,!(el.open&&!el._closing))})});
var root=d.documentElement,tb=d.querySelector('.theme');
function cur(){return root.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}
function sync(){if(!tb)return;var dk=cur()==='dark';tb.setAttribute('aria-pressed',dk);tb.setAttribute('aria-label',dk?'Switch to light mode':'Switch to dark mode')}
if(tb){sync();tb.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';root.classList.add('tt');root.dataset.theme=n;try{localStorage.setItem('tn-theme',n)}catch(e){}sync();setTimeout(function(){root.classList.remove('tt')},500)})}
if(nav){var st=function(){nav.classList.toggle('stuck',window.scrollY>40)};st();addEventListener('scroll',st,{passive:true})}
/* ===== MOBILE NAVIGATION (NB-style) ===== */
var MM=[['Ways to go',[['Small Group','ways-to-go.html#small-group'],['Bespoke','ways-to-go.html#bespoke'],['Self-Guided','ways-to-go.html#self-guided']]],
['Destinations',[['All destinations','destinations.html'],['Morocco','destinations.html#morocco'],['Greece','destinations.html#greece'],['Kenya','destinations.html#kenya'],['Japan','destinations.html#japan'],['Rwanda','destinations.html#rwanda'],['Iceland','destinations.html#iceland'],['Peru','destinations.html#peru'],['Italy','destinations.html#italy'],['Vietnam','destinations.html#vietnam'],['Norway','destinations.html#norway']]],
['Trips',[['All trips','trips.html'],['Cycling trips','trips.html?style=Cycling'],['Walking trips','trips.html?style=Walking'],['Safari trips','trips.html?style=Safari']]],
['Stories',[['Traveller stories','stories.html'],['Press','about.html#press']]],
['About',[['Our story','about.html#story'],['Designers','about.html#designers'],['Activity levels','faq.html#levels'],['Our bikes','faq.html#bikes'],['FAQ','faq.html#faq']]]],
FC=[2,2,2,1,1],
CH='<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l4 4 4-4"/></svg>',
AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
function opts(a){return a.map(function(x){return '<option>'+x+'</option>'}).join('')}
var mh='<div class="m-bar"><a class="m-logo" href="index.html"><div class="m-mark"><span>TN</span></div><span class="m-logo-text">Terra Nomad</span></a><button class="m-burger" id="mBurger" type="button" aria-label="Menu" aria-expanded="false"><div class="m-line"></div><div class="m-line"></div><div class="m-line"></div></button></div><div class="m-overlay" id="mOverlay">';
MM.forEach(function(g,i){mh+='<div class="m-wrap"><div class="m-item"><div class="m-trigger" role="button" tabindex="0" aria-expanded="false"><span class="m-label">'+g[0]+'</span><span class="m-icon">'+CH+'</span></div><div class="m-sub">'+g[1].map(function(s,j){return '<a class="m-subitem'+(j<FC[i]?' featured':'')+'" href="'+s[1]+'"><span class="sub-label">'+s[0]+'</span><span class="sub-arrow">\u2192</span></a>'}).join('')+'</div></div></div>'});
mh+='<div class="m-contact"><div class="m-contact-divider">Get in touch</div><a class="m-contact-item" href="tel:+18005550142"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 1h3l1.5 4-2 1.2a9 9 0 004.3 4.3L11 8.5 15 10v3a1 1 0 01-1 1C6.2 14 2 9.8 2 5a1 1 0 011-1z"/></svg>+1 (800) 555-0142</a><a class="m-contact-item" href="mailto:hello@terranomad.example"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="14" height="10" rx="1"/><path d="M1 4l7 5 7-5"/></svg>hello@terranomad.example</a><button class="m-contact-item" id="mTheme" type="button"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"/></svg><span></span></button></div></div>';
mh+='<div class="m-cta visible" id="mCta"><button type="button">Plan my trip '+AR+'</button></div>';
mh+='<div class="m-mo" id="mModal"><div class="m-modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><button class="m-close" type="button" aria-label="Close">&#x2715;</button><div class="m-eyebrow">Trip enquiry</div><h2 id="mTitle">Plan my trip</h2><p class="m-msub">Tell us about your dream trip. A trip designer reviews every enquiry personally.</p><form id="mForm"><div class="m-fs"><div class="m-fl">Your details</div><div class="m-fg"><div class="m-ff"><label>Full name</label><input type="text" name="name" placeholder="Your name" required autocomplete="name"></div><div class="m-ff"><label>Phone</label><input type="tel" name="phone" placeholder="+1" autocomplete="tel"></div><div class="m-ff full"><label>Email</label><input type="email" name="email" placeholder="your@email.com" required autocomplete="email"></div></div></div><div class="m-fs"><div class="m-fl">Your trip</div><div class="m-fg"><div class="m-ff full"><label>Destination</label><select name="where"><option value="">Select...</option>'+opts(MM[1][1].slice(1).map(function(x){return x[0]}).concat(['Not sure yet']))+'</select></div><div class="m-ff full"><label>Travel style</label><select name="style"><option value="">Select...</option>'+opts(['Small group','Bespoke','Self-guided'])+'</select></div><div class="m-ff"><label>Travellers</label><select name="who"><option value="">Select...</option>'+opts(['1','2','3\u20134','5+'])+'</select></div><div class="m-ff"><label>When</label><select name="when"><option value="">Select...</option>'+opts(['Spring 2027','Summer 2027','Autumn 2027','Just exploring'])+'</select></div><div class="m-ff full"><label>Tell us about your trip</label><textarea name="message" placeholder="Pace, interests, must-haves, anything else we should know..."></textarea></div></div></div><button class="m-submit" type="submit">Send enquiry \u2192</button><div class="m-note">A trip designer replies within one working day. No sales team, no handoffs.</div></form></div></div>';
var mw=d.createElement('div');mw.innerHTML=mh;while(mw.firstChild)d.body.appendChild(mw.firstChild);
if(/plan-my-trip/.test(location.pathname))d.body.classList.add('no-mcta');
var mo=d.getElementById('mOverlay'),mb=d.getElementById('mBurger'),mc=d.getElementById('mCta'),mm=d.getElementById('mModal'),mt=d.getElementById('mTheme'),mOpen=false,mSub=null;
function mMenu(f){mOpen=typeof f==='boolean'?f:!mOpen;mb.classList.toggle('open',mOpen);mo.classList.toggle('open',mOpen);mc.classList.toggle('visible',!mOpen);mb.setAttribute('aria-expanded',mOpen);d.body.style.overflow=mOpen?'hidden':''}
function mClose(){mm.classList.remove('open');d.body.style.overflow='';mc.classList.add('visible')}
mb.addEventListener('click',function(){mMenu()});
mo.querySelectorAll('.m-trigger').forEach(function(t){function tg(){var it=t.parentNode;if(mSub===it){it.classList.remove('open');mSub=null}else{if(mSub)mSub.classList.remove('open');it.classList.add('open');mSub=it}mo.querySelectorAll('.m-trigger').forEach(function(x){x.setAttribute('aria-expanded',x.parentNode.classList.contains('open'))})}
t.addEventListener('click',tg);t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
mo.querySelectorAll('.m-subitem').forEach(function(a){a.addEventListener('click',function(){mMenu(false)})});
mc.querySelector('button').addEventListener('click',function(){if(mOpen)mMenu(false);mm.classList.add('open');d.body.style.overflow='hidden'});
mm.querySelector('.m-close').addEventListener('click',mClose);
mm.addEventListener('click',function(e){if(e.target===mm)mClose()});
mm.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var t=d.createElement('div');t.className='m-thanks';t.textContent='Thank you! A Terra Nomad designer will reply within one working day.';e.target.replaceWith(t)});
function mLab(){mt.querySelector('span').textContent=cur()==='dark'?'Switch to light mode':'Switch to dark mode'}
mLab();mt.addEventListener('click',function(){if(tb)tb.click();mLab()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){mMenu(false);mClose()}});
addEventListener('resize',function(){if(innerWidth>900){if(mOpen)mMenu(false);if(mm.classList.contains('open'))mClose()}});

})();