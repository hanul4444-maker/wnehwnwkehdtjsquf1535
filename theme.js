/* 골든벳의 색·글자·너비와 야간모드. 겉 화면과 안쪽 세 화면이 모두 이 파일 하나로 모양을 맞춘다.
   처음에는 야간모드이고(트렌벳·천둥벳과 같음), 고른 모드는 이 기기에 기억한다 */
(function(){
  var KEY='gb_theme', CSS="/* ==벳 공통 디자인 v1== 트렌벳·천둥벳·골든벳이 함께 쓰는 색·글자·너비. 고칠 때는 세 도구를 함께 고친다 */\n:root{color-scheme:dark;--bg:#15121d;--card:#211c2d;--line:#393149;--ink:#f5f2fa;--dim:#b5abc7;--bolt:#cdb8ff;--on:#1c1430;--up:#ff6b70;--down:#6fb0ff;--live:#7fe0a8;--amber:#ffcf5c;--track:#322a42;--warn:#43283a;\n--w:1000px;--side:max(16px,calc((100% - var(--w))/2));--icon:36px;--title:28px;--tap:44px;--h2:24px;--h3:20px;--text:16px;--small:14px}\n:root[data-mode=day]{color-scheme:light;--bg:#f3f0fa;--card:#fff;--line:#d5cde4;--ink:#1b1526;--dim:#5d5470;--bolt:#6337c9;--on:#fff;--up:#cf1f35;--down:#1560c2;--live:#0a7440;--amber:#b45309;--track:#ddd5ec;--warn:#ffe1e4}\n@media(max-width:640px){:root{--icon:32px;--title:24px;--tap:40px;--h2:22px;--h3:18px}}\nbody{background:var(--bg);color:var(--ink);font:var(--text)/1.5 \"IBM Plex Sans KR\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;word-break:keep-all;overflow-wrap:anywhere}\n/* 겉 화면: 제목 줄과 메뉴 */\n.brand,.tabs{background:var(--bg)}\n.brand{height:auto;min-height:var(--tap);box-sizing:content-box;gap:8px;padding:8px var(--side) 0;color:var(--ink);font:400 var(--title)/1.05 \"Black Han Sans\",\"Apple SD Gothic Neo\",sans-serif}\n.brand img{width:var(--icon);height:var(--icon);border-radius:9px}\n.theme-toggle{box-sizing:border-box;width:var(--tap);height:var(--tap);padding:0;border:1px solid var(--line);border-radius:22px;font-size:20px;line-height:1}\n.tabs{padding:4px var(--side) 0;border-bottom:1px solid var(--line)}\n.tabs button{min-height:48px;padding:0;font:500 var(--text)/1.5 inherit;font-family:inherit;color:var(--dim)}\n.tabs button.on{color:var(--ink);border-bottom-color:var(--bolt);font-weight:700}\n/* 안쪽 화면: 주도주·수급주·달력 */\nheader{background:none;color:var(--ink);max-width:var(--w);margin:0 auto;padding:16px 16px 0}\nheader h1{font-size:var(--h2);line-height:1.25}header p{font-size:var(--small);color:var(--dim);opacity:1;margin-top:4px}\nmain{max-width:var(--w)}\nsection{background:var(--card);border-radius:16px;box-shadow:none}\nh2{font-size:var(--h3);line-height:1.3}\n.card{border-color:var(--line);border-radius:12px}\n.cname,.nm,#mtitle{font-size:var(--h3)}\n.chip{background:var(--track);color:var(--ink);border-radius:6px;font-size:var(--small)}\n.tchip{background:none;border-color:var(--line);border-radius:6px;font-size:var(--small)}\n.badge{border-radius:6px;font-size:var(--small);color:var(--on)}\n.b-lead,.tl{background:var(--up);color:var(--on)}.b-sub,.tb,.s-f{background:var(--amber);color:var(--on)}.ts,.s-g{background:var(--live);color:var(--on)}.b-route,.s-p{background:var(--bolt);color:var(--on)}\n.btns button,.calnav button{min-height:44px;border-radius:22px;border-color:var(--line);background:none;color:var(--ink);font:inherit;padding:0 15px}\n.btns button.on{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:700}\n.btns span,.legend,.meta,.hint,.wd,.v,.mlabel,.cfoot,.cname small,td small,td.share small,.msub,.empty,.tnone{color:var(--dim)}\n.legend,.meta,.hint,.btns span{font-size:var(--small)}\nth{background:none;color:var(--dim);font-size:var(--small)}\nth,td,.row{border-color:var(--line)}\n.cfoot{border-top:1px solid var(--line)}.cfoot b{color:var(--ink)}\ntr.theme:hover{background:var(--track)}tr.members td{background:var(--bg)}\n.bar{background:var(--track)}.bar i{background:var(--up)}.bar.blue i{background:var(--down)}\n.day{background:none}.day.has{background:var(--bg);border-color:var(--line)}.day.sel{outline-color:var(--bolt)}\n.up,.hot,td.share.hot b,td.share.hot small{color:var(--up)}.down{color:var(--down)}\na{color:var(--bolt)}:focus-visible{outline:2px solid var(--bolt);outline-offset:2px}\n@media(max-width:600px){th{font-size:13px}}\n";
  var root=document.documentElement;
  var font=document.createElement('link'); font.rel='stylesheet'; font.href='https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap'; document.head.appendChild(font);
  var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
  var chosen=null;
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function isDark(){ return (chosen||saved())!=='light'; }
  function send(f){ try{ f.contentWindow.postMessage({gbTheme:isDark()?'dark':'light'},'*'); }catch(e){} }
  function apply(){
    var d=isDark();
    root.classList.toggle('dark',d); root.setAttribute('data-mode',d?'night':'day');
    var b=document.getElementById('theme');
    if(b){ b.textContent=d?'☀️':'🌙'; b.setAttribute('aria-label',d?'주간모드로 바꾸기':'야간모드로 바꾸기'); }
    Array.prototype.forEach.call(document.getElementsByTagName('iframe'),send);
  }
  // 컴퓨터에서는 안쪽 화면에만 스크롤 막대가 있어 가운데가 어긋난다. 그만큼 제목과 메뉴도 왼쪽으로 맞춘다
  function line(){
    var f=document.querySelector('.pane.on'), w=0;
    try{ w=f.clientWidth-f.contentDocument.documentElement.clientWidth; }catch(e){}
    ['.brand','.tabs'].forEach(function(s){ var el=document.querySelector(s); if(!el) return;
      var on=w>0&&w<40, side='max(16px,calc((100% - '+w+'px - var(--w))/2))';
      el.style.paddingLeft=on?side:''; el.style.paddingRight=on?'calc('+side+' + '+w+'px)':''; });
  }
  window.gbToggle=function(){
    chosen=isDark()?'light':'dark';
    try{ localStorage.setItem(KEY,chosen); }catch(e){}
    apply();
  };
  window.addEventListener('storage',function(e){ if(e.key===KEY){ chosen=null; apply(); } });
  window.addEventListener('message',function(e){
    if(window.parent!==window && e.source===window.parent && e.data && e.data.gbTheme){ chosen=e.data.gbTheme; apply(); }
  });
  apply();
  document.addEventListener('DOMContentLoaded',function(){
    var fs=document.getElementsByTagName('iframe');
    Array.prototype.forEach.call(fs,function(f){ f.addEventListener('load',function(){ send(f); line(); }); });
    if(fs.length){ window.addEventListener('resize',line); document.addEventListener('click',function(){ setTimeout(line,0); }); line(); }
    apply();
  });
})();
