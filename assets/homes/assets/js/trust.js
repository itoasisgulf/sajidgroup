// Contact card on the property page, and the notice that shows whether a home is a sample or has an advertising permit.
window.Trust = {
  notice: p => p.sample
    ? `<div class="vbox wait"><b>${tx('Sample home','عقار نموذجي')}</b><span>${tx('Shown to preview the website. It is not for sale, and the photos and price are examples.', 'معروض لمعاينة الموقع. ليس للبيع، والصور والسعر أمثلة فقط.')}</span></div>`
    : p.permit ? `<p class="muted small">${tx('Advertising permit','تصريح الإعلان')} <span dir="ltr">${esc(p.permit)}</span></p>` : '',
  contactCard: () => `<div class="agc"><b>${tx('Al Sajid Real Estate','الساجد للعقارات')}</b><p class="muted small" style="margin:6px 0 0">${TELS.map((n, i) => `<a href="tel:${TEL[i]}" dir="ltr">${n}</a>`).join('<br>')}<br><a href="mailto:${EMAIL}">${EMAIL}</a><br>${t('hours_v')}</p></div>`
};
