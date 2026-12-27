// Property detail page.
(function(){
const id = (new URLSearchParams(location.search).get('id') || '').toUpperCase().trim();
const p = LISTINGS.find(x => x.id === id) || null;
const main = document.getElementById('pmain');
if (!p){
  main.innerHTML = `<div class="empty"><h2>${t('notfound')}</h2><a class="btn gold" href="listings.html">${t('nav_list')}</a></div>`;
  document.getElementById('journeySec').remove();
  window.PROP = null;
} else {
  window.PROP = p;
  const a = areaById(p.area), rent = isRent(p);
  document.title = tx(p.en, p.ar) + ' | ' + tx('Al Sajid Real Estate','الساجد للعقارات');
  const msg = tx(`Hi Al Sajid Real Estate, I am interested in ${p.en} (ref ${p.id}). Is it available for a viewing?`, `مرحباً الساجد للعقارات، أنا مهتم بـ ${p.ar} (المرجع ${p.id}). هل يمكن ترتيب معاينة؟`);
  const amen = p.amen ? tx(...p.amen) : !p.sample ? [] : tx(['Pool','Gym','Covered parking','24/7 security','Kids play area','Concierge','Balcony','Built-in wardrobes'],['مسبح','نادي رياضي','موقف مغطى','أمن 24/7','منطقة ألعاب','كونسيرج','شرفة','خزائن مدمجة']);
  const desc = tx(
    `A ${p.beds ? p.beds + ' bedroom' : 'studio'} ${TYPES[p.type][0].toLowerCase()} in ${p.bld}, ${a.en}. ${p.floors > 3 ? 'On floor ' + p.floor + ' of ' + p.floors + ', with open views and light all day.' : 'Private garden and parking at the door.'} ${p.status === 'offplan' ? 'Off-plan with a ' + p.plan + ' payment plan, handover ' + p.handover + '.' : 'Ready to move in now.'} Take the 3D journey below to see the area, the building and the rooms before you visit.`,
    `${p.beds ? p.beds + ' غرف نوم' : 'استوديو'} في ${p.bldAr}، ${a.ar}. ${p.floors > 3 ? 'في الطابق ' + p.floor + ' من ' + p.floors + '، مع إطلالات مفتوحة وإضاءة طوال اليوم.' : 'حديقة خاصة وموقف عند الباب.'} ${p.status === 'offplan' ? 'على الخارطة بخطة دفع ' + p.plan + '، التسليم ' + p.handover + '.' : 'جاهز للسكن الآن.'} خذ الرحلة ثلاثية الأبعاد بالأسفل لترى المنطقة والمبنى والغرف قبل زيارتك.`);
  main.innerHTML = `
  <div class="pgal rv">${p.imgs.map((im,i) => `<img src="assets/img/${im}" alt="" ${i?'loading="lazy"':''}>`).join('')}</div>
  <div class="pmain">
    <div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="chip ${p.status==='offplan'?'':'green'}">${rent ? t('p_rent') : t(p.status)}</span>${rent ? `<span class="chip">${t(p.furn ? 'furn' : 'unfurn')}</span>` : ''}<span class="chip">${tx(...TYPES[p.type])}</span><span class="chip">${t('p_ref')} ${p.id}</span>${p.sample ? `<span class="chip smp">${t('sample')}</span>` : ''}</div>
      <h1 style="font-size:clamp(2rem,5vw,3.4rem)">${esc(tx(p.en,p.ar))}</h1>
      <p class="muted">${tx(p.bld,p.bldAr)} · ${tx(a.en,a.ar)}, ${tx('Dubai','دبي')}</p>
      <div class="pacts"><button class="btn sm favBtn" data-fav="${p.id}" data-lbl="1">♥ <span>${t('save')}</span></button><button class="btn sm" id="shareBtn">⤴ ${t('share')}</button>${Fin.goldenVisa(p) ? `<span class="chip gv">★ ${tx('Golden Visa level','مستوى الإقامة الذهبية')}</span>` : ''}</div>
      <div class="facts">
        <div><b>${p.beds || t('studio')}</b><span>${t('s_beds')}</span></div>
        <div><b>${p.baths}</b><span>${t('bath')}</span></div>
        <div><b>${p.sqft.toLocaleString()}</b><span>${t('sqft')}</span></div>
        <div><b>${p.floors > 3 ? p.floor + ' / ' + p.floors : p.unit}</b><span>${p.floors > 3 ? t('p_floor') : t('p_unit')}</span></div>
        ${p.status==='offplan' ? `<div><b>${p.handover}</b><span>${t('p_hand')}</span></div><div><b>${p.plan}</b><span>${t('p_plan')}</span></div>` : ''}
      </div>
      ${Trust.notice(p)}
      <h3>${t('p_about')}</h3><p class="muted">${esc(desc)}</p>
      ${amen.length ? `<h3>${t('p_amen')}</h3><div class="amen">${amen.map(x => `<span class="chip">${x}</span>`).join('')}</div>` : ''}
      <p style="margin-top:22px"><a class="btn" href="#journey">◆ ${t('j_start')}</a></p>
    </div>
    <aside class="side glass">
      <div class="price" style="font-size:1.9rem;color:var(--gold2);font-weight:700">${priceLbl(p)}</div>
      ${CURCODE !== 'AED' ? `<p class="muted" style="margin:0">${fmtAEDonly(p.price)}</p>` : ''}
      ${rent ? `<p class="sideMo">${tx('About','حوالي')} <b>${fmtAED(p.price / 12)}</b> ${t('per_month')}</p>` : `<p class="muted" style="margin:.2em 0 .4em">${fmtAED(Math.round(p.price / p.sqft))} / ${t('sqft')}</p>
      <p class="sideMo">${tx('From','من')} <b id="sideMo"></b> ${t('per_month')}</p>`}
      <a class="btn wa" style="width:100%;margin-bottom:10px" target="_blank" rel="noopener" href="${waLink(msg)}">${t('wa')}</a>
      <a class="btn gold" style="width:100%;margin-bottom:10px" href="contact.html?ref=${p.id}">${t('enquire')}</a>
      <a class="btn" style="width:100%" href="tel:${TEL[0]}">${t('call')}</a>
      ${Trust.contactCard()}
    </aside>
  </div>`;
  buildTools(p, a);
  if (location.hash === '#ptools') setTimeout(() => document.getElementById('ptools').scrollIntoView(), 60);
  paintSaved();
  document.getElementById('shareBtn').onclick = async () => {
    const url = location.href.split('#')[0];
    try { if (navigator.share) { await navigator.share({title:document.title, url}); return; } } catch(_) { return; }
    try { await navigator.clipboard.writeText(url); toast(t('copied')); } catch(_) { prompt(t('share'), url); }
  };
  document.getElementById('jStartT').textContent = tx(p.bld, p.bldAr) + (p.floors > 3 ? ' · ' + t('p_floor') + ' ' + p.floor : '');
  document.getElementById('journey').style.background = `#05070a url(assets/img/${p.imgs[0]}) center/cover`;
  const sim = LISTINGS.filter(x => x.id !== p.id && x.purpose === p.purpose && (x.area === p.area || x.type === p.type)).slice(0,3);
  const sg = document.getElementById('similar'); sg.innerHTML = sim.map(cardHTML).join('');
  observeReveal(); bindTilt(sg);
}

function buildTools(p, a){
  const off = p.status === 'offplan', rent = isRent(p);
  const tabs = rent ? [['rent','tab_rent'], ['com','tab_com'], ['view','tab_view']] : [['cost','tab_cost']].concat(off ? [['plan','tab_plan']] : [], [['inv','tab_inv'], ['com','tab_com'], ['view','tab_view']]);
  const el = document.getElementById('ptools');
  el.innerHTML = `<div class="eyebrow">${t(rent ? 'pt_rent' : 'pt_e')}</div><h2>${t('pt_t')}</h2>
  <div class="tabs" role="tablist">${tabs.map((x,i) => `<button role="tab" data-tab="${x[0]}" class="${i?'':'on'}">${t(x[1])}</button>`).join('')}</div>
  <div class="tpanels glass">
    ${rent ? `<div class="tp on" data-p="rent"><div class="tgrid"><div class="ctlz">
        <h4 style="margin-top:0">${t('r_chq')}</h4><div class="seg" id="rChq">${[1,2,4,6,12].map(n => `<button data-v="${n}" class="${n === 4 ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div class="kv" style="margin-top:14px"><span>${t('y_rent')}</span><b>${fmtAED(p.price)}</b></div><div class="kv"><span>${t('r_each')}</span><b id="rEach"></b></div>
        <p class="muted small">${t('r_note')}</p></div>
      <div class="outz"><div id="rRows"></div><div class="big sm2"><span>${t('r_total')}</span><b id="rTot"></b></div><div class="kv"><span>${t('r_house')}</span><b id="rHouse"></b></div></div></div></div>` : `
    <div class="tp on" data-p="cost"><div class="tgrid">
      <div class="ctlz">
        ${slider('dp', t('down'), Fin.minDown(p.price), 80, 5, 25)}
        ${slider('rt', t('rate'), 2.5, 7.5, .05, 4.25)}
        ${slider('yr', t('years'), 5, 25, 1, 25)}
        <p class="muted small">${t('cost_note')}</p>
      </div>
      <div class="outz">
        <div class="big"><span>${t('monthly')}</span><b id="oMo"></b></div>
        <div class="kv"><span>${t('loan')}</span><b id="oLoan"></b></div>
        <div class="stack" id="oBar"></div>
        <div id="oFees"></div>
        <div class="big sm2"><span>${t('cash')}</span><b id="oCash"></b></div>
      </div></div></div>
    ${off ? `<div class="tp" data-p="plan"><p class="muted">${t('plan_note')}</p><div class="tl" id="tl"></div></div>` : ''}
    <div class="tp" data-p="inv"><div class="tgrid">
      <div class="ctlz">
        <div class="gvb ${Fin.goldenVisa(p)?'yes':''}"><b>${Fin.goldenVisa(p) ? '★ ' + t('gv_yes') : t('gv_no')}</b><p>${t(Fin.goldenVisa(p) ? 'gv_yes_p' : 'gv_no_p')}</p></div>
        ${slider('yl', t('inv_gross'), 2, 10, .5, 6)}
        <div class="kv"><span>${t('inv_rent')}</span><b id="iRent"></b></div>
        <div class="kv"><span>${t('inv_sc')}</span><b id="iSc"></b></div>
        <div class="kv hl"><span>${t('inv_net')}</span><b id="iNet"></b></div>
        ${slider('gr', t('inv_growth'), 0, 10, .5, 4)}
      </div>
      <div class="outz"><h4>${t('inv_5y')}</h4><svg id="iChart" viewBox="0 0 400 220" class="chart"></svg>
        <div class="legend"><span><i class="lg1"></i>${t('inv_value')}</span><span><i class="lg2"></i>${t('inv_cum')}</span></div>
        <div class="big sm2"><span>${t('inv_total')}</span><b id="iGain"></b></div><p class="muted small">${t('inv_note')}</p></div></div></div>`}
    <div class="tp" data-p="com"><h4>${t('com_t')}</h4><div class="com">${PLACES.map(pl => { const m = driveMin(p, pl);
      return `<div class="crow"><span>${tx(pl.en, pl.ar)}</span><div class="cbar"><i style="--w:${Math.min(100, m / 60 * 100)}%"></i></div><b>${m} ${t('min')}</b></div>`; }).join('')}</div>
      <p class="muted small">${t('com_note')}</p></div>
    <div class="tp" data-p="view">
      <h4>${t('vw_day')}</h4><div class="chips" id="vDays"></div>
      <h4>${t('vw_time')}</h4><div class="chips" id="vTimes"><span class="muted small">${t('vw_need')}</span></div>
      <h4>${t('vw_how')}</h4><div class="seg" id="vHow"><button data-v="inp" class="on">${t('vw_inp')}</button><button data-v="vid">${t('vw_vid')}</button></div>
      <p style="margin-top:18px"><button class="btn wa" id="vGo">${t('vw_go')}</button></p>
    </div>
  </div>`;
  const $ = id => document.getElementById(id);
  el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
    el.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    el.querySelectorAll('.tp').forEach(x => x.classList.toggle('on', x.dataset.p === b.dataset.tab));
    if (b.dataset.tab === 'com') el.querySelectorAll('.cbar i').forEach(i => { i.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { i.style.width = i.style.getPropertyValue('--w'); })); });
  });
  if (rent) {
    const paint = n => { const c = Fin.rentCosts(p, n); $('rEach').textContent = fmtAED(c.first); countTo($('rTot'), c.total, fmtAED); $('rHouse').textContent = fmtAED(c.house) + ' ' + t('per_month');
      $('rRows').innerHTML = [['r_first', c.first], ['r_dep', c.dep], ['r_agent', c.agent], ['r_ejari', c.ejari], ['r_dewa', c.dewa]].map(r => `<div class="kv"><span>${t(r[0])}</span><b>${fmtAED(r[1])}</b></div>`).join(''); };
    $('rChq').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('rChq').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); paint(+b.dataset.v); };
    paint(4);
  }
  // cost + mortgage
  if (!rent) { const cost = function(){
    const dp = +$('s_dp').value, rt = +$('s_rt').value, yr = +$('s_yr').value;
    $('v_dp').textContent = dp + '% · ' + fmtShort(p.price * dp / 100); $('v_rt').textContent = rt.toFixed(2) + '%'; $('v_yr').textContent = yr;
    const loan = p.price * (1 - dp / 100), mo = Fin.monthly(loan, rt, yr), c = Fin.costs(p.price, loan), down = p.price * dp / 100;
    countTo($('oMo'), mo, fmtAED); $('oLoan').textContent = fmtAED(loan); countTo($('oCash'), down + c.fees, fmtAED); $('sideMo').textContent = fmtAED(mo);
    const rows = [['f_down', down, 'c0'], ['f_dld', c.dld, 'c1'], ['f_agent', c.agent, 'c2'], ['f_trustee', c.trustee, 'c3'], ['f_mreg', c.mreg, 'c4']];
    const tot = down + c.fees;
    $('oBar').innerHTML = rows.map(r => `<i class="${r[2]}" style="width:${r[1] / tot * 100}%"></i>`).join('');
    $('oFees').innerHTML = rows.map(r => `<div class="kv"><span><i class="dot ${r[2]}"></i>${t(r[0])}</span><b>${fmtAED(r[1])}</b></div>`).join('');
  };
  ['dp','rt','yr'].forEach(k => $('s_' + k).addEventListener('input', cost)); cost(); }
  // payment plan
  if (off){
    const [pre, post] = p.plan.split('/').map(Number), book = 10, inst = pre - book, n = Math.max(2, Math.round(inst / 10));
    const st = [[t('plan_book'), t('today'), book], [t('plan_build'), n + ' ' + t('plan_inst'), inst], [t('plan_hand'), p.handover, post]];
    $('tl').innerHTML = st.map((x, i) => `<div class="tls" style="--d:${i * .15}s"><div class="tln">${x[2]}%</div><b>${x[0]}</b><span class="muted">${x[1]}</span><span class="gold">${fmtAED(p.price * x[2] / 100)}</span></div>`).join('<div class="tlc"></div>');
  }
  // invest
  if (!rent) { const inv = function(){
    const g = +$('s_gr').value, yl = +$('s_yl').value; $('v_gr').textContent = g.toFixed(1) + '%'; $('v_yl').textContent = yl.toFixed(1) + '%';
    const r = Fin.invest(p, g, yl);
    $('iRent').textContent = fmtAED(r.rent); $('iSc').textContent = '- ' + fmtAED(r.sc); $('iNet').textContent = pct(r.net); countTo($('iGain'), r.gain, fmtAED);
    const W = 400, H = 220, pad = 34, max = r.yrs[4].value * 1.05, bw = (W - pad * 2) / 6;
    const yv = v => H - 26 - v / max * (H - 50);
    let svg = `<line x1="${pad}" x2="${W - 10}" y1="${H - 26}" y2="${H - 26}" stroke="rgba(255,255,255,.15)"/>`;
    [{y:0, value:p.price, rent:0}].concat(r.yrs).forEach((d, i) => {
      const x = pad + i * bw + bw * .18, w = bw * .64;
      svg += `<rect x="${x}" y="${yv(d.value)}" width="${w}" height="${H - 26 - yv(d.value)}" rx="4" fill="url(#gg)"><animate attributeName="height" from="0" to="${H - 26 - yv(d.value)}" dur=".6s"/><animate attributeName="y" from="${H - 26}" to="${yv(d.value)}" dur=".6s"/></rect>`;
      if (d.rent > 0) svg += `<rect x="${x + w * .25}" y="${yv(d.rent)}" width="${w * .5}" height="${H - 26 - yv(d.rent)}" rx="3" fill="#25d366" opacity=".85"/>`;
      svg += `<text x="${x + w / 2}" y="${H - 8}" text-anchor="middle" fill="#a8a29a" font-size="12">${i ? tx('Y','س') + i : t('today')}</text>`;
    });
    svg += `<text x="${pad + 5 * bw + bw * .5}" y="${yv(r.yrs[4].value) - 8}" text-anchor="middle" fill="#f0d79e" font-size="12" font-weight="700">${fmtShort(r.yrs[4].value)}</text>`;
    $('iChart').innerHTML = `<defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d79e"/><stop offset="1" stop-color="#8a6a32"/></linearGradient></defs>` + svg;
  };
  ['gr','yl'].forEach(k => $('s_' + k).addEventListener('input', inv)); inv(); }
  // viewing
  let day = null, time = null, how = 'inp';
  const days = []; const d0 = new Date(); for (let i = 1; days.length < 7; i++){ const d = new Date(d0); d.setDate(d0.getDate() + i); if (d.getDay() !== 0) days.push(d); }
  const dl = d => d.toLocaleDateString(LANG === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', {weekday:'short', day:'numeric', month:'short'});
  $('vDays').innerHTML = days.map((d, i) => `<button data-d="${i}">${dl(d)}</button>`).join('');
  $('vDays').onclick = e => { const b = e.target.closest('button'); if (!b) return; day = days[+b.dataset.d]; time = null;
    $('vDays').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    $('vTimes').innerHTML = ['10:00','11:30','13:00','14:30','16:00','17:30','19:00'].map(h => `<button data-t="${h}">${h}</button>`).join(''); };
  $('vTimes').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; time = b.dataset.t; $('vTimes').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
  $('vHow').onclick = e => { const b = e.target.closest('button'); if (!b) return; how = b.dataset.v; $('vHow').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
  $('vGo').onclick = () => {
    if (!day || !time) { toast(t('vw_need')); return; }
    const when = dl(day) + ' ' + time, mode = how === 'vid' ? t('vw_vid') : t('vw_inp');
    const msg = tx(`Hi Al Sajid Real Estate, I would like a viewing of ${p.en} (ref ${p.id}) on ${when}, ${mode.toLowerCase()}.`, `مرحباً الساجد للعقارات، أود معاينة ${p.ar} (المرجع ${p.id}) يوم ${when}، ${mode}.`);
    Oasis.ask({kind:'view', title: tx('Book your viewing', 'احجز معاينتك'), sub: tx(p.en, p.ar) + ' · ' + when + ' · ' + mode, wa: waLink(msg),
      interest: `Viewing ${p.id} ${p.en} · ${when} · ${how === 'vid' ? 'video call' : 'in person'}`, message: msg, value: p.price, event: {id:p.id, when, mode}})
      .then(r => { if (r && r.state === 'sent') toast(t('vw_ok')); });
  };
}
function slider(k, label, min, max, step, val){
  return `<label class="rng"><span>${label}<b id="v_${k}"></b></span><input type="range" id="s_${k}" min="${min}" max="${max}" step="${step}" value="${Math.max(min, Math.min(max, val))}"></label>`;
}
function countTo(el, v, f){
  const from = el._v || 0, t0 = performance.now(); el._v = v; cancelAnimationFrame(el._r);
  const step = n => { const k = Math.min(1, (n - t0) / 450), e = 1 - Math.pow(1 - k, 3); el.textContent = f(from + (v - from) * e); if (k < 1) el._r = requestAnimationFrame(step); };
  el._r = requestAnimationFrame(step);
}
window.countTo = countTo;
})();
