(function(){var d=document;
try{var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('on');setTimeout(function(){t.style.transitionDelay='0ms'},1400);io.unobserve(t)}})},{threshold:.12});d.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)})}catch(e){d.querySelectorAll('.rv').forEach(function(el){el.classList.add('on')})}
var nav=d.querySelector('nav'),b=d.querySelector('.burger');
if(b){b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)});nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})})}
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
})();