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
document.body.insertBefore(a,document.body.firstChild);
})();
