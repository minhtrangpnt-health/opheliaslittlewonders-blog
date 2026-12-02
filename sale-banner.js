/* Sale strip at the top of every page. Shows ONLY while a sale with banner:true runs (Sydney date, both days included),
   reads the dates from shop-prices.js, so it switches on and off by itself. Owner 02/12. */
(function(){
var P=window.OLW_PRICES;if(!P||!P.sales)return;
var d;try{d=new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney'}).format(new Date())}catch(e){d=new Date().toISOString().slice(0,10)}
var s=null;P.sales.forEach(function(x){if(x.banner&&d>=x.from&&d<=x.to)s=x});if(!s||document.querySelector('.olw-sale'))return;
var end=new Date(s.to+'T12:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'long'});
var st=document.createElement('style');
st.textContent='.olw-sale{display:block;background:#2E5E4E;color:#FFF8EC;text-decoration:none;text-align:center;padding:9px 16px;font:600 15px/1.45 Nunito,system-ui,sans-serif;position:relative;z-index:50}'
+'.olw-sale:hover{background:#264f42}.olw-sale b{font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:600}'
+'.olw-sale .os-p{display:inline-block;background:#F4B942;color:#2E5E4E;border-radius:999px;padding:1px 10px;margin:0 6px;font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:700;white-space:nowrap}'
+'.olw-sale .os-e{opacity:.85;font-weight:400;white-space:nowrap}.olw-sale .os-go{color:#F4B942;white-space:nowrap;margin-left:6px}'
+'@media(max-width:560px){.olw-sale{font-size:14px;padding:8px 12px}}';
document.head.appendChild(st);
var a=document.createElement('a');a.className='olw-sale';a.href='books.html';
a.setAttribute('aria-label',s.name+': '+s.pct+'% off everything until '+end+'. Visit the shop.');
a.innerHTML='🎄 <b>'+s.name+'</b><span class="os-p">'+s.pct+'% OFF '+(s.all?'everything':'selected items')+'</span><span class="os-e">until '+end+'</span><span class="os-go"> Shop now →</span>';
/* owner 02/12 19:44 VN: on the home page the sale sits as a big Christmas card on the "Our little shop" shelf, in the title row (no top strip there) */
var sh=document.querySelector('#books .shelf-h');
if(sh){
 var f=function(x){return new Date(x+'T12:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'short'})};
 st.textContent+='.xs{display:flex;align-items:center;gap:14px;margin:6px 0 4px;padding:12px 18px;border-radius:18px;text-decoration:none;color:#FFF8EC;position:relative;overflow:hidden;'
 +'background:linear-gradient(135deg,#2E5E4E,#3d7a63);'
 +'box-shadow:0 4px 0 #b8404c,0 8px 18px rgba(46,94,78,.25);border:2px solid #F4B942}'
 +'.xs:hover{transform:translateY(-1px)}.xs .xs-i{font-size:38px;line-height:1}.xs .xs-t{flex:1;min-width:0}'
 +'.xs .xs-h{display:block;font:600 22px/1.15 Fredoka,Nunito,system-ui,sans-serif}.xs .xs-d{display:block;font:600 14px/1.35 Nunito,system-ui,sans-serif;opacity:.92;margin-top:3px}'
 +'.xs .xs-p{flex:none;width:92px;height:92px;border-radius:50%;background:#EE7B6A;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 30px/1 Fredoka,Nunito,system-ui,sans-serif;box-shadow:inset 0 0 0 4px #F4B942;transform:rotate(-8deg)}'
 +'.xs .xs-sn{position:absolute;inset:0;font-style:normal;color:rgba(255,255,255,.16);font-size:22px;letter-spacing:46px;line-height:60px;pointer-events:none;white-space:nowrap;overflow:hidden;padding-left:120px}.xs>span{position:relative}'+'.xs .xs-go{color:#F4B942;font-weight:800}'+'.xs .xs-p small{font-size:13px;font-weight:600;margin-top:2px}'
 +'#books .shelf-h.has-xs{grid-template-columns:auto auto 1fr!important;column-gap:16px}#books .shelf-h.has-xs>h2{grid-column:1;grid-row:1}#books .shelf-h.has-xs>.btn-all{grid-column:2;grid-row:1;justify-self:start;align-self:center}#books .shelf-h.has-xs>p{grid-column:1/3!important;grid-row:2}#books .shelf-h.has-xs>.xs{grid-column:3;grid-row:1/3;margin:0 8px 0 0;align-self:center}'
 +'.xs.xs-out{margin:4px 0 14px}@media(max-width:640px){.xs{padding:10px 14px;gap:12px}.xs .xs-i{font-size:28px}.xs .xs-h{font-size:18px}.xs .xs-d{font-size:13px}.xs .xs-p{width:70px;height:70px;font-size:23px}.xs .xs-p small{font-size:11px}}';
 var x=document.createElement('a');x.className='xs';x.href='books.html';
 x.innerHTML='<i class="xs-sn" aria-hidden="true">❄ ❅ ❆ ❄ ❅</i><span class="xs-i" aria-hidden="true">🎄</span><span class="xs-t"><span class="xs-h">Christmas &amp; New Year Sale</span><span class="xs-d">'+(s.all?'Everything in our shop':'Selected items')+' · '+f(s.from)+' to '+f(s.to)+'</span><span class="xs-d xs-go">Shop the sale →</span></span><span class="xs-p">'+s.pct+'%<small>OFF</small></span>';
 if(innerWidth>640&&getComputedStyle(sh).display==='grid'){sh.classList.add('has-xs');sh.appendChild(x)}else{x.classList.add('xs-out');sh.parentNode.insertBefore(x,sh.nextSibling)}
 return}
document.body.insertBefore(a,document.body.firstChild);
})();
