/* 골든벳 야간모드: 저장한 선택이 없으면 휴대폰 설정을 따름 */
(function(){
  var KEY='gb_theme', CSS="html.dark{color-scheme:dark}\nhtml.dark body{background:#0f131a;color:#e6e9ef}\nhtml.dark header,html.dark .brand,html.dark .tabs{background:#151c2c}\nhtml.dark section{background:#1a2029;box-shadow:none}\nhtml.dark .card{border-color:#303949}\nhtml.dark .chip,html.dark .nm{color:#e6e9ef}\nhtml.dark .chip{background:#283247}\nhtml.dark .tchip{background:#232a36;border-color:#343e4f}\nhtml.dark .btns button,html.dark .calnav button{background:#1a2029;color:#e6e9ef;border-color:#3b4557}\nhtml.dark .btns button.on{background:#ffd43b;color:#1d2330;border-color:#ffd43b}\nhtml.dark .btns span,html.dark .legend,html.dark .mlabel,html.dark .meta,html.dark .cfoot,html.dark .hint,html.dark .wd,html.dark .v,html.dark th{color:#b4bdcc}\nhtml.dark .empty,html.dark .tnone,html.dark .msub,html.dark .cname small,html.dark td small,html.dark td.share small{color:#98a2b3}\nhtml.dark th{background:#222a37}\nhtml.dark th,html.dark td,html.dark .row{border-color:#2b3342}\nhtml.dark .cfoot{border-top-color:#343e4f}\nhtml.dark tr.theme:hover{background:#222a37}\nhtml.dark tr.members td{background:#151b24}\nhtml.dark .bar{background:#2b3342}\nhtml.dark .day{background:#141a22}\nhtml.dark .day.has{background:#212938;border-color:#343e4f}\nhtml.dark .day.sel{outline-color:#ffd43b}\nhtml.dark .up,html.dark .hot,html.dark td.share.hot b,html.dark td.share.hot small{color:#ff6b6b}\nhtml.dark .down{color:#4dabf7}";
  var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
  var chosen=null;
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function isDark(){ var v=chosen||saved(); return v? v==='dark' : !!(mq&&mq.matches); }
  function send(f){ try{ f.contentWindow.postMessage({gbTheme:isDark()?'dark':'light'},'*'); }catch(e){} }
  function apply(){
    var d=isDark();
    document.documentElement.classList.toggle('dark',d);
    var b=document.getElementById('theme');
    if(b){ b.textContent=d?'☀️':'🌙'; b.setAttribute('aria-label',d?'주간모드로 바꾸기':'야간모드로 바꾸기'); }
    Array.prototype.forEach.call(document.getElementsByTagName('iframe'),send);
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
  if(mq&&mq.addEventListener) mq.addEventListener('change',apply);
  apply();
  document.addEventListener('DOMContentLoaded',function(){
    Array.prototype.forEach.call(document.getElementsByTagName('iframe'),function(f){ f.addEventListener('load',function(){ send(f); }); });
    apply();
  });
})();
