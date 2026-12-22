
const CONFIG = {
  leadEndpoint: '',
  sheets: { services: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3JRz3efNxWM8Z3LTiLSe8Dak94VoILO1gnERyC5487SkHbxBROuR3ramDANrZvYLlxYhRYu0-q4KH/pub?gid=1979273479&single=true&output=csv',
     reviews: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3JRz3efNxWM8Z3LTiLSe8Dak94VoILO1gnERyC5487SkHbxBROuR3ramDANrZvYLlxYhRYu0-q4KH/pub?gid=1373949254&single=true&output=csv',
      settings: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3JRz3efNxWM8Z3LTiLSe8Dak94VoILO1gnERyC5487SkHbxBROuR3ramDANrZvYLlxYhRYu0-q4KH/pub?gid=2005044952&single=true&output=csv', 
      photos: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3JRz3efNxWM8Z3LTiLSe8Dak94VoILO1gnERyC5487SkHbxBROuR3ramDANrZvYLlxYhRYu0-q4KH/pub?gid=1223971751&single=true&output=csv' },
  cacheMinutes: 5
};


const DATA = {
  settings: {
    phone: '+79951292995',
    phone_display: '+7 995 129-29-95',
    hours: 'ежедневно 10:00–21:00',
    address: 'Новосибирская область, Новосибирский район, пос. Озерный, Промышленная улица, 10/3, 630040',
    address_short: 'пос. Озерный, Промышленная 10/3',
    rating: '5.0',
    ratings_count: '83',
    reviews_count: '52',
    max_url: 'https://max.ru/u/f9LHodD0cOL6Aus7Ks5JKeim5BopKuQJEFMwKhBQS_efSd_P0ReOdJe_tPw',
    whatsapp_url: 'https://wa.me/79951292995?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0.',
    gis_url: 'https://2gis.ru/novosibirsk/firm/70000001098961356',
    gis_route_url: 'https://2gis.ru/novosibirsk/directions/points/%7C82.888661%2C55.13216%3B70000001098961356',
    gis_reviews_url: 'https://2gis.ru/novosibirsk/firm/70000001098961356/tab/reviews',
    telegram_url: 'https://t.me/barberryadom',
    hero_title: 'Покосим лишнее. Оставим главное.',
    hero_subtitle: 'Стрижки, борода, камуфляж седины. Отдельный вход, просторный зал, парковка без проблем.'
  },
  services: [
    { group: 'Барбершоп', name: 'Стрижка', price: 1500, prefix: 'от' },
    { group: 'Барбершоп', name: 'Детская стрижка до 7 лет', price: 1300, prefix: 'от' },
    { group: 'Барбершоп', name: 'Стрижка удлинённая', price: 2500, prefix: 'от' },
    { group: 'Барбершоп', name: 'Оформление бороды', price: 1000, prefix: 'от' },
    { group: 'Барбершоп', name: 'Камуфляж седины (голова)', price: 1000, prefix: 'от' },
    { group: 'Барбершоп', name: 'Камуфляж седины (борода)', price: 700, prefix: 'от' },
    { group: 'Барбершоп', name: 'Воск (1 зона)', price: 300, prefix: '' },
    { group: 'Процедуры', name: 'Карбокситерапия', price: 2500, prefix: 'от' }
  ],
  masters: [
    { name: 'Андрей', line: 'Барбер. К нему ходят на стрижку, клиенты пишут, что ходят годами.' },
    { name: 'Виктория', line: 'Женский мастер.' },
    { name: 'Анна', line: 'К ней приводят детей.' }
  ],
  reviews: [
    { name: 'Антон П.', date: '30 июня 2025', rating: 5, verified: false,
      text: 'Хожу на стрижку почти два года. Барбер Андрей мастер своего дела. Локация с отдельным входом, ремонт свежий, руки мастера «золотые». Что ещё нужно от данного заведения?' },
    { name: 'Ирина У.', date: '29 июля 2025', rating: 5, verified: false,
      text: 'Женский мастер Виктория, просто волшебница! Она творит чудеса с жидкими волосами. После стрижки объем держится 1–1,5 месяца. Рекомендую!!!!' },
    { name: 'Алена А.', date: '30 декабря 2025', rating: 5, verified: false,
      text: 'К мастеру Андрею ходим больше года (стрижка) и всегда остаемся довольны. Приятное место, хороший зал (просторный). С парковкой нет проблем. Удачи и процветания Вам!' },
    { name: 'Павел В.', date: '30 марта 2025', rating: 5, verified: true,
      text: 'Спасибо мастерам своего дела, Андрею и Анне, к Андрею хожу сам, к Анне привожу детей, классное место, рекомендую' }
  ],
  photos: {
    'hero': { file: 'hero.jpg', caption: '' },
    'interior-1': { file: 'interior-1.jpg', caption: 'Два рабочих кресла с мойками, кобальтово-синяя стена, столешницы из сине-зелёного мрамора.' },
    'interior-2': { file: 'interior-2.jpg', caption: 'Зона ожидания: мягкие кресла и журнальный столик. Большие окна, шкаф для верхней одежды у входа.' },
    'interior-3': { file: 'interior-3.jpg', caption: 'Стойка ресепшена из тёмно-синего мрамора.' }
  }
};


const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const LOG = '[Покос волос]';


function imgFail(img){
  try {
    img.hidden = true;
    const p = img.nextElementSibling;
    if (p) {
      p.hidden = false;
      const s = p.querySelector('span');
      if (s) s.textContent = img.getAttribute('src') || '';
    }
  } catch (e) {}
}

function esc(v){
  return String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
}
function plural(n, forms){
  n = Math.abs(Number(n)) % 100;
  const d = n % 10;
  if (n > 10 && n < 20) return forms[2];
  if (d > 1 && d < 5) return forms[1];
  if (d === 1) return forms[0];
  return forms[2];
}
function safeUrl(u){
  u = String(u || '').trim();
  return /^(https?:\/\/|tel:)/i.test(u) ? u : '';
}
function telHref(phone){
  let p = String(phone || '').replace(/^tel:/i, '').replace(/[^\d+]/g, '');
 
  if (p && p[0] !== '+' && /^[78]\d{10}$/.test(p)) p = '+7' + p.slice(1);
  return p ? 'tel:' + p : '';
}
function formatPrice(v){
  const raw = String(v == null ? '' : v).trim();
  if (!raw) return '';
  const digits = raw.replace(/[\s\u00A0]/g, '');
  if (/^\d+([.,]\d+)?$/.test(digits)) {
    const n = Math.round(parseFloat(digits.replace(',', '.')));
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽';
  }
  return raw;
}
function fmtRating(r){
  const n = parseFloat(String(r).replace(',', '.'));
  return isNaN(n) ? String(r) : n.toFixed(1);
}
function starsSvg(filled, total = 5){
  let out = '';
  for (let i = 0; i < total; i++) {
    const on = i < filled;
    out += '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="12,2 14.9,8.9 22,9.6 16.6,14.4 18.2,21.5 12,17.8 5.8,21.5 7.4,14.4 2,9.6 9.1,8.9" fill="' + (on ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  }
  return out;
}
const isNo = v => /^(нет|no|false|0)$/i.test(String(v || '').trim());
const isYes = v => /^(да|yes|true|1)$/i.test(String(v || '').trim());
function pick(o, ...keys){
  for (const k of keys) if (o[k] !== undefined) return o[k];
  return '';
}

const state = JSON.parse(JSON.stringify(DATA));

function renderSettings(){
  const s = state.settings;
  const rating = fmtRating(s.rating);
  const rc = Number(s.ratings_count) || 0;
  const vc = Number(s.reviews_count) || 0;
  const binds = Object.assign({}, s, {
    hero_meta: [s.address_short, s.hours].filter(Boolean).join(' · '),
    rating_line: rating + ' в 2ГИС · ' + rc + ' ' + plural(rc, ['оценка', 'оценки', 'оценок']),
    reviews_link: 'Все ' + vc + ' ' + plural(vc, ['отзыв', 'отзыва', 'отзывов']) + ' в 2ГИС',
    reviews_summary: rating + ' · ' + rc + ' ' + plural(rc, ['оценка', 'оценки', 'оценок']) + ' · ' + vc + ' ' + plural(vc, ['отзыв', 'отзыва', 'отзывов']) + '. Рейтинг на основе подтверждённых оценок, по данным 2ГИС.'
  });
  $$('[data-bind]').forEach(el => {
    const v = binds[el.dataset.bind];
    if (v !== undefined && v !== '') el.textContent = v;
  });
  const links = {
    tel: telHref(s.phone),
    max_url: safeUrl(s.max_url),
    whatsapp_url: safeUrl(s.whatsapp_url),
    gis_url: safeUrl(s.gis_url),
    gis_route_url: safeUrl(s.gis_route_url),
    gis_reviews_url: safeUrl(s.gis_reviews_url) || safeUrl(s.gis_url),
    telegram_url: safeUrl(s.telegram_url)
  };
  $$('[data-link]').forEach(el => {
    const url = links[el.dataset.link];
    if (url) { el.setAttribute('href', url); el.hidden = false; }
    else el.hidden = true;
  });
  const hs = $('#hero-stars');
  if (hs) {
    const n = Math.max(0, Math.min(5, Math.round(parseFloat(String(s.rating).replace(',', '.')) || 0)));
    hs.innerHTML = starsSvg(n);
    hs.setAttribute('aria-label', 'Рейтинг ' + rating + ' из 5');
  }
}

function renderServices(){
  const box = $('#price-list');
  if (!box) return;
  const groups = [];
  state.services.forEach(s => {
    let g = groups.find(x => x.name === s.group);
    if (!g) { g = { name: s.group, items: [] }; groups.push(g); }
    g.items.push(s);
  });
  box.innerHTML = groups.map(g =>
    '<div class="price-group"><h3 class="group-title">' + esc(g.name) + '</h3><ul class="receipt">' +
    g.items.map(s =>
      '<li><span class="row-name">' + esc(s.name) + '</span><span class="row-dots" aria-hidden="true"></span>' +
      '<span class="row-price">' + (s.prefix ? '<small>' + esc(s.prefix) + '</small>' : '') + esc(formatPrice(s.price)) + '</span></li>'
    ).join('') + '</ul></div>'
  ).join('');

  const hp = $('#hero-price');
  if (hp) {
    const cut = state.services.find(s => /^стрижка$/i.test(s.name)) || state.services[0];
    if (cut) {
      hp.innerHTML = '<span class="hp-label">' + esc(cut.name) + '</span><span class="hp-price">' + (cut.prefix ? '<small>' + esc(cut.prefix) + '</small>' : '') + esc(formatPrice(cut.price)) + '</span>';
      hp.hidden = false;
    } else hp.hidden = true;
  }

  const sel = $('#f-service');
  if (sel) {
    const prev = sel.value;
    sel.innerHTML = '<option value="">Не выбрано</option>' + state.services.map(s => '<option>' + esc(s.name) + '</option>').join('');
    if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
  }
}

function renderMasters(){
  const ul = $('#masters-list');
  if (!ul) return;
  ul.innerHTML = state.masters.map(m =>
    '<li class="master"><h3 class="master-name">' + esc(m.name) + '</h3><p>' + esc(m.line) + '</p></li>'
  ).join('');
}

function renderReviews(){
  const box = $('#reviews-list');
  if (!box) return;
  box.innerHTML = state.reviews.map(r => {
    const n = Math.max(0, Math.min(5, Number(r.rating) || 5));
    return '<article class="quote"><blockquote><p>' + esc(r.text) + '</p></blockquote>' +
      '<footer class="q-meta"><span class="stars" role="img" aria-label="Оценка ' + n + ' из 5">' + starsSvg(n) + '</span>' +
      '<span class="q-name">' + esc(r.name) + '</span>' + (r.date ? '<span>' + esc(r.date) + '</span>' : '') +
      (r.verified ? '<span class="badge">Подтверждённый визит</span>' : '') + '</footer></article>';
  }).join('');
}

function photoSrc(file){
  file = String(file || '').trim();
  if (!file) return '';
  if (/^https:\/\//i.test(file)) return file;
  if (/^images\//.test(file)) return file;
  return 'images/' + file.replace(/^\/+/, '');
}
function renderPhotos(){
  Object.keys(state.photos).forEach(slot => {
    const p = state.photos[slot];
    const img = $('img[data-slot="' + slot + '"]');
    if (img) {
      const src = photoSrc(p.file);
      if (src && img.getAttribute('src') !== src) {
        img.hidden = false;
        const fail = img.nextElementSibling;
        if (fail) fail.hidden = true;
        img.setAttribute('src', src);
      }
    }
    const cap = $('[data-caption="' + slot + '"]');
    if (cap && p.caption) cap.textContent = p.caption;
  });
}

function renderAll(){
  const steps = [renderSettings, renderServices, renderMasters, renderReviews, renderPhotos];
  steps.forEach(fn => { try { fn(); } catch (e) { console.warn(LOG + ' ошибка отрисовки: ' + fn.name, e); } });
}


function parseCSV(text){
  text = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], cell = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; } else inQ = false;
      } else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = ''; rows.push(row); row = [];
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim() !== ''));
}

const SHEET_SCHEMA = {
  services: ['группа', 'название', 'цена'],
  reviews: ['имя', 'текст'],
  settings: ['ключ', 'значение'],
  photos: ['слот', 'файл']
};

function cacheKey(name){ return 'pokos:sheet:' + name; }
function cacheGet(name, url){
  try {
    const raw = localStorage.getItem(cacheKey(name));
    if (!raw) return null;
    const c = JSON.parse(raw);
    if (!c || c.url !== url) return null;
    if (Date.now() - c.t > CONFIG.cacheMinutes * 60000) return null;
    return c;
  } catch (e) { return null; }
}
function cacheSet(name, url, text, status){
  try { localStorage.setItem(cacheKey(name), JSON.stringify({ t: Date.now(), url, text, status })); } catch (e) {}
}

async function loadSheet(name, url){
  const tag = LOG + ' ' + name + ':';
  if (!url) { console.warn(tag + ' запасные DATA, причина: пустая ссылка'); return null; }
  const nocache = /[?&]nocache(=|&|$)/.test(location.search);
  let text = null, source = '', status = '';

  if (!nocache) {
    const c = cacheGet(name, url);
    if (c) { text = c.text; source = 'кэш'; status = c.status; }
  }
  if (text === null) {
    const full = nocache ? url + (url.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now() : url;
    let res;
    try { res = await fetch(full); }
    catch (e) { console.warn(tag + ' запасные DATA, причина: нет сети (' + e.message + ')'); return null; }
    status = res.status;
    if (!res.ok) { console.warn(tag + ' запасные DATA, причина: статус ' + res.status); return null; }
    text = await res.text();
    source = 'таблица';
  }

  const rows = parseCSV(text);
  if (rows.length < 2) { console.warn(tag + ' запасные DATA, причина: 0 строк после разбора'); return null; }
  const header = rows[0].map(h => String(h).trim().toLowerCase());
  const need = SHEET_SCHEMA[name] || [];
  const alias = { 'подтверждён': 'подтвержден' };
  const missing = need.find(col => header.indexOf(col) === -1 && header.indexOf(alias[col] || col) === -1);
  if (missing) { console.warn(tag + ' запасные DATA, причина: нет колонки «' + missing + '», найдены: ' + header.join(', ')); return null; }

  const objs = rows.slice(1).map(r => {
    const o = {};
    header.forEach((h, i) => { o[h] = String(r[i] == null ? '' : r[i]).trim(); });
    return o;
  });
  if (source === 'таблица') cacheSet(name, url, text, status);
  console.log(tag + ' источник — ' + source + ', статус ' + status + ', строк ' + objs.length);
  return objs;
}
const APPLY = {
  services(objs){
    const list = objs.filter(o => !isNo(o['показывать'])).map(o => ({
      group: o['группа'] || 'Услуги', name: o['название'], price: o['цена'], prefix: o['префикс'] || ''
    })).filter(s => s.name);
    if (!list.length) { console.warn(LOG + ' services: запасные DATA, причина: 0 строк после разбора'); return false; }
    state.services = list;
    return true;
  },
  reviews(objs){
    const list = objs.filter(o => !isNo(o['показывать'])).map(o => ({
      name: o['имя'], date: o['дата'], text: o['текст'],
      rating: parseInt(o['оценка'], 10) || 5,
      verified: isYes(pick(o, 'подтверждён', 'подтвержден'))
    })).filter(r => r.text);
    if (!list.length) { console.warn(LOG + ' reviews: запасные DATA, причина: 0 строк после разбора'); return false; }
    state.reviews = list;
    return true;
  },
  settings(objs){
    const linkKeys = ['max_url', 'whatsapp_url', 'telegram_url'];
    let changed = false;
    objs.forEach(o => {
      const key = String(o['ключ'] || '').trim().toLowerCase();
      if (!key || !(key in state.settings)) return;
      const val = String(o['значение'] || '').trim();
      if (val) { state.settings[key] = val; changed = true; }
      else if (linkKeys.indexOf(key) > -1) { state.settings[key] = ''; changed = true; } // пусто = скрыть
    });
    if (!changed) console.warn(LOG + ' settings: запасные DATA, причина: 0 строк после разбора');
    return changed;
  },
  photos(objs){
    let changed = false;
    objs.forEach(o => {
      const slot = String(o['слот'] || '').trim().toLowerCase();
      if (!(slot in state.photos)) return;
      if (o['файл']) { state.photos[slot].file = o['файл']; changed = true; }
      if (o['подпись']) { state.photos[slot].caption = o['подпись']; changed = true; }
    });
    if (!changed) console.warn(LOG + ' photos: запасные DATA, причина: 0 строк после разбора');
    return changed;
  }
};

async function loadAllSheets(){
  const names = Object.keys(APPLY);
  await Promise.all(names.map(async name => {
    try {
      const objs = await loadSheet(name, (CONFIG.sheets || {})[name]);
      if (objs && APPLY[name](objs)) renderAll();
    } catch (e) {
      console.warn(LOG + ' ' + name + ': запасные DATA, причина: ' + (e && e.message));
    }
  }));
}

async function sendLead(data){
  if (!CONFIG.leadEndpoint) {
    console.log(LOG + ' заявка (тест, никуда не отправлена):', data);
    await new Promise(resolve => setTimeout(resolve, 700));
    return { ok: true };
  }
  // text/plain, чтобы не было предварительного CORS-запроса (так работает Apps Script); тело — JSON
  const res = await fetch(CONFIG.leadEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Статус ' + res.status);
  return { ok: true };
}

function formatPhone(value){
  let d = String(value).replace(/\D/g, '');
  if (d[0] === '7' || d[0] === '8') d = d.slice(1);
  d = d.slice(0, 10);
  if (!d.length) return '';
  let out = '+7 (' + d.slice(0, 3);
  if (d.length > 3) out += ') ' + d.slice(3, 6);
  if (d.length > 6) out += '-' + d.slice(6, 8);
  if (d.length > 8) out += '-' + d.slice(8, 10);
  return out;
}
function todayISO(){
  const t = new Date();
  const p = n => String(n).padStart(2, '0');
  return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate());
}

function initForm(){
  const form = $('#lead-form');
  if (!form) return;
  const f = {
    name: $('#f-name'), phone: $('#f-phone'), service: $('#f-service'), master: $('#f-master'),
    date: $('#f-date'), time: $('#f-time'), consent: $('#f-consent'), hp: $('#f-site')
  };
  const btn = $('#submit-btn');
  const status = $('#form-status');

  if (f.time) {
    let opts = '<option value="">Не выбрано</option>';
    for (let h = 10; h <= 20; h++) {
      ['00', '30'].forEach(m => { const t = (h < 10 ? '0' : '') + h + ':' + m; opts += '<option>' + t + '</option>'; });
    }
    f.time.innerHTML = opts;
  }
  if (f.date) f.date.min = todayISO();

  if (f.phone) f.phone.addEventListener('input', () => { f.phone.value = formatPhone(f.phone.value); });

  function validate(){
    const errs = {};
    if (!f.name || f.name.value.trim().length < 2) errs.name = 'Введите имя';
    if (!f.phone || f.phone.value.replace(/\D/g, '').length < 11) errs.phone = 'Введите телефон полностью: +7 (XXX) XXX-XX-XX';
    if (f.date && f.date.value && f.date.value < todayISO()) errs.date = 'Выберите сегодняшнюю или будущую дату';
    if (!f.consent || !f.consent.checked) errs.consent = 'Нужно согласие на обработку данных';
    return errs;
  }
  function showErrors(errs){
    ['name', 'phone', 'date', 'consent'].forEach(k => {
      const box = $('#err-' + k);
      if (box) box.textContent = errs[k] || '';
      if (f[k]) { if (errs[k]) f[k].setAttribute('aria-invalid', 'true'); else f[k].removeAttribute('aria-invalid'); }
    });
    const first = ['name', 'phone', 'date', 'consent'].find(k => errs[k]);
    if (first && f[first]) f[first].focus();
  }
  function setBusy(busy){
    if (!btn) return;
    btn.disabled = busy;
    btn.textContent = busy ? 'Отправляем…' : 'Оставить заявку';
  }
  function showSuccess(){
    form.hidden = true;
    const intro = $('#form-intro'); if (intro) intro.hidden = true;
    const ok = $('#lead-success');
    if (ok) { ok.hidden = false; ok.focus(); }
  }
  function showSendError(){
    if (!status) return;
    const tel = telHref(state.settings.phone);
    status.innerHTML = 'Не получилось отправить заявку. Позвоните нам: <a href="' + esc(tel) + '">' + esc(state.settings.phone_display) + '</a>';
  }

  let busy = false;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    if (status) status.textContent = '';
    const errs = validate();
    showErrors(errs);
    if (Object.keys(errs).length) return;
    if (f.hp && f.hp.value) { showSuccess(); return; } // ловушка для ботов: молча «успех»
    const data = {
      name: f.name.value.trim(), phone: f.phone.value, service: f.service ? f.service.value : '',
      master: f.master ? f.master.value : '', date: f.date ? f.date.value : '', time: f.time ? f.time.value : '',
      consent: true, page: location.href, sentAt: new Date().toISOString()
    };
    busy = true; setBusy(true);
    try {
      await sendLead(data);
      showSuccess();
    } catch (err) {
      console.warn(LOG + ' отправка заявки не удалась', err);
      showSendError();
      busy = false; setBusy(false);
    }
  });
}

function initNav(){
  const btn = $('#burger'), nav = $('#nav'), header = $('.site-header');
  const setH = () => { if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); };
  setH();
  window.addEventListener('resize', setH);
  window.addEventListener('load', setH);
  if (!btn || !nav) return;

  const set = open => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    setH();
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
  document.addEventListener('click', e => {
    if (btn.getAttribute('aria-expanded') === 'true' && !nav.contains(e.target) && !btn.contains(e.target)) set(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 768) set(false); });
}

function initPolicy(){
  const dlg = $('#policy');
  if (!dlg) return;
  const open = () => { if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', ''); };
  const close = () => { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); };
  $$('[data-open-policy]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(); }));
  const closeBtn = $('#policy-close');
  if (closeBtn) closeBtn.addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
}

function initReveal(){
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) return; 
  document.documentElement.classList.add('js-ready');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  items.forEach(el => io.observe(el));
}


function checkBrokenImages(){
  $$('img').forEach(img => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) imgFail(img);
  });
}


document.addEventListener('DOMContentLoaded', () => {
  const run = (name, fn) => { try { fn(); } catch (e) { console.warn(LOG + ' ошибка в ' + name, e); } };
  run('год', () => { const y = $('#year'); if (y) y.textContent = new Date().getFullYear(); });
  run('отрисовка DATA', renderAll);
  run('навигация', initNav);
  run('диалог', initPolicy);
  run('форма', initForm);
  run('анимации', initReveal);
  run('фото', checkBrokenImages);
  run('таблица', () => { loadAllSheets().catch(e => console.warn(LOG + ' таблица:', e)); });
  console.log('Покос волос: сайт сделан руками. Контент лежит в DATA и CONFIG в начале js/main.js.');
});
