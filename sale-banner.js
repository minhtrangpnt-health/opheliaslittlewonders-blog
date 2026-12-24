/* Sale strip at the top of every page. Shows ONLY while a sale with banner:true runs (Sydney date, both days included),
   reads the dates from shop-prices.js, so it switches on and off by itself. Owner 02/12. */
(function(){
var P=window.OLW_PRICES;if(!P||!P.sales)return;
var d;try{d=new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney'}).format(new Date())}catch(e){d=new Date().toISOString().slice(0,10)}
var s=null;P.sales.forEach(function(x){if(x.banner&&d>=x.from&&d<=x.to)s=x});if(!s||document.querySelector('.olw-sale'))return;
/* owner 22/12: each sale has a theme (xmas = default, school, easter, shop = plain 2-week sales) for icons + band colours; what = words after the % when not everything */
var T={xmas:{i:'🎄',j:'✨',sn:'✦ ❄ ✧ ',bg:'#9e1f33,#c8323f 30%,#d94a4a 50%,#c8323f 70%,#9e1f33',sh:'158,31,51',go:'#7a1424'},
 school:{i:'✏️',j:'📚',sn:'✎ ★ ✐ ',bg:'#1f4a3d,#2E5E4E 30%,#3b7361 50%,#2E5E4E 70%,#1f4a3d',sh:'46,94,78',go:'#2E5E4E'},
 shop:{i:'🛍️',j:'✨',sn:'✦ ★ ✧ ',bg:'#c85a4a,#EE7B6A 30%,#f08e7e 50%,#EE7B6A 70%,#c85a4a',sh:'200,90,74',go:'#b4493a'},
 easter:{i:'🐣',j:'🌷',sn:'✿ ❀ ✾ ',bg:'#9a332b,#bf4a3c 30%,#cf5a48 50%,#bf4a3c 70%,#9a332b',sh:'154,51,43',go:'#9a332b'}}[s.theme||'xmas'];
var what=s.all?'everything':(s.what||'selected items');
var end=new Date(s.to+'T12:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'long'});
var st=document.createElement('style');
st.textContent='.olw-sale{display:block;background:#2E5E4E;color:#FFF8EC;text-decoration:none;text-align:center;padding:9px 16px;font:600 15px/1.45 Nunito,system-ui,sans-serif;position:relative;z-index:50}'
+'.olw-sale:hover{background:#264f42}.olw-sale b{font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:600}'
+'.olw-sale .os-p{display:inline-block;background:#F4B942;color:#2E5E4E;border-radius:999px;padding:1px 10px;margin:0 6px;font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:700;white-space:nowrap}'
+'.olw-sale .os-e{opacity:.85;font-weight:400;white-space:nowrap}.olw-sale .os-go{color:#F4B942;white-space:nowrap;margin-left:6px}'
+'@media(max-width:560px){.olw-sale{font-size:14px;padding:8px 12px}}';
document.head.appendChild(st);
var a=document.createElement('a');a.className='olw-sale';a.href='books.html';
a.setAttribute('aria-label',s.name+': '+s.pct+'% off '+what+' until '+end+'. Visit the shop.');
a.innerHTML=T.i+' <b>'+s.name+'</b><span class="os-p">'+s.pct+'% OFF '+what+'</span><span class="os-e">until '+end+'</span><span class="os-go"> Shop now →</span>';
/* owner 02/12 19:44 + 19:50 VN: on the home page the sale is a long festive band (red + gold) running the full width of the
   "Our little shop" shelf, right under its title (no top strip there) */
/* owner 02/12 20:54 VN: while the sale runs, shelf titles get a little Christmas touch: a Santa hat on the first letter + a festive icon at the end */
var hat='<svg class="xh" viewBox="0 0 40 32" aria-hidden="true"><path d="M5 25C9 12 18 4 30 6c4 1 6 5 5 10-2-3-5-4-7-2-3 3-4 8-4 11z" fill="#d23a3a"/><path d="M5 25C9 12 18 4 30 6c-8 2-14 9-16 19z" fill="#b82c34"/><rect x="2" y="23" width="25" height="7" rx="3.5" fill="#fff" stroke="#e8e0d4"/><circle cx="35" cy="18" r="4.2" fill="#fff" stroke="#e8e0d4"/></svg>';
var ico=['🎄','❄️','🎁','⭐','🔔','✨'];
st.textContent+='.xh-t{position:relative}.xh{position:absolute;left:-12px;top:-17px;width:34px;height:auto;transform:rotate(-18deg);pointer-events:none;z-index:1}.xh-e{font-size:.7em;margin-left:8px;vertical-align:.12em}@media(max-width:640px){.xh{width:26px;left:-9px;top:-13px}}';
if(!s.theme||s.theme=='xmas')[].forEach.call(document.querySelectorAll('.sb .bt h2, .shelf-h h2'),function(h,i){if(h.querySelector('.xh'))return;h.classList.add('xh-t');h.insertAdjacentHTML('afterbegin',hat);var e=document.createElement('span');e.className='xh-e';e.setAttribute('aria-hidden','true');e.textContent=ico[i%ico.length];h.appendChild(e)});
var sh=document.querySelector('#books .shelf-h'),stop=document.querySelector('.s-top');
if(sh||stop){
 var f=function(x){return new Date(x+'T12:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})};
 st.textContent+='.xs{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 22px;margin:6px 0 16px;padding:14px 24px;border-radius:14px;text-decoration:none;color:#FFF8EC;position:relative;overflow:hidden;'
 +'background:linear-gradient(90deg,'+T.bg+');border-top:3px solid #F4B942;border-bottom:3px solid #F4B942;box-shadow:0 6px 16px rgba('+T.sh+',.25)}'
 +'#books .art{z-index:2}.xs:hover{filter:brightness(1.05)}.xs>span{position:relative;white-space:nowrap}'
 +'.xs .xs-sn{position:absolute;inset:0;font-style:normal;color:rgba(255,236,170,.28);font-size:18px;letter-spacing:38px;line-height:28px;white-space:normal;word-break:break-all;pointer-events:none;overflow:hidden;padding:2px 0 0 18px}'
 +'.xs .xs-h{font:600 26px/1.1 Fredoka,Nunito,system-ui,sans-serif}'
 +'.xs .xs-p{font:700 30px/1 Fredoka,Nunito,system-ui,sans-serif;color:#F4B942;text-shadow:0 2px 0 rgba(0,0,0,.18)}.xs .xs-p small{font-size:18px;font-weight:600;color:#FFF8EC;margin-left:6px}'
 +'.xs .xs-p small.xs-d{font:700 16px/1 Nunito,system-ui,sans-serif;color:#FFF8EC;opacity:.95;margin-left:14px;padding-left:14px;border-left:2px solid rgba(255,248,236,.5);text-shadow:none}'+'@media(min-width:641px){#books+.xs,#books .xs{padding-right:130px}.s-top+.xs,.xs.xs-shop{padding-right:24px}}'
 +'.xs .xs-go{background:#F4B942;color:'+T.go+';border-radius:999px;padding:7px 16px;font:800 15px/1 Nunito,system-ui,sans-serif}'
 +'.xs-shop{margin:8px 0 12px}@media(max-width:640px){.xs{flex-direction:column;gap:6px;padding:14px 12px;margin:4px 0 14px}.xs .xs-h{font-size:19px}.xs .xs-p{font-size:26px}.xs .xs-p small{font-size:15px}.xs .xs-p small.xs-d{display:block;margin:6px 0 0;padding:0;border:0;font-size:14px}.xs>span{white-space:normal;text-align:center}}';
 var x=document.createElement('a');x.className='xs';x.href='books.html';
 x.innerHTML='<i class="xs-sn" aria-hidden="true">'+Array(80).join(T.sn)+'</i><span class="xs-h">'+T.i+' '+s.name.replace(/&/g,'&amp;')+' '+T.j+'</span><span class="xs-p">'+s.pct+'% OFF<small>'+what+'</small><small class="xs-d">'+f(s.from)+' to '+f(s.to)+'</small></span>';
 if(sh){sh.parentNode.insertBefore(x,sh.nextSibling)}else{x.classList.add('xs-shop');x.href='#';x.onclick=function(e){e.preventDefault()};x.style.cursor='default';stop.parentNode.insertBefore(x,stop)}
 return}
document.body.insertBefore(a,document.body.firstChild);
})();
