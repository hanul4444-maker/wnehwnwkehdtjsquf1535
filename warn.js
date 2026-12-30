/* 투자경고 꼬리표 (투자경고.py가 씀). 그 날 화면에만 붙습니다 */
(function(){
  var T={"지니언스": ["set", "🟧 투자경고 지정 조건 충족 · 주가 조건만 (예고일 추정)"], "미래에셋벤처투자": ["near", "⚠ 다음 거래일 34,000원(+26.2%) 이상 마감 시 예고 조건"], "페스카로": ["set", "🟧 투자경고 지정 조건 충족 · 주가 조건만 (예고일 추정)"], "엠로": ["near", "⚠ 다음 거래일 26,736원(+26.1%) 이상 마감 시 예고 조건"], "에코프로머티": ["near", "⚠ 다음 거래일 47,280원(+18.6%) 이상 마감 시 예고 조건"], "삼천당제약": ["near", "⚠ 다음 거래일 301,600원(+15.6%) 이상 마감 시 예고 조건"], "라온시큐어": ["notice", "🟨 투자경고 예고 조건 충족 · 주가 조건만"]};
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
