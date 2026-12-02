/* Blog shop, Etsy mode: prices on buttons/cards (sale by date), See all, row arrows, back to top. */
(function(){
var P=window.OLW_PRICES||{items:{},sales:[]};
function today(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney'}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
var d=today();
function sale(id){for(var i=0;i<P.sales.length;i++){var s=P.sales[i];if(s.ids.indexOf(id)>-1&&d>=s.from&&d<=s.to)return s}return null}
function money(x){return 'AU$'+x.toFixed(2)}
/* Etsy shows Australian buyers the listing price + 10% GST, so the site shows that same figure. */
function price(id){var p=P.items[id];if(p==null)return null;var full=Math.round(p*110)/100;var s=sale(id);if(!s)return{full:full,now:full,pct:0};return{full:full,now:Math.round(full*(100-s.pct))/100,pct:s.pct,all:!!s.all}}
function html(id,nosave){var q=price(id);if(!q)return'';if(!q.pct)return'<span class="eb-st"><b class="eb-now">'+money(q.now)+'</b></span>';
 /* owner 02/12 20:37: in a sale on EVERYTHING the banner already says it, so no SALE badge (it hid behind the Buy button): struck price + "Save AU$x" right under the price */
 if(q.all)return '<span class="eb-st"><b class="eb-now sale">'+money(q.now)+'</b><s class="eb-was" aria-label="Full price">'+money(q.full)+'</s>'+(nosave?'':'<em class="eb-sv">Save '+money(Math.round((q.full-q.now)*100)/100)+'</em>')+'</span>';
 return '<span class="eb-st"><span class="eb-l1"><b class="eb-now sale">'+money(q.now)+'</b><em class="eb-off">SALE -'+q.pct+'%</em></span><s class="eb-was" aria-label="Full price">'+money(q.full)+'</s></span>'}
(function(){var c=document.createElement('style');c.textContent='.eb-sv{display:inline-block;font-style:normal;font-size:11.5px;font-weight:800;color:#1F6B47;background:#E3F4EA;border-radius:999px;padding:1px 9px;margin:3px 0 0 -9px;white-space:nowrap}.eb-buy .eb-sv{font-size:11px}.sc .sc-save{margin-left:-9px!important;align-self:flex-start;width:auto!important}';document.head.appendChild(c)})();
document.querySelectorAll('[data-etsy]').forEach(function(el){var t=el.querySelector('.eb-p');var card=el.closest('.sc');var h=html(el.getAttribute('data-etsy'),!!(card&&card.querySelector('.sc-save')));if(h&&t)t.innerHTML=h});
/* gallery: thumbnails, arrows, tap to enlarge */
document.querySelectorAll('.gal').forEach(function(g){var m=g.querySelector('.gal-m');var b=[].slice.call(g.querySelectorAll('.gal-t button'));var row=g.querySelector('.gal-t');var cur=0;
 var v=g.querySelector('.gal-v'),sn=g.querySelector('.gal-snd');function isv(){return b[cur]&&b[cur].hasAttribute('data-video')}
 function show(i){cur=(i+b.length)%b.length;if(v){if(isv()){g.classList.add('vid');v.play().catch(function(){})}else{g.classList.remove('vid');v.pause()}}if(!isv())m.src=b[cur].getAttribute('data-src');b.forEach(function(y){y.classList.remove('on')});b[cur].classList.add('on');var x=b[cur];row.scrollTo({left:x.offsetLeft-row.clientWidth/2+x.clientWidth/2,behavior:'smooth'})}
 b.forEach(function(x,i){x.addEventListener('click',function(){show(i)})});if(b[0])b[0].classList.add('on');
 var pv=g.querySelector('.gal-prev'),nx=g.querySelector('.gal-next');if(pv)pv.onclick=function(){show(cur-1)};if(nx)nx.onclick=function(){show(cur+1)};
 if(v&&isv())g.classList.add('vid');
 var big=g.querySelector('.gal-big');if(big)big.onclick=function(){if(v&&isv()){v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play()}if(sn)sn.textContent=v.muted?'🔊 Tap for sound':'🔇 Tap to mute';return}var o=document.createElement('div');o.className='lb';o.innerHTML='<button class="lb-x" aria-label="Close">×</button><button class="lb-a lb-p" aria-label="Previous">‹</button><img alt=""><button class="lb-a lb-n" aria-label="Next">›</button>';
  var im=o.querySelector('img');function set(){if(isv())show(cur+1);im.src=b[cur].getAttribute('data-src')}set();
  o.querySelector('.lb-p').onclick=function(e){e.stopPropagation();show(cur-1);set()};o.querySelector('.lb-n').onclick=function(e){e.stopPropagation();show(cur+1);set()};
  o.onclick=function(e){if(e.target===o||e.target.classList.contains('lb-x'))o.remove()};document.body.appendChild(o)}});
/* bundles: "Save AU$x" against buying the books one by one at today's prices */
document.querySelectorAll('[data-save]').forEach(function(el){var ids=el.getAttribute('data-save').split(' ');var me=price(el.getAttribute('data-me'));if(!me)return;var sum=0;ids.forEach(function(i){var q=price(i);if(q)sum+=q.now});/* owner 02/12 22:00 VN: during a sale on everything, show the bundle's OWN saving (its full price minus its sale price) */var sv=me.all?Math.round((me.full-me.now)*100)/100:Math.round((sum-me.now)*100)/100;if(sv>0.5)el.textContent='Save '+money(sv);else el.remove()});
/* See all: bands show 4 cards, the button opens the rest */
document.querySelectorAll('.sg:not(.lp)').forEach(function(g){if(g.closest('.sb')&&g.closest('.sb').querySelector('.seeall[href$=".html"]')){[].slice.call(g.querySelectorAll(':scope > .sc'),4).forEach(function(x){x.classList.add('sc-x')});return}var c=g.querySelectorAll(':scope > .sc');var b=g.closest('.sb');var btn=b&&b.querySelector('.seeall');if(c.length<=4){if(btn&&b.querySelectorAll('.sg').length===1)btn.remove();return}
 for(var i=4;i<c.length;i++)c[i].classList.add('sc-x');if(btn){btn.href='#';btn.onclick=function(e){e.preventDefault();var open=g.classList.toggle('all');btn.textContent=open?'Show less ↑':'See all →'}}});
/* picture rows: 3 at a time, arrows move 2 pictures */
document.querySelectorAll('.slide').forEach(function(r){var w=document.createElement('div');w.className='rw';r.parentNode.insertBefore(w,r);w.appendChild(r);
 ['prev','next'].forEach(function(dn){var b=document.createElement('button');b.type='button';b.className='rw-btn rw-'+dn;b.setAttribute('aria-label',dn==='next'?'Next pictures':'Previous pictures');b.textContent=dn==='next'?'›':'‹';
 b.onclick=function(){var it=r.children[0];var step=it?(it.getBoundingClientRect().width+12)*2:r.clientWidth;r.scrollBy({left:(dn==='next'?1:-1)*step,behavior:'smooth'})};w.appendChild(b)});
 function u(){var m=r.scrollWidth-r.clientWidth;w.classList.toggle('can-next',m>4&&r.scrollLeft<m-4);w.classList.toggle('can-prev',r.scrollLeft>4)}r.addEventListener('scroll',u,{passive:true});addEventListener('resize',u);addEventListener('load',u);u()});
/* top bar: mark Shop */
document.querySelectorAll('.ck-in nav a').forEach(function(a){if(a.getAttribute('href')==='books.html')a.classList.add('on')});
/* back-to-top after 35% of the page */
if(!document.querySelector('.to-top')){var u=document.createElement('a');u.href='#';u.className='to-top';u.textContent='↑ Top';u.setAttribute('aria-label','Back to the top');u.onclick=function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})};document.body.appendChild(u);
 var t=function(){var h=document.documentElement.scrollHeight-innerHeight;u.classList.toggle('show',h>200&&scrollY>Math.max(250,h*0.35))};addEventListener('scroll',t,{passive:true});addEventListener('resize',t);t()}
})();
document.querySelectorAll('.clip video').forEach(function(v){v.removeAttribute('controls');var f=v.parentNode;f.style.position='relative';var b=document.createElement('button');b.type='button';b.className='clip-play';b.setAttribute('aria-label','Play video with sound');b.textContent='▶';f.appendChild(b);b.onclick=function(){v.controls=true;v.muted=false;v.play();b.remove()}});

/* owner 01/12 22:52: "On sale now" shelf shows only while an Etsy sale runs (Sydney date); cards not on sale today are removed */
(function(){var b=document.getElementById('sale');if(!b)return;var P=window.OLW_PRICES||{sales:[]};
 var d;try{d=new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney'}).format(new Date())}catch(e){d=new Date().toISOString().slice(0,10)}
 /* owner 02/12: during a sale on EVERYTHING the shelf would list only a few items, so hide it (every card already shows its sale price; the top strip says it) */
 if(P.sales.some(function(s){return s.all&&d>=s.from&&d<=s.to})){b.remove();return}
 var on={},end='';P.sales.forEach(function(s){if(d>=s.from&&d<=s.to){s.ids.forEach(function(i){on[i]=1});if(!end||s.to<end)end=s.to}});
 b.querySelectorAll('.sc').forEach(function(c){var p=c.querySelector('[data-etsy]');if(!p||!on[p.getAttribute('data-etsy')])c.remove()});
 if(!b.querySelector('.sc')){b.remove();return}
 b.hidden=false;var ch=document.querySelector('.c-sale');if(ch)ch.hidden=false;
 var e=b.querySelector('.sale-end');if(e&&end){var t=new Date(end+'T12:00:00');e.textContent='Ends '+t.toLocaleDateString('en-AU',{day:'numeric',month:'long'})+'.'}
 if(location.hash==='#sale')setTimeout(function(){b.scrollIntoView({behavior:'smooth'})},50)})();
/* owner 02/12: See all button takes the same colour as its shelf title */
document.querySelectorAll('.bt').forEach(function(t){var h=t.querySelector('h2'),a=t.querySelector('.seeall');if(h&&a){var c=getComputedStyle(h).color;a.style.setProperty('color',c,'important');a.style.setProperty('border-color',c,'important')}});
