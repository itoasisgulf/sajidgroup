// Shared: language, header, footer, reveal, particle wake, helpers.
(function(){
const T = {
  nav_home:['Home','الرئيسية'], nav_list:['Properties','العقارات'], nav_areas:['Areas','المناطق'], nav_about:['About','من نحن'], nav_contact:['Contact','تواصل'],
  cta_view:['Book a viewing','احجز معاينة'], lang:['العربية','English'],
  hero_t:['Dubai homes, seen before you visit.','منازل دبي، تراها قبل أن تزورها.'],
  hero_p:['Buy, sell, rent or invest with Al Sajid Real Estate. Fly from the skyline to the building and the floor before you book a visit.','اشترِ أو بع أو استأجر أو استثمر مع الساجد للعقارات. حلّق من الأفق إلى المبنى والطابق قبل أن تحجز زيارة.'],
  hero_b1:['Explore properties','استكشف العقارات'], hero_b2:['Try the 3D journey','جرّب الرحلة ثلاثية الأبعاد'], scroll:['Scroll','مرّر'],
  s_area:['Area','المنطقة'], s_type:['Type','النوع'], s_beds:['Bedrooms','غرف النوم'], s_budget:['Budget','الميزانية'], s_go:['Search','بحث'],
  any:['Any','الكل'], studio:['Studio','استوديو'], upto:['Up to','حتى'],
  b_eyebrow:['Built for you, live','يُبنى أمامك'],
  st0_t:['Foundation','الأساسات'], st0_p:['Every home starts with solid ground. Scroll to watch a tower rise.','كل منزل يبدأ بأساس متين. مرّر لتشاهد البرج يرتفع.'],
  st1_t:['Structure','الهيكل'], st1_p:['Floor by floor, the core and slabs go up.','طابقاً بعد طابق، يرتفع القلب والأسقف.'],
  st2_t:['Facade','الواجهة'], st2_p:['Glass, light and shade. Switch the time of day below.','زجاج وضوء وظل. غيّر وقت اليوم بالأسفل.'],
  st3_t:['Residences','المساكن'], st3_p:['Lights on. Pick a floor and step inside on any listing page.','الأضواء مضاءة. اختر طابقاً وادخل من صفحة أي عقار.'],
  floors:['Floors','طوابق'], height:['Height','الارتفاع'], units:['Homes','وحدات'], view:['View','الإطلالة'],
  morning:['Morning','صباح'], golden:['Golden hour','الغروب'], night:['Twilight','المساء'],
  feat_e:['Featured','مختارة'], feat_t:['Homes worth the trip','منازل تستحق الزيارة'], all_list:['See all properties','كل العقارات'],
  xr_e:['Look through the walls','انظر عبر الجدران'], xr_t:['X-ray any home','أشعة سينية لأي منزل'], xr_p:['Move your finger or mouse over the photo to reveal the plan behind it.','حرّك إصبعك أو الفأرة فوق الصورة لتكشف المخطط خلفها.'],
  ar_e:['Neighbourhoods','الأحياء'], ar_t:['Where Dubai lives','أين تعيش دبي'], from:['From','ابتداءً من'], gy:['Gross yield','العائد الإجمالي'],
  stat1:['Property services','خدمات عقارية'], stat2:['Areas covered','منطقة'], stat3:['Languages','لغات'], stat4:['Companies in our group','شركات في مجموعتنا'],
  cta_t:['Talk to our team','تحدّث مع فريقنا'], cta_p:['WhatsApp us your budget and area and we will help you find the right home.','أرسل لنا ميزانيتك والمنطقة على واتساب وسنساعدك في العثور على المنزل المناسب.'],
  wa:['WhatsApp us','راسلنا على واتساب'],
  f_about:['Property sales, leasing, management, valuation and investment advice in Dubai. A Sajid Group company.','بيع العقارات وتأجيرها وإدارتها وتقييمها والاستشارات الاستثمارية في دبي. إحدى شركات مجموعة ساجد.'],
  f_demo:['Preview: the homes, buildings and prices on this site are samples, not real offers. Real listings will replace them.','معاينة: العقارات والمباني والأسعار في هذا الموقع نماذج وليست عروضاً حقيقية. ستحل محلها عقارات حقيقية.'],
  credits:['Credits and licences','المصادر والتراخيص'],
  apt:['Apartment','شقة'], villa:['Villa','فيلا'], townhouse:['Townhouse','تاون هاوس'], penthouse:['Penthouse','بنتهاوس'],
  ready:['Ready','جاهز'], offplan:['Off-plan','على الخارطة'], status:['Status','الحالة'], all:['All','الكل'],
  bed:['bed','غرف'], bath:['bath','حمام'], sqft:['sq ft','قدم²'], tour3d:['3D tour','جولة 3D'],
  l_t:['Properties for sale','عقارات للبيع'], l_p:['Open any home to see the area, the building and the floor in 3D.','افتح أي عقار لترى المنطقة والمبنى والطابق بالأبعاد الثلاثية.'],
  sort:['Sort','ترتيب'], s_new:['Newest','الأحدث'], s_low:['Price low to high','السعر من الأقل'], s_high:['Price high to low','السعر من الأعلى'],
  results:['homes found','عقار'], reset:['Clear filters','مسح الفلاتر'], none:['No homes match. Try a wider budget or another area.','لا توجد نتائج. جرّب ميزانية أوسع أو منطقة أخرى.'],
  min_p:['Min price','أقل سعر'], max:['Max price','أعلى سعر'],
  p_floor:['Floor','الطابق'], p_unit:['Unit','الوحدة'], p_hand:['Handover','التسليم'], p_plan:['Payment plan','خطة الدفع'], p_ref:['Ref','المرجع'],
  p_about:['About this home','عن هذا المنزل'], p_amen:['Amenities','المرافق'],
  j_e:['3D journey','رحلة ثلاثية الأبعاد'], j_t:['From the sky to the sofa','من السماء إلى الأريكة'],
  j_start:['Start the journey','ابدأ الرحلة'], j_sub:['About 40 seconds. Tap any step to jump.','حوالي 40 ثانية. اضغط أي خطوة للانتقال.'],
  j1:['Dubai','دبي'], j2:['Area','المنطقة'], j3:['Building','المبنى'], j4:['Floor','الطابق'], j5:['Inside','الداخل'],
  j1p:['Satellite view of Dubai. Your home is the gold pin.','منظر دبي من القمر الصناعي. منزلك هو الدبوس الذهبي.'],
  j2p:['Zooming into the neighbourhood. Real 3D buildings from open map data.','نقترب من الحي. مبانٍ ثلاثية الأبعاد حقيقية من بيانات خرائط مفتوحة.'],
  j3p:['The building in gold. Drag to orbit around it.','المبنى باللون الذهبي. اسحب للدوران حوله.'],
  j4p:['Your floor is lit. Drag to spin the tower, pinch to zoom.','طابقك مضاء. اسحب لتدوير البرج، وقرّب بإصبعين.'],
  j5p:['An example interior, not this home. Drag to look around, tap the gold dots to move rooms.','تصميم داخلي توضيحي وليس هذا المنزل. اسحب للنظر حولك، واضغط النقاط الذهبية للتنقل بين الغرف.'],
  j4v:['Home','المنزل'], j4vp:['Your home is lit. Drag to spin around it, pinch to zoom.','منزلك مضاء. اسحب للدوران حوله، وقرّب بإصبعين.'],
  next:['Next','التالي'], prev:['Back','السابق'], replay:['Replay','إعادة'], auto:['Auto play','تشغيل تلقائي'], pause:['Pause','إيقاف'],
  r_living:['Living room','غرفة المعيشة'], r_bed:['Bedroom','غرفة النوم'], r_hall:['Bathroom','الحمام'],
  drag:['Drag to look around','اسحب للنظر حولك'], entering:['Entering the building','الدخول إلى المبنى'], stepping:['Stepping inside','الدخول إلى الشقة'],
  enquire:['Enquire about this home','استفسر عن هذا المنزل'], call:['Call','اتصال'], agent:['Your contact','للتواصل'],
  similar:['Similar homes','منازل مشابهة'], notfound:['This listing is not available.','هذا العقار غير متوفر.'],
  a_t:['Area guide','دليل المناطق'], a_p:['A short guide to six popular Dubai neighbourhoods.','دليل مختصر لست مناطق مرغوبة في دبي.'], see_homes:['See homes','عرض المنازل'],
  ab_t:['Honest advice, from first call to keys','مشورة صادقة، من أول مكالمة حتى استلام المفاتيح'],
  ab_p1:['Whether you are buying, selling, renting or investing, Al Sajid Real Estate gives honest advice and handles the paperwork, viewings and tenants so your property works for you.','سواء كنت تشتري أو تبيع أو تستأجر أو تستثمر، تقدم لك الساجد للعقارات مشورة صادقة وتتولى المعاملات والمعاينات والمستأجرين ليعمل عقارك لصالحك.'],
  ab_p2:['We are part of Sajid Group of Companies in Bur Dubai, so fit-out, maintenance, pest control and PRO services are one call away.','نحن جزء من مجموعة ساجد للشركات في بر دبي، لذا فإن التشطيب والصيانة ومكافحة الحشرات وخدمات المندوب على بعد مكالمة واحدة.'],
  v1:['Clear costs','تكاليف واضحة'], v1p:['See the price, typical Dubai fees and monthly payment before you decide.','شاهد السعر ورسوم دبي المعتادة والقسط الشهري قبل أن تقرر.'],
  v2:['See it first','شاهده أولاً'], v2p:['Explore the area, building and floor in 3D before you visit.','استكشف المنطقة والمبنى والطابق بالأبعاد الثلاثية قبل زيارتك.'],
  v3:['One team','فريق واحد'], v3p:['Sales, leasing and management handled in one place, Monday to Saturday.','البيع والتأجير والإدارة في مكان واحد، من الاثنين إلى السبت.'],
  c_t:['Tell us what you are looking for','أخبرنا عما تبحث عنه'], c_p:['Send us a message and we will get back to you, Monday to Saturday, 9am to 8pm.','أرسل لنا رسالة وسنعاود التواصل معك، من الاثنين إلى السبت، 9 صباحاً إلى 8 مساءً.'],
  c_name:['Your name','اسمك'], c_phone:['Mobile (WhatsApp)','الجوال (واتساب)'], c_email:['Email (optional)','البريد الإلكتروني (اختياري)'], c_int:['I want to','أرغب في'],
  c_buy:['Buy','شراء'], c_rent:['Rent','استئجار'], c_sell:['Sell','بيع'], c_msg:['Message','الرسالة'], c_send:['Send','إرسال'],
  c_ok_t:['Thank you, we got it','شكراً، وصلتنا رسالتك'],
  c_wa:['Or chat now on WhatsApp','أو تحدث الآن على واتساب'],
  e_name:['Please type your name','يرجى كتابة اسمك'], e_phone:['Please type a UAE mobile, for example 050 123 4567','يرجى كتابة رقم جوال إماراتي، مثل 050 123 4567'], e_email:['That email does not look right','البريد الإلكتروني غير صحيح'],
  office:['Office','المكتب'], hours:['Hours','ساعات العمل'], hours_v:['Mon to Sat, 9am to 8pm','الاثنين إلى السبت، 9 صباحاً إلى 8 مساءً'],
  addr:['Al Abbas Building, Khalid Bin Al Waleed Road, Bur Dubai','مبنى العباس، شارع خالد بن الوليد، بر دبي']
};
Object.assign(T, window.T2 || {});
const store = {get(k){ try { return localStorage.getItem(k); } catch(_) { return null; } }, set(k, v){ try { localStorage.setItem(k, v); } catch(_) {} }};
window.store = store;
const qLang = new URLSearchParams(location.search).get('lang');
if (qLang === 'ar' || qLang === 'en') store.set('asre_lang', qLang);
const lang = (qLang || store.get('asre_lang')) === 'ar' ? 'ar' : 'en';
const L = lang === 'ar' ? 1 : 0;
window.LANG = lang;
window.t = k => (T[k] ? T[k][L] : k);
window.tx = (en, ar) => (L ? ar : en);
document.documentElement.lang = lang;
document.documentElement.dir = L ? 'rtl' : 'ltr';

// currency: AED per 1 unit. Approximate rates, not live.
window.CUR = {AED:[1,'درهم'], USD:[3.6725,'دولار'], EUR:[3.95,'يورو'], GBP:[4.65,'جنيه'], INR:[0.0425,'روبية'], PKR:[0.0132,'روبية باكستانية'], SAR:[0.979,'ريال'], CNY:[0.505,'يوان'], RUB:[0.041,'روبل']};
let cur = store.get('asre_cur'); if (!CUR[cur]) cur = 'AED';
window.CURCODE = cur;
const num = n => n.toLocaleString(L ? 'ar-AE-u-nu-latn' : 'en-US', {maximumFractionDigits:0});
window.fmtAEDonly = n => (L ? num(Math.round(n)) + ' درهم' : 'AED ' + num(Math.round(n)));
window.fmtAED = n => { if (cur === 'AED') return fmtAEDonly(n); const v = n / CUR[cur][0], r = v > 1e5 ? Math.round(v/1000)*1000 : Math.round(v);
  return L ? num(r) + ' ' + CUR[cur][1] : cur + ' ' + num(r); };
window.fmtShort = n => { const v = n / CUR[cur][0], c = L ? ' ' + CUR[cur][1] : '', pre = L ? '' : cur + ' ';
  if (v >= 1e9) return pre + (Math.round(v/1e7)/100) + (L ? ' مليار' : 'B') + c;
  if (v >= 1e6) return pre + (Math.round(v/1e4)/100) + (L ? ' مليون' : 'M') + c;
  return pre + Math.round(v/1000) + (L ? ' ألف' : 'K') + c; };
window.areaById = id => AREAS.find(a => a.id === id);
window.WA = '971528264786';
window.TEL = ['+971528264786', '+971527341966']; window.TELS = ['+971 52 826 4786', '+971 52 734 1966'];
window.EMAIL = 'info@sajidgroup.com';
window.isRent = p => p.purpose === 'rent';
window.priceLbl = p => fmtAED(p.price) + (isRent(p) ? ' ' + t('per_year') : '');
window.fromPrice = (id, purpose) => { const v = LISTINGS.filter(p => p.area === id && p.purpose === (purpose || 'sale')).map(p => p.price); return v.length ? Math.min(...v) : 0; };
window.waLink = msg => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
window.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

window.cardHTML = p => {
  const a = areaById(p.area);
  return `<a class="card rv tilt" href="property.html?id=${p.id}">
    <div class="ph"><img loading="lazy" src="assets/img/${p.imgs[0]}" alt="${esc(tx(p.en,p.ar))}">
      <button class="fav" type="button" data-fav="${p.id}" aria-label="${t('save')}">♥</button>
      <div class="tags"><span class="chip ${p.status==='offplan'?'':'green'}">${isRent(p) ? t('p_rent') : t(p.status)}</span>${p.sample ? `<span class="chip smp">${t('sample')}</span>` : ''}</div>
      <span class="chip d3">◆ ${t('tour3d')}</span></div>
    <div class="bd"><div class="price">${priceLbl(p)}</div><h3>${esc(tx(p.en,p.ar))}</h3>
      <div class="meta"><span>${tx(a.en,a.ar)}</span><span>${p.beds? p.beds+' '+t('bed') : t('studio')}</span><span>${p.baths} ${t('bath')}</span><span>${p.sqft.toLocaleString()} ${t('sqft')}</span></div></div></a>`;
};

function applyI18n(root){
  root.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  root.querySelectorAll('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); });
}
window.applyI18n = applyI18n;

const page = document.body.dataset.page;
const waSvg = '<svg viewBox="0 0 24 24" fill="#062b14"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
document.body.insertAdjacentHTML('afterbegin', `
<div class="progress" id="prog"></div>
<header class="hdr" id="hdr"><div class="in">
  <a class="logo" href="index.html" aria-label="Al Sajid Real Estate"><i>S</i><span>${L?'الساجد للعقارات':'AL SAJID'}<small>${L?'':'REAL ESTATE'}</small></span></a>
  <nav class="nav" id="nav">
    <a href="index.html" class="${page==='home'?'on':''}" data-i="nav_home"></a>
    <a href="listings.html" class="${page==='list'||page==='prop'?'on':''}" data-i="nav_list"></a>
    <a href="map.html" class="${page==='map'?'on':''}" data-i="nav_map"></a>
    <a href="match.html" class="${page==='match'?'on':''}"><span class="spark">✦</span> <span data-i="nav_match"></span></a>
    <a href="areas.html" class="${page==='areas'?'on':''}" data-i="nav_areas"></a>
    <a href="contact.html" class="${page==='contact'?'on':''}" data-i="nav_contact"></a>
    <label class="curSel" title="${t('cur_note')}"><span data-i="cur"></span><select id="curSel">${Object.keys(CUR).map(c => `<option ${c===cur?'selected':''}>${c}</option>`).join('')}</select></label>
  </nav>
  <div class="tools"><a class="savedBtn ${page==='saved'?'on':''}" href="saved.html" aria-label="${t('nav_saved')}">♥<b id="savedN"></b></a><button class="btn lang" id="langBtn" data-i="lang"></button><a class="btn gold" href="contact.html" data-i="cta_view"></a>
  <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button></div>
</div></header>
<canvas id="wake"></canvas>`);
document.body.insertAdjacentHTML('beforeend', `
<footer class="ftr"><div class="wrap"><div class="cols">
  <div><img class="flogo" src="assets/img/logo.png" width="206" height="162" alt="Al Sajid Real Estate"><p data-i="f_about"></p></div>
  <div><a href="listings.html" data-i="nav_list"></a><br><a href="areas.html" data-i="nav_areas"></a><br><a href="about.html" data-i="nav_about"></a><br><a href="contact.html" data-i="nav_contact"></a></div>
  <div>${TEL.map((n,i)=>`<a href="tel:${n}" dir="ltr">${TELS[i]}</a>`).join('<br>')}<br><a href="mailto:${EMAIL}">${EMAIL}</a><br><span data-i="office"></span>: <span data-i="addr"></span><br><span data-i="hours"></span>: <span data-i="hours_v"></span><br><a href="about.html#credits" data-i="credits"></a><br><a href="https://sajidgroup.com" target="_blank" rel="noopener">${tx('Sajid Group of Companies','مجموعة ساجد للشركات')}</a></div>
</div><p class="demo" data-i="f_demo"></p></div></footer>
<a class="waFloat" id="waFloat" href="${waLink(L?'مرحباً، أبحث عن عقار في دبي':'Hi, I am looking for a property in Dubai')}" target="_blank" rel="noopener" aria-label="WhatsApp">${waSvg}</a>`);
applyI18n(document);

document.getElementById('curSel').onchange = e => { store.set('asre_cur', e.target.value); location.reload(); };
document.getElementById('langBtn').onclick = () => { const nl = L ? 'en' : 'ar'; store.set('asre_lang', nl); const u = new URL(location.href); u.searchParams.set('lang', nl); location.href = u.href; };
const nav = document.getElementById('nav');
document.getElementById('burger').onclick = () => nav.classList.toggle('open');
nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });

const hdr = document.getElementById('hdr'), prog = document.getElementById('prog');
function onScroll(){
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  hdr.classList.toggle('solid', y > 40 || page !== 'home');
  prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
window.observeReveal = root => (root||document).querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
observeReveal();

// card tilt on desktop pointers
window.bindTilt = root => {
  if (!matchMedia('(hover:hover)').matches) return;
  (root||document).querySelectorAll('.tilt').forEach(c => {
    c.onpointermove = e => { const r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
      c.style.transform = `perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`; };
    c.onpointerleave = () => { c.style.transform = ''; };
  });
};
bindTilt();

// gold particle wake that follows the pointer or finger
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv = document.getElementById('wake'), cx = cv.getContext('2d');
let parts = [], dpr = Math.min(devicePixelRatio || 1, 2), running = false;
function size(){ cv.width = innerWidth*dpr; cv.height = innerHeight*dpr; }
size(); addEventListener('resize', size);
function spawn(x, y, n){ if (reduce) return; for (let i=0;i<n;i++) parts.push({x, y, vx:(Math.random()-.5)*1.6, vy:(Math.random()-.5)*1.6-.4, life:1, r:Math.random()*2.2+.6});
  if (parts.length > 220) parts.splice(0, parts.length-220); if (!running){ running = true; requestAnimationFrame(tick); } }
function tick(){
  cx.clearRect(0,0,cv.width,cv.height);
  for (const p of parts){ p.x += p.vx; p.y += p.vy; p.vy += .015; p.life -= .018;
    cx.globalAlpha = Math.max(p.life,0)*.9; cx.fillStyle = p.life > .5 ? '#f0d79e' : '#d9b36c';
    cx.beginPath(); cx.arc(p.x*dpr, p.y*dpr, p.r*dpr, 0, 6.283); cx.fill(); }
  parts = parts.filter(p => p.life > 0);
  if (parts.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0,0,cv.width,cv.height); }
}
let lx = 0, ly = 0;
addEventListener('pointermove', e => { const d = Math.hypot(e.clientX-lx, e.clientY-ly); if (d > 6){ spawn(e.clientX, e.clientY, Math.min(4, d/10|0+1)); lx = e.clientX; ly = e.clientY; } }, {passive:true});
window.spawnParticles = spawn;

// saved homes, lead log, toast
const jget = (k, d) => { try { const v = JSON.parse(store.get(k)); return v == null ? d : v; } catch(_) { return d; } };
const jput = (k, v) => store.set(k, JSON.stringify(v));
window.logLead = (type, data, extra) => { const l = jget('asre_events', []); l.unshift(Object.assign({type, data:data||{}, at:Date.now()}, extra || {})); jput('asre_events', l.slice(0, 80)); };
window.readLeads = () => jget('asre_events', []);
window.Saved = {
  list: () => jget('asre_saved', []).filter(id => LISTINGS.some(p => p.id === id)),
  has: id => Saved.list().includes(id),
  toggle(id){ const l = Saved.list(), i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else { l.unshift(id); logLead('save', {id}); } jput('asre_saved', l); paintSaved(); return i < 0; }
};
function paintSaved(){
  const l = Saved.list(), n = document.getElementById('savedN');
  if (n) { n.textContent = l.length || ''; n.parentElement.classList.toggle('has', l.length > 0); }
  document.querySelectorAll('[data-fav]').forEach(b => { const on = l.includes(b.dataset.fav); b.classList.toggle('on', on); if (b.dataset.lbl) b.querySelector('span').textContent = t(on ? 'saved' : 'save'); });
}
window.paintSaved = paintSaved; paintSaved();
document.addEventListener('click', e => { const b = e.target.closest('[data-fav]'); if (!b) return; e.preventDefault(); e.stopPropagation();
  const on = Saved.toggle(b.dataset.fav); if (on) { const r = b.getBoundingClientRect(); spawn(r.left + r.width/2, r.top + r.height/2, 14); } });
let toastT = 0;
window.toast = msg => { let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast glass'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); };
})();
