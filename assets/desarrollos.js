/* Lendar — línea para desarrollos terminados: simulador (hasta 40%, 60 meses, 13,5% TNA) */
(function(){
  "use strict";
  var MAX_LTV = 0.40, TERM = 60, RATE = 0.135, FEE = 0.05 * 1.21;
  var MIN_LOAN = 10000, MAX_LOAN = 180000;
  function $(id){ return document.getElementById(id); }
  function fmt(n){ return Math.round(n).toLocaleString('es-AR', {useGrouping:'always'}); }

  function calc(loan){
    var principal = loan * (1 + FEE), i = RATE / 12, k = Math.pow(1 + i, TERM);
    return { principal:principal, cuota:principal * i * k / (k - 1) };
  }

  var prop = $('propSlider'), loan = $('loanSlider');
  function paint(r){ r.style.setProperty('--p', (r.max > r.min ? (r.value - r.min) / (r.max - r.min) * 100 : 100) + '%'); }

  function render(){
    var value = +prop.value;
    var cap = Math.min(MAX_LOAN, Math.floor(value * MAX_LTV / 1000) * 1000);
    loan.max = Math.max(cap, MIN_LOAN);
    if(+loan.value > cap) loan.value = cap;
    var amount = +loan.value, c = calc(amount);
    $('propInput').textContent = fmt(value);
    $('loanInput').textContent = fmt(amount);
    $('loanMax').textContent = fmt(cap);
    $('ltvFill').style.width = (amount / value * 100) + '%';
    $('ltvLoanPct').textContent = Math.round(amount / value * 100) + '%';
    $('ownAmount').textContent = 'USD ' + fmt(value - amount);
    $('factPrincipal').textContent = 'USD ' + fmt(c.principal);
    $('resultPayment').innerHTML = fmt(c.cuota) + '<span class="unit">USD / mes</span>';
    $('resultSub').textContent = 'Estimación para vivienda única y permanente';
    $('waCase').href = 'https://wa.me/5493424394129?text=' + encodeURIComponent(
      'Hola Santi, tengo un caso para la línea de desarrollos terminados: unidad de USD ' + fmt(value) + ', préstamo de USD ' + fmt(amount) + '.');
    paint(prop); paint(loan);
  }
  [prop, loan].forEach(function(r){ r.addEventListener('input', render); });
  render();
})();
