(function(){
  const para = document.getElementById('para');
  const btn  = document.getElementById('toggleBtn');

  const full = para.textContent.replace(/\s+/g, ' ').trim();

  function halfByWord(t){
    if(t.length < 8) return t;
    const mid = Math.floor(t.length/2);
    const left = t.lastIndexOf(' ', mid);
    const right = t.indexOf(' ', mid+1);
    let cut = left !== -1 ? left : (right !== -1 ? right : mid);
    if(cut < t.length * 0.3 && right !== -1) cut = right;
    return t.slice(0, cut).trim();
  }

  const half = halfByWord(full) + '…';

  para.dataset.full = full;
  para.dataset.half = half;

  let expanded = false;
  para.textContent = para.dataset.half;

  btn.addEventListener('click', function(){
    expanded = !expanded;
    para.textContent = expanded ? para.dataset.full : para.dataset.half;
    btn.textContent = expanded ? 'view less' : ' view more';
  });
})();