/* 투자경고 꼬리표 (투자경고.py가 씀). 그 날 화면에만 붙습니다 */
(function(){
  var T={"안랩": ["warn", "🟥 투자경고 중"], "LS에코에너지": ["near", "⚠ 다음 거래일 64,000원(+16.8%) 이상 마감 시 예고 조건"], "프로티나": ["near", "⚠ 다음 거래일 117,400원(+8.7%) 이상 마감 시 예고 조건"], "삼성에피스홀딩스": ["near", "⚠ 다음 거래일 564,800원(+25.8%) 이상 마감 시 예고 조건"]};
  var col={halt:'var(--up,#e03131)',warn:'var(--up,#e03131)',set:'#ff922b',notice:'var(--amber,#f59f00)',near:'var(--amber,#f59f00)'};
  function run(){
    document.querySelectorAll('.card').forEach(function(card){
      var n=card.querySelector('.cname'); if(!n||card.querySelector('.gbwarn')) return;
      var name=(n.firstChild&&n.firstChild.textContent||'').trim(), t=T[name]; if(!t) return;
      var d=document.createElement('div'); d.className='gbwarn'; d.textContent=t[1];
      d.style.cssText='margin:2px 0 8px;padding:5px 10px;border:1px solid '+col[t[0]]+';border-radius:6px;font-size:14px;font-weight:700;color:'+col[t[0]];
      var h=card.querySelector('.chead')||n.parentNode; h.parentNode.insertBefore(d,h.nextSibling);
    });
  }
  run(); new MutationObserver(run).observe(document.body,{childList:true,subtree:true});
})();
