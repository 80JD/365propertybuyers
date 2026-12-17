(() => {
  'use strict';
  const keys = ['price','fees','prep','holding','months','debt'];
  const kinds = ['listing','direct'];
  const el = id => document.getElementById(id);
  const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
  const fields = [...kinds.flatMap(kind=>keys.map(key=>el(kind+'-'+key))), el('discount-rate')];
  const defaults = fields.map(input=>input.value);
  function model(x,rate){
    const monthly=Math.pow(1+rate/100,1/12)-1;
    const closing=x.price-x.fees-x.debt;
    const net=closing-x.prep-x.holding*x.months;
    const annuity=monthly===0?x.months:(1-Math.pow(1+monthly,-x.months))/monthly;
    const pv=closing/Math.pow(1+monthly,x.months)-x.prep-x.holding*annuity;
    return {net,pv,months:x.months};
  }
  function update(){
    let valid=true;
    for(const f of fields){const ok=f.value.trim()!==''&&f.validity.valid&&Number.isFinite(+f.value);f.setAttribute('aria-invalid',String(!ok));valid=valid&&ok}
    const err=el('compare-error');err.hidden=valid;
    if(!valid){for(const id of ['listing-net','direct-net','listing-time','direct-time','listing-pv','direct-pv','net-difference'])el(id).textContent='—';el('compare-verdict').textContent='Enter valid estimates to compare the results.';return}
    const rate=+el('discount-rate').value;
    const res=kinds.map(kind=>model(Object.fromEntries(keys.map(key=>[key,+el(kind+'-'+key).value])),rate));
    kinds.forEach((kind,i)=>{const x=res[i];el(kind+'-net').textContent=money.format(x.net);el(kind+'-pv').textContent=money.format(x.pv);el(kind+'-time').textContent=x.months===0?'Closing today':x.months+' month'+(x.months===1?'':'s')+' to closing'});
    const delta=res[1].pv-res[0].pv;
    el('net-difference').textContent=(delta>0?'+':'')+money.format(delta);
    const diff=Math.abs(delta);
    el('compare-verdict').textContent=(diff<0.5?'The two estimated present values are equal.':(delta>0?'The direct purchase has an estimated present value '+money.format(diff)+' higher under these assumptions.':'The traditional listing has an estimated present value '+money.format(diff)+' higher under these assumptions.'))+' Consider the terms, timing and certainty alongside the numbers.';
  }
  for(const field of fields)field.addEventListener('input',update);
  el('reset-estimates').addEventListener('click',()=>{fields.forEach((field,i)=>field.value=defaults[i]);update()});
  update();
})();
