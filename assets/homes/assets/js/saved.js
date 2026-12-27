// Saved homes, compared side by side. Best value per row in gold.
(function(){
const el = document.getElementById('smain');
function render(){
  const all = Saved.list().map(id => LISTINGS.find(p => p.id === id));
  if (!all.length) {
    el.innerHTML = `<div class="empty"><h3>${t('saved_none')}</h3><p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn gold" href="listings.html">${t('nav_list')}</a><a class="btn" href="match.html">✦ ${t('nav_match')}</a></p></div>`;
    return;
  }
  const difc = placeById('difc');
  const mo = p => Fin.monthly(p.price * .75, 4.25, 25);
  const rows = rent => rent ? [
    [t('y_rent'), p => p.price, fmtAED, 'min'],
    [t('r_total') + ' (4)', p => Fin.rentCosts(p, 4).total, fmtAED, 'min'],
    [t('s_beds'), p => p.beds, (v, p) => bedsLabel(p), 'max'],
    [t('sqft'), p => p.sqft, v => v.toLocaleString(), 'max'],
    [tx('Drive to DIFC', 'القيادة إلى مركز دبي المالي'), p => driveMin(p, difc), v => v + ' ' + t('min'), 'min'],
    [t('furn'), p => p.furn ? 1 : 0, v => v ? tx('Yes', 'نعم') : tx('No', 'لا'), null]
  ] : [
    [t('s_budget'), p => p.price, fmtAED, 'min'],
    ['AED / ' + t('sqft'), p => p.price / p.sqft, v => fmtAED(Math.round(v)), 'min'],
    [t('s_beds'), p => p.beds, (v, p) => bedsLabel(p), 'max'],
    [t('sqft'), p => p.sqft, v => v.toLocaleString(), 'max'],
    [t('monthly') + ' (25%, 4.25%, 25y)', mo, fmtAED, 'min'],
    [tx('Drive to DIFC', 'القيادة إلى مركز دبي المالي'), p => driveMin(p, difc), v => v + ' ' + t('min'), 'min'],
    [tx('Golden Visa', 'الإقامة الذهبية'), p => Fin.goldenVisa(p) ? 1 : 0, v => v ? tx('Yes', 'نعم') : tx('No', 'لا'), 'max'],
    [t('status'), p => p.status, (v, p) => t(v) + (p.handover ? ' · ' + p.handover : ''), null]
  ];
  const best = (r, ps) => { if (!r[3] || ps.length < 2) return null; const vs = ps.map(r[1]); const b = r[3] === 'min' ? Math.min(...vs) : Math.max(...vs); return vs.every(v => v === b) ? null : b; };
  el.innerHTML = `<div class="grid" id="sgrid">${all.map(cardHTML).join('')}</div>
    ${['sale','rent'].map(pu => { const ps = all.filter(p => p.purpose === pu); return !ps.length ? '' : `<h2 style="margin-top:60px">${t('compare')}: ${t('p_' + pu)}</h2>
    <div class="ctable"><table><tr><th></th>${ps.map(p => `<td class="hd"><img src="assets/img/${p.imgs[0]}" alt=""><a href="property.html?id=${p.id}">${esc(tx(p.en, p.ar))}</a><br><button class="btn sm" style="margin-top:8px" data-fav="${p.id}">${t('remove')}</button></td>`).join('')}</tr>
    ${rows(pu === 'rent').map(r => { const b = best(r, ps); return `<tr><th>${r[0]}</th>${ps.map(p => { const v = r[1](p); return `<td class="${b !== null && v === b ? 'best' : ''}">${r[2](v, p)}</td>`; }).join('')}</tr>`; }).join('')}
    </table></div>`; }).join('')}
    <p class="muted small" style="margin-top:10px">${tx('Monthly payment is an estimate. Drive times are approximate.','القسط الشهري تقديري. أوقات القيادة تقريبية.')}</p>
    <p style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn gold" id="sAgent">${tx('Send my shortlist to the team', 'أرسل قائمتي إلى الفريق')}</button><a class="btn wa" id="sWa" target="_blank" rel="noopener">${t('saved_wa')}</a></p>`;
  document.getElementById('sWa').href = waLink(tx('Hi Al Sajid Real Estate, my shortlist: ', 'مرحباً الساجد للعقارات، قائمتي المختصرة: ') + all.map(p => `${p.id} ${tx(p.en, p.ar)}`).join('; '));
  document.getElementById('sWa').onclick = () => logLead('share', {ids: all.map(p => p.id)});
  document.getElementById('sAgent').onclick = () => Oasis.ask({kind:'share', title: tx('Send my shortlist to the team', 'أرسل قائمتي إلى الفريق'), sub: all.map(p => p.id).join(' · '), wa: document.getElementById('sWa').href,
    interest: 'Shortlist: ' + all.map(p => `${p.id} ${p.en}`).join('; '), message: tx('My shortlist', 'قائمتي') + ': ' + all.map(p => `${p.id} ${p.en} ${fmtAEDonly(p.price)}${isRent(p) ? ' a year' : ''}`).join('; '), value: Math.max(...all.map(p => p.price)), event: {ids: all.map(p => p.id)}});
  paintSaved(); observeReveal(); bindTilt();
}
render();
document.addEventListener('click', e => { if (e.target.closest('[data-fav]')) setTimeout(render, 0); });
})();
