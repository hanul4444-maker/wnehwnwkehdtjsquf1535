/* 신규상장 관찰 (신규상장.py가 씀). 그 날 주도주 화면에만 붙습니다 */
(function(){
  var L=[{"name": "제논", "days": 2, "rt": 29.98, "amt": "2,365억", "level": "28,800원", "cap": "4,127억"}];
  if(!L.length||document.getElementById('newlist')) return;
  var cands=document.getElementById('cands'); if(!cands) return;
  function mk(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; return e; }
  var sec=mk('section'); sec.id='newlist';
  sec.appendChild(mk('h2','','신규상장 관찰'));
  sec.appendChild(mk('p','','상장 20일 이하 · 상장 후 최고가 돌파 (최종 후보·성적에는 넣지 않음)'));
  L.forEach(function(s){
    var card=mk('div','card'), head=mk('div','chead'), ranks=mk('span','ranks');
    head.appendChild(mk('span','cname',s.name));
    ranks.appendChild(mk('span','chip','상장 '+s.days+'일째'));
    head.appendChild(ranks); card.appendChild(head);
    var st=mk('div','trow');
    st.appendChild(mk('span','chip up','등락률 +'+s.rt.toFixed(2)+'%'));
    st.appendChild(mk('span','chip','거래대금 '+s.amt));
    card.appendChild(st);
    var foot=mk('div','cfoot');
    [['돌파가 ',s.level],['시가총액 ',s.cap]].forEach(function(p){ var f=mk('span',''); f.appendChild(document.createTextNode(p[0])); f.appendChild(mk('b','',p[1])); foot.appendChild(f); });
    card.appendChild(foot); sec.appendChild(card);
  });
  var after=cands.closest('section'); after.parentNode.insertBefore(sec,after.nextSibling);
})();
