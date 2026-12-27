// Lead form. Sends the lead to Oasis (oasis.js); with no Oasis link it stays in this browser. WhatsApp is always offered.
(function(){
const $ = id => document.getElementById(id);
const q = new URLSearchParams(location.search), ref = (q.get('ref') || '').toUpperCase();
const listing = LISTINGS.find(p => p.id === ref);
const opt = (v, l) => `<option value="${v}">${l}</option>`;
$('cInt').innerHTML = opt('buy', t('c_buy')) + opt('rent', t('c_rent')) + opt('sell', t('c_sell')) + opt('manage', t('c_manage')) + opt('value', t('c_value')) + opt('invest', t('c_invest'));
if ([...$('cInt').options].some(o => o.value === q.get('for'))) $('cInt').value = q.get('for');
$('cArea').innerHTML = opt('', t('any')) + AREAS.map(a => opt(a.id, tx(a.en,a.ar))).join('');
if (listing){ $('cInt').value = isRent(listing) ? 'rent' : 'buy'; $('cArea').value = listing.area; $('cMsg').value = tx(`I am interested in ${listing.en} (ref ${listing.id}).`, `أنا مهتم بـ ${listing.ar} (المرجع ${listing.id}).`); }
const wa0 = waLink(tx('Hi Al Sajid Real Estate, I am looking for a home in Dubai.','مرحباً الساجد للعقارات، أبحث عن منزل في دبي.'));
$('sideWa').href = wa0;
const phoneOk = Oasis.phoneOk;
let busy = false;
$('lead').addEventListener('submit', async e => {
  e.preventDefault(); if (busy) return;
  const name = $('cName').value.trim(), phone = $('cPhone').value.trim(), email = $('cEmail').value.trim();
  let ok = true;
  $('eName').textContent = name.length >= 2 ? '' : (ok = false, t('e_name'));
  $('ePhone').textContent = phoneOk(phone) ? '' : (ok = false, t('e_phone'));
  $('eEmail').textContent = !email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : (ok = false, t('e_email'));
  if (!ok){ const f = document.querySelector('.err:not(:empty)'); f && f.parentElement.querySelector('input').focus(); return; }
  const lead = {name, phone, email, intent:$('cInt').value, area:$('cArea').value, msg:$('cMsg').value.trim(), ref, at:new Date().toISOString()};
  const a = areaById(lead.area), lst = LISTINGS.find(p => p.id === ref);
  $('okWa').href = waLink(tx(`Hi Al Sajid Real Estate, I am ${name}. I am asking about: ${$('cInt').selectedOptions[0].text}${a ? ', ' + a.en : ''}. ${lead.msg}`, `مرحباً الساجد للعقارات، أنا ${name}. أرغب في ${$('cInt').selectedOptions[0].text}${a ? ' في ' + a.ar : ''}. ${lead.msg}`));
  if ($('cHp').value) { $('okP').textContent = Oasis.result({state:'sent'}); $('lead').hidden = true; $('okBox').hidden = false; return; }
  busy = true; const btn = $('lead').querySelector('[type=submit]'); btn.disabled = true;
  const r = await Oasis.send('form', {name, phone, email, consent: $('cOk').checked, value: lst ? lst.price : 0,
    interest: [lead.intent, a ? a.en : '', ref].filter(Boolean).join(' · '), message: lead.msg, event: {intent: lead.intent, area: lead.area, ref}});
  busy = false; btn.disabled = false;
  if (r.state === 'refused') { $('ePhone').textContent = Oasis.result(r); return; }
  $('okP').textContent = Oasis.result(r);
  if (r.state !== 'sent') $('okT').textContent = t('c_last_t');
  $('lead').hidden = true; $('okBox').hidden = false; $('okBox').scrollIntoView({behavior:'smooth', block:'center'});
});
['cName','cPhone','cEmail'].forEach(id => $(id).addEventListener('input', () => { $('e' + id.slice(1)).textContent = ''; }));
})();
