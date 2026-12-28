/* Lendar — línea para desarrollos terminados: simulador (hasta 40%, 60 meses, 13,5% TNA) */
(function(){
  "use strict";
  var MAX_LTV = 0.40, TERM = 60, RATE = 0.135, FEE = 0.05 * 1.21, MAX_DTI = 0.40, IVA = 0.21;
  var MIN_LOAN = 10000, MAX_LOAN = 180000;
  function $(id){ return document.getElementById(id); }
  function fmt(n){ return Math.round(n).toLocaleString('es-AR', {useGrouping:'always'}); }

  function calc(loan, vuyp){
    var principal = loan * (1 + FEE), i = RATE / 12, k = Math.pow(1 + i, TERM);
    var base = principal * i * k / (k - 1);
    // Sin vivienda única hay IVA sobre el interés: la cuota arranca más alta y baja mes a mes
    var last = base / (1 + i) * i;
    return { principal:principal, base:base,
      max: vuyp ? base : base + principal * i * IVA,
      min: vuyp ? base : base + last * IVA };
  }

  var prop = $('propSlider'), loan = $('loanSlider'), vuyp = $('vuypCheck');
  function paint(r){ r.style.setProperty('--p', (r.max > r.min ? (r.value - r.min) / (r.max - r.min) * 100 : 100) + '%'); }

  function render(){
    var value = +prop.value;
    var cap = Math.min(MAX_LOAN, Math.floor(value * MAX_LTV / 1000) * 1000);
    loan.max = Math.max(cap, MIN_LOAN);
    if(+loan.value > cap) loan.value = cap;
    var amount = +loan.value, c = calc(amount, vuyp.checked);
    $('propInput').textContent = fmt(value);
    $('loanInput').textContent = fmt(amount);
    $('loanMax').textContent = fmt(cap);
    $('ltvFill').style.width = (amount / value * 100) + '%';
    $('ltvLoanPct').textContent = Math.round(amount / value * 100) + '%';
    $('ownAmount').textContent = 'USD ' + fmt(value - amount);
    $('factPrincipal').textContent = 'USD ' + fmt(c.principal);
    $('factIncome').textContent = 'USD ' + fmt(c.max / MAX_DTI);
    $('resultPayment').innerHTML = vuyp.checked
      ? fmt(c.base) + '<span class="unit">USD / mes</span>'
      : '<span class="range-word">entre</span> ' + fmt(c.min) + ' <span class="range-word">y</span> ' + fmt(c.max) + '<span class="unit">USD / mes</span>';
    $('resultSub').textContent = vuyp.checked ? 'Cuota fija durante los 5 años' : 'Incluye IVA sobre los intereses, que baja mes a mes';
    $('waCase').href = 'https://wa.me/5493424394129?text=' + encodeURIComponent(
      'Hola Santi, tengo un caso para la línea de desarrollos terminados: unidad de USD ' + fmt(value) + ', préstamo de USD ' + fmt(amount) + '.');
    paint(prop); paint(loan);
  }
  [prop, loan].forEach(function(r){ r.addEventListener('input', render); });
  vuyp.addEventListener('change', render);
  render();
})();
