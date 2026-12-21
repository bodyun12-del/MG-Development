(function(){
if(window.__MG_LOADED)return;window.__MG_LOADED=1;
var CSS="\n:host{display:block;\n  --navy:#0b1f4b; --navy2:#13306b; --blue:#1479b8; --green:#3cb04a; --gold:#f5a623;\n  --bg:#f5f8fc; --card:#fff; --ink:#14213d; --mute:#5b6784; --line:#e3e9f2;\n  --r:18px; --shadow:0 10px 30px rgba(11,31,75,.08);\n  font-family:'Cairo','Segoe UI',Tahoma,Arial,sans-serif;\n}\n*{box-sizing:border-box;margin:0;padding:0}\n.mg-shell{background:var(--bg);color:var(--ink);line-height:1.8;font-size:16px;-webkit-text-size-adjust:100%;min-height:100vh}\na{color:inherit;text-decoration:none}\nimg{max-width:100%;display:block}\nbutton,input,select,textarea{font:inherit;color:inherit}\n.wrap{width:min(1180px,92%);margin-inline:auto}\n.num{direction:ltr;unicode-bidi:isolate;display:inline-block}\n\n/* header */\nheader.top{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}\n.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:8px}\n.brand{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--navy)}\n.brand img{height:54px;width:auto}\n.brand small{display:block;font-weight:600;color:var(--mute);font-size:12px;line-height:1.3}\nnav.main{display:flex;gap:4px;align-items:center}\nnav.main a{padding:8px 14px;border-radius:10px;font-weight:700;color:var(--navy2);font-size:15px}\nnav.main a:hover,nav.main a.on{background:#e9f1fb;color:var(--blue)}\n.menu-btn{display:none;background:none;border:1px solid var(--line);border-radius:10px;width:42px;height:42px;font-size:22px;cursor:pointer}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:12px;padding:11px 20px;font-weight:700;cursor:pointer;transition:.18s;font-size:15px}\n.btn.primary{background:linear-gradient(135deg,var(--blue),var(--navy2));color:#fff;box-shadow:0 8px 20px rgba(20,121,184,.28)}\n.btn.primary:hover{transform:translateY(-2px)}\n.btn.green{background:var(--green);color:#fff}\n.btn.ghost{background:#fff;border:1.5px solid var(--navy2);color:var(--navy2)}\n.btn.ghost:hover{background:var(--navy2);color:#fff}\n.btn.light{background:transparent;border:1.5px solid #fff;color:#fff}.btn.light:hover{background:#fff;color:var(--navy)}\n.btn.danger{background:#fdecec;color:#b42318}\n.btn.sm{padding:6px 12px;font-size:13px;border-radius:9px}\n.btn[disabled]{opacity:.5;cursor:not-allowed;transform:none}\n\n/* hero */\n.hero{position:relative;overflow:hidden;background:linear-gradient(180deg,#dcecfa 0%,#f4f9ff 55%,var(--bg) 100%)}\n.hero .wrap{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:24px;align-items:center;min-height:560px;padding-block:36px}\n.hero .side{height:480px;border-radius:230px 0 0 230px;overflow:hidden;box-shadow:var(--shadow);position:relative}\n.hero .side.l{border-radius:0 230px 230px 0}\n.hero .side img{width:100%;height:100%;object-fit:cover}\n.hero .side::after{content:\"\";position:absolute;inset:0;box-shadow:inset 0 0 0 6px rgba(11,31,75,.85);border-radius:inherit}\n.hero .mid{text-align:center}\n.hero .mid img.logo{width:min(210px,56%);margin:0 auto 14px;background:#fff;border-radius:26px;padding:10px;box-shadow:var(--shadow)}\n.hero h1{font-size:clamp(26px,3.6vw,44px);color:var(--navy);line-height:1.35;font-weight:800}\n.hero h1 span{color:var(--blue)}\n.hero p.lead{color:var(--mute);margin:10px auto 22px;max-width:520px;font-size:17px}\n.hero .cta{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}\n.hero .phones{margin-top:18px;display:flex;gap:18px;justify-content:center;flex-wrap:wrap;font-weight:800;color:var(--navy);font-size:19px}\n.hero .phones a{display:flex;align-items:center;gap:6px}\n\n.strip{background:var(--navy);color:#fff}\n.strip .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding-block:18px}\n.strip .it{display:flex;align-items:center;gap:12px;justify-content:center;font-weight:700;border-inline-start:1px solid rgba(255,255,255,.15);padding:4px 8px}\n.strip .it:first-child{border:0}\n.strip svg{width:34px;height:34px;flex:none;color:#fff}\n\n/* sections */\nsection.sec{padding:64px 0}\nsection.sec.alt{background:#fff}\n.sec-h{display:flex;justify-content:space-between;align-items:end;gap:14px;flex-wrap:wrap;margin-bottom:28px}\n.sec-h h2{font-size:clamp(24px,3vw,34px);color:var(--navy);font-weight:800;line-height:1.3}\n.sec-h h2::after{content:\"\";display:block;width:56px;height:4px;border-radius:4px;background:linear-gradient(90deg,var(--green),var(--blue));margin-top:8px}\n.sec-h p{color:var(--mute)}\n.grid{display:grid;gap:20px}\n.g3{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}\n.g4{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}\n.card{background:var(--card);border-radius:var(--r);box-shadow:var(--shadow);overflow:hidden;border:1px solid var(--line)}\n.about{display:grid;grid-template-columns:1.2fr 1fr;gap:36px;align-items:center}\n.about p{color:var(--mute);font-size:17px;margin-bottom:14px}\n.about .pic{border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);height:360px}\n.about .pic img{width:100%;height:100%;object-fit:cover}\n.vals{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}\n.vals div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;font-weight:700;color:var(--navy);display:flex;align-items:center;gap:10px}\n.vals i{width:10px;height:10px;border-radius:50%;background:var(--green);flex:none}\n\n/* project card */\n.pcard .ph{height:210px;background:#dbe6f3;position:relative}\n.pcard .ph img{width:100%;height:100%;object-fit:cover}\n.pcard .bd{padding:18px}\n.pcard h3{color:var(--navy);font-size:20px;line-height:1.4}\n.pcard p{color:var(--mute);font-size:15px;margin:6px 0 12px}\n.tag{display:inline-block;padding:2px 12px;border-radius:99px;font-size:12.5px;font-weight:700;background:#e9f1fb;color:var(--blue)}\n.tag.green{background:#e6f6e8;color:#23802f}\n.tag.gold{background:#fff3df;color:#a96400}\n.tag.red{background:#fdecec;color:#b42318}\n.tag.gray{background:#eceff4;color:#55607a}\n.pcard .ph .tag{position:absolute;top:12px;inset-inline-start:12px;background:#fff}\n.meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}\n\n/* unit card */\n.ucard{padding:18px;position:relative}\n.ucard .row{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.ucard h3{font-size:19px;color:var(--navy)}\n.ucard .pn{color:var(--mute);font-size:13.5px}\n.ucard dl{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:8px 12px;margin:14px 0;padding:12px;background:var(--bg);border-radius:12px}\n.ucard dt{font-size:12px;color:var(--mute)}\n.ucard dd{font-weight:800;color:var(--navy)}\n.ucard .price{font-weight:800;color:var(--blue);font-size:18px;margin-bottom:12px}\n.ucard .actions{display:flex;gap:8px}\n.ucard .actions .btn{flex:1}\n.demo{position:absolute;bottom:10px;inset-inline-end:12px;font-size:11px;color:#a96400}\n\n/* filters */\n.filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:14px;margin-bottom:22px;box-shadow:var(--shadow)}\n.filters label{font-size:12px;color:var(--mute);font-weight:700;display:block}\ninput,select,textarea{width:100%;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;background:#fff;outline:none}\ninput:focus,select:focus,textarea:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(20,121,184,.12)}\n.empty{text-align:center;color:var(--mute);padding:40px 10px;background:#fff;border:1px dashed var(--line);border-radius:var(--r)}\n\n/* page head */\n.phead{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;padding:44px 0}\n.phead h1{font-size:clamp(26px,3.4vw,38px);font-weight:800}\n.phead p{opacity:.85}\n.crumb{font-size:14px;opacity:.8;margin-bottom:6px}\n\n/* project detail */\n.pd{display:grid;grid-template-columns:1.4fr 1fr;gap:28px;align-items:start}\n.pd .big{border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);max-height:460px}\n.pd .big img{width:100%;height:100%;object-fit:cover}\nul.feat{list-style:none;display:grid;gap:8px;margin-top:10px}\nul.feat li{display:flex;gap:10px;align-items:center;font-weight:600}\nul.feat li::before{content:\"✓\";color:#fff;background:var(--green);width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:13px;flex:none}\n\n/* contact */\n.contact{display:grid;grid-template-columns:1fr 1.1fr;gap:28px}\n.cbox{padding:26px}\n.cinfo a,.cinfo div.i{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-weight:700}\n.cinfo .ic{width:42px;height:42px;border-radius:12px;background:#e9f1fb;color:var(--blue);display:grid;place-items:center;flex:none}\nform.f{display:grid;gap:12px}\nform.f label{font-weight:700;font-size:14px;display:grid;gap:4px}\n\n.cta-band{background:linear-gradient(135deg,var(--navy),var(--blue));color:#fff;border-radius:24px;padding:36px;display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap}\n.cta-band h3{font-size:26px}\n\n/* footer */\nfooter{background:var(--navy);color:#cfd8ea;padding:44px 0 90px;margin-top:0}\nfooter .wrap{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:28px}\nfooter img{height:70px;background:#fff;border-radius:14px;padding:6px;margin-bottom:10px}\nfooter h4{color:#fff;margin-bottom:8px}\nfooter a{display:block;padding:2px 0}\nfooter a:hover{color:#fff}\nfooter .copy{grid-column:1/-1;border-top:1px solid rgba(255,255,255,.12);padding-top:14px;font-size:13px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}\n\n/* floating */\n.fab{position:fixed;bottom:18px;inset-inline-end:auto;left:18px;z-index:60;display:grid;gap:10px}\n.fab a{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.25)}\n.fab a.wa{background:#25d366}.fab a.tel{background:var(--blue)}\n.fab svg{width:28px;height:28px}\n\n/* modal */\n.mask{position:fixed;inset:0;background:rgba(8,18,45,.55);z-index:100;display:grid;place-items:center;padding:14px;overflow:auto}\n.modal{background:#fff;border-radius:20px;width:min(560px,100%);padding:24px;max-height:94vh;overflow:auto}\n.modal h3{color:var(--navy);margin-bottom:12px;font-size:21px}\n.modal .acts{display:flex;gap:10px;margin-top:16px;justify-content:flex-end;flex-wrap:wrap}\n.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--navy);color:#fff;padding:12px 20px;border-radius:12px;z-index:200;box-shadow:var(--shadow);font-weight:700;max-width:92%}\n\n/* admin */\n.adm{display:grid;grid-template-columns:220px 1fr;gap:22px;align-items:start;padding-block:28px}\n.adm aside{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:10px;position:sticky;top:84px}\n.adm aside button{display:block;width:100%;text-align:start;background:none;border:0;padding:11px 14px;border-radius:10px;font-weight:700;color:var(--navy2);cursor:pointer}\n.adm aside button.on,.adm aside button:hover{background:#e9f1fb;color:var(--blue)}\n.stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-bottom:22px}\n.stat .s{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px}\n.stat .s b{display:block;font-size:30px;color:var(--navy);line-height:1.2}\n.stat .s span{color:var(--mute);font-size:14px}\n.tbl{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;border:1px solid var(--line);font-size:14.5px}\n.tbl th{background:#eef3fa;color:var(--navy);text-align:start;padding:10px 12px;white-space:nowrap}\n.tbl td{padding:10px 12px;border-top:1px solid var(--line);vertical-align:middle}\n.tblw{overflow-x:auto;border-radius:14px}\n.bar{display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap;margin-bottom:14px}\n.bar h2{color:var(--navy)}\n.login{max-width:380px;margin:70px auto;padding:28px}\n.note{background:#fff8e6;border:1px solid #fde4a8;color:#7a5200;border-radius:12px;padding:10px 14px;font-size:14px;margin-bottom:16px}\n.imgprev{width:100%;height:120px;object-fit:cover;border-radius:10px;margin-top:6px;background:var(--bg)}\n.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n\n\n/* spotlight & project */\n.spot{display:grid;grid-template-columns:1.2fr 1fr}\n.spot .img{min-height:320px}.spot .img img{width:100%;height:100%;object-fit:cover}\n.spot .bd{padding:28px;display:flex;flex-direction:column;gap:10px;justify-content:center}\n.spot .tag{align-self:flex-start}.spot h2{color:var(--navy);font-size:30px;line-height:1.3}.spot p{color:var(--mute)}\n.terms{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:8px 0}\n.terms div{background:linear-gradient(135deg,#0b0b0b,#3a2d0a);border-radius:14px;padding:12px 8px;text-align:center;color:#f2c451}\n.terms b{display:block;font-size:22px;line-height:1.3}.terms span{color:#fff;font-size:13px;opacity:.9}\n.cta2{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}\n.phead.gold{background:linear-gradient(135deg,#0b0b0b,#2e2409)}.phead.gold h1{color:#f2c451}.phead.gold a{color:#f2c451}\n.phead .pl{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.phead .pl img{height:96px;border-radius:14px}\ntable.facts{width:100%;border-collapse:collapse;margin-top:6px}\ntable.facts th{text-align:start;color:var(--mute);font-weight:700;padding:8px 0;width:32%;border-bottom:1px solid var(--line);font-size:14px;vertical-align:top}\ntable.facts td{padding:8px 0;border-bottom:1px solid var(--line);font-weight:700;color:var(--navy)}\n.pph{display:flex;gap:16px;flex-wrap:wrap;margin-top:14px;font-weight:800;color:var(--navy)}.pph a{display:flex;align-items:center;gap:6px}\n.pd2{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start}\n.rimg{width:100%;border-radius:var(--r);box-shadow:var(--shadow);cursor:zoom-in}\n.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.gal.two{grid-template-columns:repeat(2,1fr)}\n.gi{display:block;border-radius:16px;overflow:hidden;box-shadow:var(--shadow);cursor:zoom-in;aspect-ratio:4/3;background:#111}\n.gal.two .gi{aspect-ratio:auto}\n.gi img{width:100%;height:100%;object-fit:cover;transition:.3s}.gi:hover img{transform:scale(1.04)}\n.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}\n.tab{border:1.5px solid var(--navy2);background:#fff;color:var(--navy2);border-radius:99px;padding:8px 20px;font-weight:700;cursor:pointer}\n.tab.on{background:var(--navy2);color:#fff}\n.planimg{display:block;max-width:780px;margin:0 auto 22px;border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);background:#fff;cursor:zoom-in}\n.planimg img{width:100%}\n.modal.wide{width:min(1100px,100%);padding:10px;background:#111}.modal.wide img{width:100%;border-radius:12px}\n@media (max-width:900px){.spot,.pd2{grid-template-columns:1fr}.gal{grid-template-columns:1fr 1fr}.gal.two{grid-template-columns:1fr}.spot .img{min-height:220px}}\n@media (max-width:900px){\n  .hero .wrap{grid-template-columns:1fr;min-height:0}\n  .hero .side{display:none}\n  .hero .mobimgs{display:grid!important}\n  .strip .wrap{grid-template-columns:1fr 1fr}\n  .strip .it:nth-child(3){border:0}\n  .about,.pd,.contact,footer .wrap{grid-template-columns:1fr}\n  .adm{grid-template-columns:1fr}\n  .adm aside{position:static;display:flex;overflow-x:auto;gap:4px}\n  .adm aside button{white-space:nowrap;width:auto}\n  .menu-btn{display:block}\n  nav.main{display:none;position:absolute;top:100%;inset-inline:0;background:#fff;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;padding:10px 4%}\n  nav.main.open{display:flex}\n  .top .btn.call{display:none}\n  .brand small{display:none}\n}\n.hero .mobimgs{display:none;grid-template-columns:1fr 1fr;gap:10px;width:92%;margin:0 auto}\n.hero .mobimgs img{height:170px;width:100%;object-fit:cover;border-radius:16px}\n@media (max-width:600px){.fab a{width:46px;height:46px}.fab svg{width:24px;height:24px}.fab{bottom:12px;left:10px}}\n@media print{header.top,.fab,footer{display:none}}\n";
var SKEL="\n<header class=\"top\">\n  <div class=\"wrap\">\n    <a class=\"brand\" href=\"#/\"><img src=\"assets/logo.png\" alt=\"شعار شركة ام جي\"><span>شركة ام جي<small>للتطوير والاستثمار العقاري</small></span></a>\n    <button class=\"menu-btn\" id=\"menuBtn\" aria-label=\"القائمة\">☰</button>\n    <nav class=\"main\" id=\"nav\">\n      <a href=\"#/\" data-r=\"\">الرئيسية</a>\n      <a href=\"#/projects\" data-r=\"projects\">المشروعات</a>\n      <a href=\"#/upcoming\" data-r=\"upcoming\">مشروعات قادمة</a>\n      <a href=\"#/units\" data-r=\"units\">الوحدات</a>\n      <a href=\"#/about\" data-r=\"about\">من نحن</a>\n      <a href=\"#/contact\" data-r=\"contact\">تواصل معنا</a>\n    </nav>\n    <a class=\"btn primary call\" id=\"topCall\" href=\"#\">اتصل بنا</a>\n  </div>\n</header>\n\n<main id=\"app\"></main>\n\n<footer id=\"foot\"></footer>\n<div class=\"fab\" id=\"fab\"></div>\n<div id=\"layer\"></div>\n\n";
var IMGS=window.MG_IMG||{};
function boot(){
  var d=document,head=d.head||d.documentElement;
  ['arabic-400','arabic-700','arabic-800','latin-400','latin-700'].forEach(function(f){var l=d.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/@fontsource/cairo@5/'+f+'.css';head.appendChild(l)});
  var g=d.createElement('style');g.id='mg-global';
  g.textContent='html{scroll-behavior:smooth}body{margin:0!important;padding:0!important;background:#f5f8fc!important}body>*:not(#mg-host):not(script):not(style):not(link):not(noscript){display:none!important}#mg-host{display:block!important}';
  head.appendChild(g);
  var host=d.createElement('div');host.id='mg-host';
  var ROOT=host.attachShadow({mode:'open'});
  var R0=function(h){return h.replace(/(src|data-src)="([^"]+)"/g,function(m,a,v){var k=v.replace(/^assets\//,'');return IMGS[k]?a+'="'+IMGS[k]+'"':m})};
  ROOT.innerHTML='<style>'+CSS+'</style><div class="mg-shell" dir="rtl" lang="ar">'+R0(SKEL)+'</div>';
  d.body.appendChild(host);
  var SH=ROOT.querySelector('.mg-shell');
  if(IMGS['logo.png']){var ic=d.createElement('link');ic.rel='icon';ic.href=IMGS['logo.png'];head.appendChild(ic)}

function sha256(ascii){
  function rr(v,a){return (v>>>a)|(v<<(32-a));}
  var mp=Math.pow,mw=mp(2,32),result='',i,j,words=[],abl=ascii.length*8,hash=[],k=[],pc=0,comp={};
  for(var c=2;pc<64;c++){if(!comp[c]){for(i=0;i<313;i+=c)comp[i]=c;hash[pc]=(mp(c,.5)*mw)|0;k[pc++]=(mp(c,1/3)*mw)|0;}}
  ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';
  for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return '';words[i>>2]|=j<<((3-i)%4)*8;}
  words[words.length]=((abl/mw)|0);words[words.length]=(abl);
  for(j=0;j<words.length;){
    var w=words.slice(j,j+=16),old=hash;hash=hash.slice(0,8);
    for(i=0;i<64;i++){
      var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];
      var t1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
      var t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
      hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0;
    }
    for(i=0;i<8;i++)hash[i]=(hash[i]+old[i])|0;
  }
  for(i=0;i<8;i++)for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;result+=((b<16)?0:'')+b.toString(16);}
  return result;
}


const FLOOR_ORD={'الأرضي':0,'الأول':1,'الثاني':2};
/* ============ أدوات ============ */
const KEY='mg_draft_v1';
const $=(s,r=ROOT)=>r.querySelector(s);
const $$=(s,r=ROOT)=>[...r.querySelectorAll(s)];
const R=h=>h.replace(/(src|data-src)="([^"]+)"/g,(m,a,v)=>{const k=v.replace(/^assets\//,'');return IMGS[k]?`${a}="${IMGS[k]}"`:m});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const fmt=n=>Number(n).toLocaleString('en-US');
const num=s=>`<span class="num">${esc(s)}</span>`;
function pub(){if(!window.MG_DATA){return {settings:{name:'',phones:[''],whatsapp:'',email:'',address:'',about:'',formEndpoint:'',adminHash:''},projects:[],units:[]}}return clone(window.MG_DATA)}
function loadDraft(){
  try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.units&&d.projects){const p=pub();return Object.assign(p,d,{settings:Object.assign(p.settings,d.settings)})}}catch(e){}
  return pub();
}
let db=isAdmin()?loadDraft():pub();
function save(){if(!isAdmin())return;try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('تعذّر حفظ المسودة على هذا الجهاز (المساحة ممتلئة أو التخزين غير متاح)')}}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;SH.appendChild(e);setTimeout(()=>e.remove(),3200)}
const P=id=>db.projects.find(p=>p.id===id);
const wa=(msg='')=>`https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent(msg)}`;
const phoneTxt=p=>p.replace(/^(\d{4})(\d{3})(\d{4})$/,'$1 $2 $3');
const STATUS_CLS={'متاحة':'green','محجوزة':'gold','مباعة':'red'};
const ICON={
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l4-3 4 1 3-2 5 3-4 6-4 1-3-2z"/><path d="M7 9l-4 3 5 5M17 11l4 1"/></svg>',
  build:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="10" height="18" rx="1"/><rect x="14" y="9" width="6" height="12" rx="1"/><path d="M7 7h4M7 11h4M7 15h4M16 13h2M16 17h2"/></svg>',
  qual:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.6 6.8 19.3l1-5.9L3.5 9.3l5.9-.9z"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.9 1.1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.200.2-1.400-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 00-8.6 15l-1.400 5 5.100-1.300A10 10 0 1012 2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/></svg>'
};

/* ============ المكوّنات المشتركة ============ */
function spotlight(p){
  if(!p)return '';
  return `<section class="sec"><div class="wrap"><div class="sec-h"><div><h2>مشروعنا الحالي</h2></div></div><div class="card spot">
    <div class="img"><img src="${esc(p.image)}" alt="${esc(p.name)}"></div>
    <div class="bd"><span class="tag green">${esc(p.status)}</span><h2>${esc(p.name)}</h2><p>${esc(p.desc)}</p>
    <div class="terms">${(p.terms||[]).map(t=>`<div><b>${esc(t.t)}</b><span>${esc(t.l)}</span></div>`).join('')}</div>
    <div class="cta2"><a class="btn primary" href="#/project/${esc(p.id)}">تفاصيل المشروع والوحدات</a><a class="btn ghost" href="#/project/${esc(p.id)}" data-go="units">الوحدات المتاحة</a></div></div></div></div></section>`;
}
function projectCard(p){
  const n=db.units.filter(u=>u.projectId===p.id).length;
  const av=db.units.filter(u=>u.projectId===p.id&&u.status==='متاحة').length;
  return `<a class="card pcard" href="#/project/${esc(p.id)}">
    <div class="ph">${p.image?`<img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}">`:''}<span class="tag ${p.status==='قريبًا'?'gold':'green'}">${esc(p.status)}</span></div>
    <div class="bd"><h3>${esc(p.name)}</h3><p>${esc(p.sub||p.type)}</p>
    <div class="meta"><span class="tag">${esc(p.type)}</span>${n?`<span class="tag gray">${n} وحدة · ${av} متاحة</span>`:''}</div>
    <span class="btn ghost sm">تفاصيل المشروع</span></div></a>`;
}
function unitCard(u){
  const p=P(u.projectId);
  return `<div class="card ucard">
    <div class="row"><div><h3>وحدة ${esc(u.code)}</h3><div class="pn">${esc(p?p.name:'')}</div></div><span class="tag ${STATUS_CLS[u.status]||'gray'}">${esc(u.status)}</span></div>
    <dl><div><dt>النوع</dt><dd>${esc(u.type)}</dd></div><div><dt>الدور</dt><dd>${esc(u.floor)}</dd></div>
    <div><dt>المساحة</dt><dd>${num(u.area)} م²</dd></div></dl>
    <div class="price">${u.price?num(fmt(u.price))+' ج.م':'السعر عند التواصل'}</div>
    <div class="actions">
      <button class="btn primary sm" data-a="inq" data-id="${esc(u.id)}" ${u.status==='مباعة'?'disabled':''}>${u.status==='مباعة'?'تم البيع':'استفسر عن الوحدة'}</button>
    </div>${u.demo?'<span class="demo">بيانات تجريبية</span>':''}</div>`;
}
function unitsFilter(preset={}){
  const floors=[...new Set(db.units.map(u=>u.floor).filter(Boolean))];
  const types=[...new Set(db.units.map(u=>u.type).filter(Boolean))];
  const opt=(arr,sel)=>arr.map(v=>`<option ${v===sel?'selected':''}>${esc(v)}</option>`).join('');
  return `<div class="filters" id="flt">
    ${preset.noProject?'':`<div><label>المشروع</label><select id="fP"><option value="">الكل</option>${db.projects.map(p=>`<option value="${esc(p.id)}" ${p.id===preset.project?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div>`}
    <div><label>النوع</label><select id="fT"><option value="">الكل</option>${opt(types)}</select></div>
    <div><label>الدور</label><select id="fF"><option value="">الكل</option>${opt(floors)}</select></div>
    <div><label>الحالة</label><select id="fS"><option value="">الكل</option><option>متاحة</option><option>محجوزة</option><option>مباعة</option></select></div>
    <div><label>ترتيب</label><select id="fO"><option value="code">رقم الوحدة</option><option value="a1">المساحة: الأصغر</option><option value="a2">المساحة: الأكبر</option></select></div>
    <div><label>بحث</label><input id="fQ" placeholder="رقم الوحدة…"></div></div>
    <div class="grid g4" id="ulist"></div>`;
}
function bindUnits(preset={}){
  let shown=12;
  const draw=()=>{
    const g=id=>{const e=$('#'+id);return e?e.value:''};
    let L=db.units.filter(u=>(preset.noProject?u.projectId===preset.project:(!g('fP')||u.projectId===g('fP')))
      &&(!g('fT')||u.type===g('fT'))&&(!g('fF')||u.floor===g('fF'))&&(!g('fS')||u.status===g('fS'))
      &&(!g('fQ')||u.code.toLowerCase().includes(g('fQ').trim().toLowerCase())));
    const o=g('fO');
    L.sort(o==='a1'?(a,b)=>a.area-b.area:o==='a2'?(a,b)=>b.area-a.area:(a,b)=>((FLOOR_ORD[a.floor]??9)-(FLOOR_ORD[b.floor]??9))||String(a.code).localeCompare(String(b.code),'en',{numeric:true}));
    $('#ulist').innerHTML=L.length?L.slice(0,shown).map(unitCard).join('')+(L.length>shown?`<div style="grid-column:1/-1;text-align:center"><button class="btn ghost" id="moreU">عرض المزيد (${L.length-shown})</button></div>`:''):'<div class="empty" style="grid-column:1/-1">لا توجد وحدات مطابقة للبحث.</div>';
    const mb=$('#moreU');if(mb)mb.onclick=()=>{shown+=12;draw()};
  };
  $$('#flt select,#flt input').forEach(e=>e.addEventListener('input',()=>{shown=12;draw()}));draw();
}
function pageHead(t,s,crumb){return `<div class="phead"><div class="wrap">${crumb?`<div class="crumb">${crumb}</div>`:''}<h1>${t}</h1>${s?`<p>${s}</p>`:''}</div></div>`}

/* ============ الصفحات ============ */
const pages={
home(){
  const s=db.settings, av=db.units.filter(u=>u.status==='متاحة');
  return `<section class="hero"><div class="wrap">
    <div class="side l"><img src="assets/p1.jpg" alt="مشروع سكني حديث"></div>
    <div class="mid">
      <img class="logo" src="assets/logo.png" alt="ام جي">
      <h1>نبني <span>المستقبل</span><br>بثقة وجودة</h1>
      <p class="lead">شركة ام جي للتطوير والاستثمار العقاري — استثمار آمن، التزام وموثوقية، وجودة عالية في كل مشروع.</p>
      <div class="cta"><a class="btn primary" href="#/projects">استعرض المشروعات</a><a class="btn ghost" href="#/units">الوحدات المتاحة</a></div>
      <div class="phones">${s.phones.map(p=>`<a href="tel:${esc(p)}">${ICON.phone}${num(phoneTxt(p))}</a>`).join('')}</div>
    </div>
    <div class="side"><img src="assets/p2.jpg" alt="مشروع قيد الإنشاء"></div>
    <div class="mobimgs"><img src="assets/p1.jpg" alt=""><img src="assets/p2.jpg" alt=""></div>
  </div></section>
  <div class="strip"><div class="wrap">
    <div class="it">${ICON.home}نبني المستقبل</div><div class="it">${ICON.build}استثمار آمن</div>
    <div class="it">${ICON.hand}التزام وموثوقية</div><div class="it">${ICON.qual}جودة عالية</div></div></div>
  ${spotlight(db.projects.find(x=>x.status!=='قريبًا'))}
  ${(()=>{const sp=db.projects.find(x=>x.status!=='قريبًا');const o=db.projects.filter(x=>x!==sp);return o.length?`<section class="sec"><div class="wrap"><div class="sec-h"><div><h2>مشروعات أخرى</h2></div><a class="btn ghost sm" href="#/projects">عرض الكل</a></div><div class="grid g3">${o.map(projectCard).join('')}</div></div></section>`:''})()}
  <section class="sec alt"><div class="wrap"><div class="sec-h"><div><h2>أحدث الوحدات المتاحة</h2><p>${av.length} وحدة متاحة حاليًا</p></div><a class="btn ghost sm" href="#/units">كل الوحدات</a></div>
    <div class="grid g4">${av.slice(0,4).map(unitCard).join('')||'<div class="empty" style="grid-column:1/-1">لا توجد وحدات متاحة حاليًا، تواصل معنا لمعرفة الجديد.</div>'}</div></div></section>
  <section class="sec"><div class="wrap about">
    <div><div class="sec-h" style="margin-bottom:12px"><h2>من نحن</h2></div><p>${esc(s.about)}</p>
    <div class="vals"><div><i></i>نبني المستقبل</div><div><i></i>استثمار آمن</div><div><i></i>التزام وموثوقية</div><div><i></i>جودة عالية</div></div></div>
    <div class="pic"><img loading="lazy" src="assets/p2.jpg" alt=""></div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="cta-band"><div><h3>جاهز تحجز وحدتك؟</h3><p>فريق المبيعات جاهز للرد على استفساراتك وترتيب معاينة.</p></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn green" target="_blank" rel="noopener" href="${wa('مرحبًا، أرغب في الاستفسار عن مشروعاتكم.')}">واتساب</a><a class="btn light" href="#/contact">اطلب معاينة</a></div></div></div></section>`;
},
projects(){return pageHead('المشروعات','مشروعات شركة ام جي للتطوير والاستثمار العقاري')+
  `<section class="sec"><div class="wrap"><div class="grid g3">${db.projects.map(projectCard).join('')||'<div class="empty">لا توجد مشروعات بعد.</div>'}</div></div></section>`},
project(id){
  const p=P(id); if(!p) return pageHead('المشروع غير موجود','','<a href="#/projects">المشروعات</a>');
  const ph=(p.phones&&p.phones.length)?p.phones:db.settings.phones;
  const plans=p.plans||[];
  return `<div class="phead gold"><div class="wrap"><div class="crumb"><a href="#/projects">المشروعات</a> / ${esc(p.name)}</div>
    <div class="pl">${p.logo?`<img src="${esc(p.logo)}" alt="${esc(p.name)}">`:''}<div><h1>${esc(p.name)}</h1><p>${esc(p.sub||'')}</p></div></div></div></div>
  <section class="sec"><div class="wrap"><div class="pd">
    <div class="big">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}">`:''}</div>
    <div class="card" style="padding:24px"><div class="meta"><span class="tag green">${esc(p.status)}</span><span class="tag">${esc(p.type)}</span>${p.location?`<span class="tag gray">${esc(p.location)}</span>`:''}</div>
    ${(p.terms||[]).length?`<div class="terms">${p.terms.map(t=>`<div><b>${esc(t.t)}</b><span>${esc(t.l)}</span></div>`).join('')}</div>`:''}
    ${(p.facts||[]).length?`<table class="facts">${p.facts.map(f=>`<tr><th>${esc(f[0])}</th><td>${esc(f[1])}</td></tr>`).join('')}</table>`:''}
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-a="inq" data-p="${esc(p.id)}">استفسر عن المشروع</button><a class="btn green" target="_blank" rel="noopener" href="${wa('مرحبًا، أرغب في الاستفسار عن مشروع '+p.name)}">واتساب</a></div>
    <div class="pph">${ph.map(x=>`<a href="tel:${esc(x)}">${ICON.phone}${num(phoneTxt(x))}</a>`).join('')}</div></div>
  </div></div></section>
  <section class="sec alt"><div class="wrap pd2">
    <div><div class="sec-h" style="margin-bottom:12px"><h2>عن المشروع</h2></div><p style="color:var(--mute);margin-bottom:12px">${esc(p.desc)}</p>
    <ul class="feat">${(p.features||[]).map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div>
    <div>${p.map?`<a class="zoomable" data-a="zoom" data-src="${esc(p.map)}"><img class="rimg" src="${esc(p.map)}" alt="موقع المشروع"></a>`:''}${p.nearby?`<p style="color:var(--mute);margin-top:10px"><b style="color:var(--navy)">الموقع:</b> ${esc(p.nearby)}</p>`:''}</div>
  </div></section>
  ${(p.gallery||[]).length?`<section class="sec"><div class="wrap"><div class="sec-h"><div><h2>مناظر المشروع</h2></div></div><div class="gal">${p.gallery.map(x=>`<a class="gi" data-a="zoom" data-src="${esc(x)}"><img loading="lazy" src="${esc(x)}" alt=""></a>`).join('')}</div></div></section>`:''}
  ${db.units.some(u=>u.projectId===p.id)?`<section class="sec alt" id="units"><div class="wrap"><div class="sec-h"><div><h2>المخططات والوحدات</h2><p>اختر الدور لعرض المخطط، وتصفّح الوحدات واستفسر عن أي وحدة</p></div></div>
    ${plans.length?`<div class="tabs">${plans.map((x,i)=>`<button class="tab ${i?'':'on'}" data-a="plan" data-f="${esc(x.floor)}" data-src="${esc(x.img)}">${esc(x.title)}</button>`).join('')}</div>
    <a class="planimg" data-a="zoom" data-src="${esc(plans[0].img)}" id="planLink"><img id="planImg" src="${esc(plans[0].img)}" alt="مخطط الدور"></a>`:''}
    ${unitsFilter({project:p.id,noProject:true})}</div></section>`:''}
  ${(p.facilities||[]).length?`<section class="sec"><div class="wrap"><div class="sec-h"><div><h2>المرافق والخدمات</h2><p>نظام إطفاء الحريق، مولدات كهربائية، صيانة دورية، مصاعد، أمن وسلامة وكاميرات مراقبة 24 ساعة</p></div></div><div class="gal two">${p.facilities.map(x=>`<a class="gi" data-a="zoom" data-src="${esc(x)}"><img loading="lazy" src="${esc(x)}" alt=""></a>`).join('')}</div></div></section>`:''}
  ${p.partners?`<section class="sec alt"><div class="wrap"><div class="cta-band" style="background:linear-gradient(135deg,#0b0b0b,#3a2d0a)"><div><h3 style="color:#f2c451">شركاء النجاح</h3><p style="max-width:760px">${esc(p.partners)}</p></div><button class="btn primary" data-a="inq" data-p="${esc(p.id)}">احجز وحدتك الآن</button></div></div></section>`:''}`;
},
upcoming(){
  const L=db.projects.filter(p=>p.status==='قريبًا');
  return pageHead('مشروعات قادمة','مشروعات جديدة تحت الإعداد، سجّل اهتمامك لتكون أول من يعرف')+
  `<section class="sec"><div class="wrap">${L.length?`<div class="grid g3">${L.map(projectCard).join('')}</div>`
    :`<div class="empty"><h3 style="color:var(--navy);margin-bottom:6px">مشروعات جديدة قريبًا</h3>نعمل حاليًا على مشروعات جديدة، وسنعلن عنها هنا فور جاهزيتها.</div>`}</div></section>
  <section class="sec alt"><div class="wrap contact" style="grid-template-columns:1fr"><div class="card cbox" style="max-width:560px;margin-inline:auto;width:100%"><h3 style="color:var(--navy);margin-bottom:12px">سجّل اهتمامك بالمشروعات القادمة</h3>${inqForm('تسجيل اهتمام بالمشروعات القادمة')}</div></div></section>`;
},
units(){return pageHead('الوحدات','تصفّح الوحدات المتاحة وفلتر حسب النوع والدور والحالة')+`<section class="sec"><div class="wrap">${unitsFilter()}</div></section>`},
about(){const s=db.settings;return pageHead('من نحن','نبني المستقبل')+
  `<section class="sec"><div class="wrap about"><div><p>${esc(s.about)}</p><div class="vals"><div><i></i>نبني المستقبل</div><div><i></i>استثمار آمن</div><div><i></i>التزام وموثوقية</div><div><i></i>جودة عالية</div></div></div>
  <div class="pic"><img src="assets/p1.jpg" alt=""></div></div></section>`},
contact(){
  const s=db.settings;
  return pageHead('تواصل معنا','سيب بياناتك وهنتواصل معاك، أو كلمنا مباشرة')+
  `<section class="sec"><div class="wrap contact">
    <div class="card cbox cinfo">
      ${s.phones.map(p=>`<a href="tel:${esc(p)}"><span class="ic">${ICON.phone}</span>${num(phoneTxt(p))}</a>`).join('')}
      <a target="_blank" rel="noopener" href="${wa('مرحبًا، أرغب في الاستفسار.')}"><span class="ic" style="color:#25a244">${ICON.wa.replace('<svg','<svg width="22" height="22"')}</span>واتساب</a>
      ${s.email?`<a href="mailto:${esc(s.email)}"><span class="ic">${ICON.mail}</span>${esc(s.email)}</a>`:''}
      ${s.address?`<div class="i"><span class="ic">${ICON.pin}</span>${esc(s.address)}</div>`:''}
    </div>
    <div class="card cbox"><h3 style="color:var(--navy);margin-bottom:12px">اطلب معاينة أو استفسار</h3>${inqForm()}</div>
  </div></section>`;
}};
function inqForm(ctx=''){
  return `<form class="f" id="inqForm"><input type="hidden" name="ctx" value="${esc(ctx)}">
    <label>الاسم<input name="name" required maxlength="80" placeholder="اسمك بالكامل"></label>
    <label>رقم الموبايل<input name="phone" required inputmode="tel" pattern="[0-9+ ]{10,15}" placeholder="01xxxxxxxxx" dir="ltr" style="text-align:right"></label>
    <label>رسالتك (اختياري)<textarea name="msg" rows="3" maxlength="500"></textarea></label>
    <button class="btn primary" type="submit">إرسال عبر واتساب</button></form>`;
}
function openModal(html,cls=''){closeModal();const m=document.createElement('div');m.className='mask';m.innerHTML=R(`<div class="modal ${cls}">${html}</div>`);m.addEventListener('mousedown',e=>{if(e.target===m)closeModal()});$('#layer').appendChild(m)}
function closeModal(){$('#layer').innerHTML=''}
function openInquiry({unitId,projectId}={}){
  const u=unitId&&db.units.find(x=>x.id===unitId);const p=u?P(u.projectId):projectId&&P(projectId);
  const ctx=u?`وحدة ${u.code} - ${p?p.name:''}`:p?`مشروع ${p.name}`:'';
  openModal(`<h3>${ctx?'استفسار عن '+esc(ctx):'اطلب معاينة'}</h3>${inqForm(ctx)}<div class="acts"><button class="btn ghost sm" data-a="close">إغلاق</button></div>`);
}
function submitInquiry(f){
  const d=Object.fromEntries(new FormData(f));
  const msg=`مرحبًا، أنا ${d.name}${d.ctx?`، أرغب في الاستفسار عن ${d.ctx}`:'، أرغب في الاستفسار عن مشروعاتكم'}.${d.msg?'\n'+d.msg:''}\nرقمي: ${d.phone}`;
  const link=wa(msg);let w=null;try{w=window.open(link,'_blank');if(w)w.opener=null}catch(e){}
  const lead={name:d.name,phone:d.phone,ctx:d.ctx,msg:d.msg,date:new Date().toISOString()};
  if(db.settings.formEndpoint){try{fetch(db.settings.formEndpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(lead)}).catch(()=>{})}catch(e){}}
  f.reset();
  if(w){closeModal();toast('تم تجهيز رسالتك على واتساب، بنشكرك على تواصلك')}
  else openModal(`<h3>جاهز للإرسال</h3><p style="margin-bottom:14px">اضغط الزر لفتح واتساب وإرسال رسالتك.</p><a class="btn green" target="_blank" rel="noopener" href="${esc(link)}" data-a="close">فتح واتساب</a>`);
}

/* ============ لوحة التحكم ============ */
let admTab='dash';
function isAdmin(){try{return sessionStorage.getItem('mg_admin')==='1'}catch(e){return window.__adm===true}}
function setAdmin(v){try{sessionStorage.setItem('mg_admin',v?'1':'0')}catch(e){}window.__adm=v}
const FIELDS={
  project:[{k:'name',l:'اسم المشروع',req:1},{k:'sub',l:'وصف مختصر (تحت الاسم)'},{k:'type',l:'النوع',opts:['تجاري','إداري','تجاري وإداري','سكني','سكني وتجاري']},
    {k:'status',l:'الحالة',opts:['قيد التنفيذ','قريبًا','جاهز للتسليم','تم التسليم']},{k:'location',l:'الموقع'},{k:'desc',l:'وصف المشروع',t:'textarea'},
    {k:'features',l:'المميزات (كل ميزة في سطر)',t:'lines'},{k:'image',l:'صورة المشروع',t:'image'}],
  unit:[{k:'projectId',l:'المشروع',t:'project'},{k:'code',l:'رقم الوحدة',req:1},{k:'type',l:'النوع',opts:['تجاري','إداري','سكني']},
    {k:'floor',l:'الدور',req:1},{k:'area',l:'المساحة (م²)',t:'number',req:1},{k:'price',l:'السعر (ج.م) — اتركه فارغًا لإخفائه',t:'number'},
    {k:'status',l:'الحالة',opts:['متاحة','محجوزة','مباعة']},{k:'notes',l:'ملاحظات داخلية',t:'textarea'}]
};
function fieldHtml(f,v){
  const val=v??'';
  if(f.opts)return `<label>${f.l}<select name="${f.k}">${f.opts.map(o=>`<option ${o===val?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
  if(f.t==='project')return `<label>${f.l}<select name="${f.k}">${db.projects.map(p=>`<option value="${esc(p.id)}" ${p.id===val?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>`;
  if(f.t==='textarea')return `<label>${f.l}<textarea name="${f.k}" rows="3">${esc(val)}</textarea></label>`;
  if(f.t==='lines')return `<label>${f.l}<textarea name="${f.k}" rows="4">${esc((val||[]).join('\n'))}</textarea></label>`;
  if(f.t==='image')return `<label>${f.l}<input type="file" accept="image/*" data-img="${f.k}"><input type="hidden" name="${f.k}" value="${esc(val)}">${val?`<img class="imgprev" src="${esc(val)}" alt="">`:''}</label>`;
  return `<label>${f.l}<input name="${f.k}" type="${f.t==='number'?'number':'text'}" ${f.t==='number'?'step="any" min="0"':''} value="${esc(val)}" ${f.req?'required':''}></label>`;
}
function resizeImg(file,max=1200){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const i=new Image();i.onerror=rej;i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height));const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.78))};i.src=r.result};r.readAsDataURL(file)})}
function editForm(kind,item){
  const isNew=!item; const F=FIELDS[kind];
  const base=item||(kind==='unit'?{projectId:db.projects[0]?.id,type:'تجاري',status:'متاحة'}:{type:'تجاري',status:'قيد التنفيذ',features:[]});
  if(kind==='unit'&&!db.projects.length){toast('أضف مشروعًا أولًا');return}
  openModal(`<h3>${isNew?'إضافة':'تعديل'} ${kind==='unit'?'وحدة':'مشروع'}</h3><form class="f" id="edForm"><div class="row2">${F.map(f=>fieldHtml(f,base[f.k])).join('')}</div>
    <div class="acts"><button type="button" class="btn ghost sm" data-a="close">إلغاء</button><button class="btn primary sm" type="submit">حفظ</button></div></form>`);
  $$('#edForm [data-img]').forEach(inp=>inp.addEventListener('change',async()=>{
    if(!inp.files[0])return;try{const d=await resizeImg(inp.files[0]);const h=inp.parentElement.querySelector('input[type=hidden]');h.value=d;
    let pv=inp.parentElement.querySelector('img');if(!pv){pv=document.createElement('img');pv.className='imgprev';inp.parentElement.appendChild(pv)}pv.src=d}catch(e){toast('تعذّر قراءة الصورة')}}));
  $('#edForm').addEventListener('submit',e=>{e.preventDefault();
    const fd=Object.fromEntries(new FormData(e.target));
    F.forEach(f=>{if(f.t==='lines')fd[f.k]=String(fd[f.k]||'').split('\n').map(s=>s.trim()).filter(Boolean);
      if(f.t==='number')fd[f.k]=fd[f.k]===''||fd[f.k]==null?'':Number(fd[f.k])});
    const list=kind==='unit'?db.units:db.projects;
    if(isNew){list.push(Object.assign({id:uid(kind==='unit'?'u':'p')},fd))}else{Object.assign(item,fd);delete item.demo}
    save();closeModal();route();toast('تم الحفظ');
  });
}
const adm={
dash(){
  const U=db.units,c=s=>U.filter(u=>u.status===s).length;
  return `<div class="bar"><h2>نظرة عامة</h2></div><div class="stat">
    <div class="s"><b>${db.projects.length}</b><span>مشروع</span></div><div class="s"><b>${U.length}</b><span>وحدة</span></div>
    <div class="s"><b>${c('متاحة')}</b><span>متاحة</span></div><div class="s"><b>${c('محجوزة')}</b><span>محجوزة</span></div><div class="s"><b>${c('مباعة')}</b><span>مباعة</span></div></div>
    <div class="note">تعديلاتك هنا مسودة على هذا الجهاز فقط ولا يراها الزوار. لنشرها: من «الإعدادات» اضغط «تصدير ملف البيانات»، ارفع الملف على ايزي أوردرز، وحدّث رابطه في كود الهيدر. طلبات العملاء تصلك على واتساب مباشرة.</div>
    ${U.some(u=>u.demo)?`<div class="note">فيه وحدات <b>تجريبية</b> ظاهرة للزوار. بعد ما تضيف وحداتك الحقيقية امسح التجريبية من الإعدادات.</div>`:''}`;
},
projects(){
  return `<div class="bar"><h2>المشروعات</h2><button class="btn primary sm" data-a="new" data-k="project">+ مشروع جديد</button></div>
  <div class="tblw"><table class="tbl"><tr><th>الاسم</th><th>النوع</th><th>الحالة</th><th>الوحدات</th><th></th></tr>
  ${db.projects.map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.type)}</td><td>${esc(p.status)}</td><td>${db.units.filter(u=>u.projectId===p.id).length}</td>
  <td style="white-space:nowrap"><button class="btn ghost sm" data-a="edit" data-k="project" data-id="${esc(p.id)}">تعديل</button> <button class="btn danger sm" data-a="del" data-k="project" data-id="${esc(p.id)}">حذف</button></td></tr>`).join('')}</table></div>`;
},
units(){
  return `<div class="bar"><h2>الوحدات</h2><button class="btn primary sm" data-a="new" data-k="unit">+ وحدة جديدة</button></div>
  <div class="tblw"><table class="tbl"><tr><th>الوحدة</th><th>المشروع</th><th>النوع</th><th>الدور</th><th>المساحة</th><th>السعر</th><th>الحالة</th><th></th></tr>
  ${db.units.map(u=>`<tr><td><b>${esc(u.code)}</b>${u.demo?' <span class="tag gold">تجريبية</span>':''}</td><td>${esc(P(u.projectId)?.name||'-')}</td><td>${esc(u.type)}</td><td>${esc(u.floor)}</td><td>${num(u.area)}</td><td>${u.price?num(fmt(u.price)):'-'}</td>
  <td><select data-a="st" data-id="${esc(u.id)}" style="padding:4px 8px;width:auto">${['متاحة','محجوزة','مباعة'].map(s=>`<option ${s===u.status?'selected':''}>${s}</option>`).join('')}</select></td>
  <td style="white-space:nowrap"><button class="btn ghost sm" data-a="edit" data-k="unit" data-id="${esc(u.id)}">تعديل</button> <button class="btn danger sm" data-a="del" data-k="unit" data-id="${esc(u.id)}">حذف</button></td></tr>`).join('')}</table></div>`;
},
settings(){
  const s=db.settings;
  return `<div class="bar"><h2>الإعدادات</h2></div><form class="f card" style="padding:20px" id="setForm"><div class="row2">
    <label>رقم الهاتف 1<input name="p1" value="${esc(s.phones[0]||'')}" dir="ltr"></label><label>رقم الهاتف 2<input name="p2" value="${esc(s.phones[1]||'')}" dir="ltr"></label>
    <label>رقم واتساب (بالصيغة الدولية بدون +)<input name="whatsapp" value="${esc(s.whatsapp)}" dir="ltr"></label><label>البريد الإلكتروني<input name="email" value="${esc(s.email)}" dir="ltr"></label></div>
    <label>العنوان<input name="address" value="${esc(s.address)}"></label>
    <label>نبذة عن الشركة<textarea name="about" rows="4">${esc(s.about)}</textarea></label>
    <label>رابط استلام الطلبات (اختياري — مثل Formspree أو Google Apps Script)<input name="formEndpoint" value="${esc(s.formEndpoint)}" dir="ltr" placeholder="https://"></label>
    <label>كلمة سر جديدة للوحة التحكم (اتركها فارغة لو مش عايز تغيّرها)<input name="newpass" dir="ltr" autocomplete="off"></label>
    <div><button class="btn primary" type="submit">حفظ الإعدادات</button></div></form>
    <div class="bar" style="margin-top:26px"><h2>النسخ الاحتياطي</h2></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary sm" data-a="export">تصدير ملف البيانات (mg-data.js)</button><label class="btn ghost sm" style="cursor:pointer">استيراد ملف بيانات<input type="file" accept=".js,.json" id="imp" hidden></label>
    <button class="btn danger sm" data-a="reset">التخلي عن المسودة والرجوع للمنشور</button></div>
    <div class="note" style="margin-top:16px">كلمة السر حماية بسيطة داخل المتصفح وليست حماية أمنية حقيقية، لذلك لا تحط فيها بيانات سرية. للإدارة من أكثر من جهاز بدون رفع ملفات محتاجين قاعدة بيانات على سيرفر.</div>`;
}};
function adminPage(){
  if(!isAdmin())return `<div class="wrap"><form class="card login f" id="loginF"><h3 style="color:var(--navy)">دخول لوحة التحكم</h3><label>كلمة السر<input type="password" name="pw" autofocus></label><button class="btn primary">دخول</button></form></div>`;
  const tabs=[['dash','نظرة عامة'],['projects','المشروعات'],['units','الوحدات'],['settings','الإعدادات']];
  return `<div class="wrap adm"><aside>${tabs.map(([k,l])=>`<button class="${k===admTab?'on':''}" data-a="tab" data-k="${k}">${l}</button>`).join('')}<button data-a="logout" style="color:#b42318">تسجيل خروج</button></aside><div>${adm[admTab]()}</div></div>`;
}

/* ============ الراوتر ============ */
function chrome(){
  const s=db.settings;
  $('#topCall').href='tel:'+s.phones[0];$('#topCall').innerHTML=ICON.phone+'&nbsp;'+esc(phoneTxt(s.phones[0]||''));
  $('#foot').innerHTML=R(`<div class="wrap"><div><img src="assets/logo.png" alt="ام جي"><p>${esc(s.about)}</p></div>
    <div><h4>روابط</h4><a href="#/">الرئيسية</a><a href="#/projects">المشروعات</a><a href="#/upcoming">مشروعات قادمة</a><a href="#/units">الوحدات</a><a href="#/about">من نحن</a><a href="#/contact">تواصل معنا</a></div>
    <div><h4>تواصل</h4>${s.phones.map(p=>`<a href="tel:${esc(p)}">${num(phoneTxt(p))}</a>`).join('')}${s.email?`<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:''}${s.address?`<a>${esc(s.address)}</a>`:''}</div>
    <div class="copy"><span>© ${new Date().getFullYear()} ${esc(s.name)} — جميع الحقوق محفوظة</span><a href="#/admin" style="display:inline;opacity:.6">إدارة الموقع</a></div></div>`);
  $('#fab').innerHTML=R(`<a class="wa" target="_blank" rel="noopener" href="${wa('مرحبًا، أرغب في الاستفسار.')}" aria-label="واتساب">${ICON.wa}</a><a class="tel" href="tel:${esc(s.phones[0])}" aria-label="اتصال">${ICON.phone.replace(/width="20" height="20"/,'')}</a>`);
}
function route(){
  const h=(location.hash||'#/').replace(/^#\/?/,'');const [r,arg]=h.split('/');
  const app=$('#app');
  if(r==='admin')app.innerHTML=R(adminPage());
  else if(r==='project')app.innerHTML=R(pages.project(arg));
  else app.innerHTML=R((pages[r||'home']||pages.home)());
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===(r||'')||(r==='project'&&a.dataset.r==='projects')));
  $('#nav').classList.remove('open');
  chrome();
  if($('#flt'))bindUnits(r==='project'?{project:arg,noProject:true}:{});
  document.title=(r==='admin'?'لوحة التحكم — ':'')+db.settings.name;
  if(!window.__keep)window.scrollTo(0,0);window.__keep=false;
}
window.addEventListener('hashchange',route);
$('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('open'));

ROOT.addEventListener('submit',e=>{
  const f=e.target;
  if(f.id==='inqForm'){e.preventDefault();submitInquiry(f)}
  else if(f.id==='loginF'){e.preventDefault();if(sha256(unescape(encodeURIComponent(String(new FormData(f).get('pw')||''))))===pub().settings.adminHash){setAdmin(true);db=loadDraft();route()}else toast('كلمة السر غير صحيحة')}
  else if(f.id==='setForm'){e.preventDefault();const d=Object.fromEntries(new FormData(f));
    Object.assign(db.settings,{phones:[d.p1,d.p2].map(s=>s.trim()).filter(Boolean),whatsapp:d.whatsapp.replace(/\D/g,''),email:d.email.trim(),address:d.address.trim(),about:d.about.trim(),formEndpoint:d.formEndpoint.trim()});
    if(d.newpass&&d.newpass.trim())db.settings.adminHash=sha256(unescape(encodeURIComponent(d.newpass.trim())));
    if(!db.settings.phones.length)db.settings.phones=[pub().settings.phones[0]];
    save();toast('تم حفظ الإعدادات');route()}
});
ROOT.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.a==='st'){const u=db.units.find(x=>x.id===t.dataset.id);if(u){u.status=t.value;save();toast('تم تحديث الحالة')}}
  if(t.id==='imp'&&t.files[0]){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(String(r.result).trim().replace(/^window\.MG_DATA\s*=\s*/,'').replace(/;?\s*$/,''));if(!d.units||!d.projects)throw 0;db=Object.assign(pub(),d);save();toast('تم الاستيراد');route()}catch(x){toast('ملف غير صالح')}};r.readAsText(t.files[0])}
});
ROOT.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.tagName==='SELECT')return;
  const a=b.dataset.a,k=b.dataset.k,id=b.dataset.id;
  if(a==='inq')openInquiry({unitId:id,projectId:b.dataset.p});
  else if(a==='close')closeModal();
  else if(a==='zoom'){e.preventDefault();openModal(`<img src="${esc(b.dataset.src)}" alt=""><div class="acts"><button class="btn ghost sm" style="background:#fff" data-a="close">إغلاق</button></div>`,'wide')}
  else if(a==='plan'){$$('.tab').forEach(t=>t.classList.toggle('on',t===b));$('#planImg').src=b.dataset.src;$('#planLink').dataset.src=b.dataset.src;const f=$('#fF');if(f){f.value=b.dataset.f;f.dispatchEvent(new Event('input'))}}
  else if(a==='tab'){admTab=k;window.__keep=true;route()}
  else if(a==='logout'){setAdmin(false);db=pub();route()}
  else if(a==='new')editForm(k);
  else if(a==='edit')editForm(k,(k==='unit'?db.units:db.projects).find(x=>x.id===id));
  else if(a==='del'){
    const nm=k==='unit'?'الوحدة':'المشروع (وكل وحداته)';
    openModal(`<h3>تأكيد الحذف</h3><p>هل تريد حذف ${nm}؟ لا يمكن التراجع.</p><div class="acts"><button class="btn ghost sm" data-a="close">إلغاء</button><button class="btn danger sm" data-a="delok" data-k="${k}" data-id="${esc(id)}">حذف</button></div>`)}
  else if(a==='delok'){if(k==='unit')db.units=db.units.filter(x=>x.id!==id);else{db.projects=db.projects.filter(x=>x.id!==id);db.units=db.units.filter(x=>x.projectId!==id)}save();closeModal();window.__keep=true;route()}
  else if(a==='export'){const x=new Blob(['window.MG_DATA='+JSON.stringify(db)+';\n'],{type:'text/javascript'});const l=document.createElement('a');l.href=URL.createObjectURL(x);l.download='mg-data.js';l.click()}
  else if(a==='rmdemo'){db.units=db.units.filter(u=>!u.demo);save();toast('تم مسح الوحدات التجريبية');window.__keep=true;route()}
  else if(a==='reset'){openModal(`<h3>إعادة الضبط</h3><p>سيتم مسح تعديلات المسودة والرجوع للنسخة المنشورة.</p><div class="acts"><button class="btn ghost sm" data-a="close">إلغاء</button><button class="btn danger sm" data-a="resetok">تأكيد</button></div>`)}
  else if(a==='resetok'){try{localStorage.removeItem(KEY)}catch(e){}db=pub();closeModal();route()}
});
ROOT.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){setTimeout(()=>{const t=ROOT.getElementById(g.dataset.go);if(t)t.scrollIntoView({behavior:'smooth'})},120)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
route();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
