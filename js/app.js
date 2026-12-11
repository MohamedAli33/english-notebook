/* =========================================================
   English Notebook — app logic
   - Renders the 3 sections from js/data/*.js
   - [[english|عربي]] markup  -> dotted underline + Arabic tooltip
   - Text-to-speech (Web Speech API) for questions, answers, phrases
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const store = {
    get(k, d) { try { const v = localStorage.getItem('en-nb:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('en-nb:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

  /* ---------- Markup ----------
     [[word or phrase|المعنى بالعامية]]  -> underlined with tooltip
     **bold**   `code`                                           */
  function md(text) {
    let h = esc(text);
    h = h.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<span class="tr" data-ar="$2">$1</span>');
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/`(.+?)`/g, '<code>$1</code>');
    return h;
  }

  /* markup -> plain text (for search) */
  const plain = (s) => String(s ?? '')
    .replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, '$1')
    .replace(/\*\*|`/g, '')
    .replace(/\s+/g, ' ').trim();

  /* A "line" is either a string (with markup) or {en, ar} (whole sentence underlined) */
  function line(l) {
    if (l == null) return '';
    if (typeof l === 'string') return md(l);
    if (!l.ar) return md(l.en);
    return `<span class="tr" data-ar="${esc(l.ar)}">${md(l.en)}</span>`;
  }

  const hash = (s) => { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'k' + (h >>> 0).toString(36); };

  /* =========================================================
     Tooltip
     ========================================================= */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.dir = 'rtl';
  document.body.appendChild(tip);
  let tipTarget = null, tipShownAt = 0;

  function showTip(el, x, y) {
    tipTarget = el;
    tipShownAt = Date.now();
    tip.textContent = el.dataset.ar;
    tip.classList.add('show');
    // find the line box of the span under the pointer (spans can wrap)
    const rects = Array.from(el.getClientRects());
    let r = rects.find((rc) => y >= rc.top - 2 && y <= rc.bottom + 2) || rects[0] || el.getBoundingClientRect();
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = (x ?? r.left + r.width / 2) - tw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - tw - 12));
    let top = r.top - th - 10;
    if (top < 70) top = r.bottom + 10; // not enough space under the sticky header → show below
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
  function hideTip() { tipTarget = null; tip.classList.remove('show'); }

  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest && e.target.closest('.tr');
    if (t) { if (t !== tipTarget) showTip(t, e.clientX, e.clientY); }
    else if (tipTarget) hideTip();
  });
  // touch: tap to toggle
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('.tr');
    if (t && !e.target.closest('summary')) {
      // on touch screens a tap fires mouseover (shows) right before click — don't hide it again
      if (t === tipTarget && Date.now() - tipShownAt > 450) hideTip();
      else showTip(t, e.clientX, e.clientY);
    }
    else if (!t) hideTip();
  });
  window.addEventListener('scroll', hideTip, { passive: true });

  /* =========================================================
     Speech (Text-to-Speech)
     ========================================================= */
  const Speech = {
    ok: 'speechSynthesis' in window,
    voice: null,
    rate: parseFloat(store.get('rate', 0.9)),
    btn: null,
    els: [],

    init() {
      const vSel = $('#voice-select'), rSel = $('#rate-select');
      rSel.value = String(this.rate);
      rSel.addEventListener('change', () => { this.rate = parseFloat(rSel.value); store.set('rate', this.rate); });
      if (!this.ok) {
        vSel.innerHTML = '<option>No voice</option>';
        vSel.disabled = true;
        return;
      }
      const load = () => {
        const voices = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang) || v.lang === 'en');
        if (!voices.length) return;
        const saved = store.get('voice', null);
        const pick = voices.find((v) => v.name === saved)
          || voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|aria|jenny|guy/i.test(v.name))
          || voices.find((v) => /en[-_]US/i.test(v.lang))
          || voices[0];
        vSel.innerHTML = voices.map((v) =>
          `<option value="${esc(v.name)}"${v === pick ? ' selected' : ''}>${esc(v.name.replace(/^(Microsoft|Google)\s*/, ''))} (${esc(v.lang)})</option>`
        ).join('');
        this.voice = pick;
        this._voices = voices;
      };
      load();
      speechSynthesis.onvoiceschanged = load;
      vSel.addEventListener('change', () => {
        this.voice = (this._voices || []).find((v) => v.name === vSel.value) || null;
        store.set('voice', vSel.value);
      });
    },

    run: 0,
    timer: null,

    stop() {
      this.run++;                       // cancels any pending sentence / pause
      clearTimeout(this.timer);
      if (this.ok) speechSynthesis.cancel();
      this.els.forEach((el) => el.classList.remove('speaking', 'your-turn'));
      if (this.btn) this.btn.classList.remove('playing');
      this.btn = null; this.els = [];
    },

    /* speak elements one after another, highlighting each.
       shadow: after every sentence, pause so you can repeat it out loud */
    speak(els, btn, opts = {}) {
      if (!this.ok) { alert('المتصفح ده مش بيدعم القراية بالصوت. جرّب Chrome أو Edge.'); return; }
      const sameBtn = btn && btn === this.btn;
      this.stop();
      if (sameBtn) return; // second click = stop
      els = els.filter((el) => el.textContent.trim());
      if (!els.length) return;
      this.btn = btn; this.els = els;
      if (btn) btn.classList.add('playing');
      const run = this.run;

      const finish = () => {
        if (run !== this.run) return;
        if (btn) btn.classList.remove('playing');
        this.btn = null; this.els = [];
      };
      const next = (i) => {
        if (run !== this.run) return;
        if (i >= els.length) return finish();
        const el = els[i];
        const u = new SpeechSynthesisUtterance(el.textContent.replace(/\s+/g, ' ').trim());
        u.lang = (this.voice && this.voice.lang) || 'en-US';
        if (this.voice) u.voice = this.voice;
        u.rate = this.rate;
        let t0 = Date.now();
        u.onstart = () => { t0 = Date.now(); el.classList.add('speaking'); };
        let done = false;
        const end = () => {
          if (done || run !== this.run) return;
          done = true;
          el.classList.remove('speaking');
          if (opts.shadow) {
            // your turn: wait about as long as the sentence took, plus a little
            const wait = Math.max(1800, (Date.now() - t0) * 1.3 + 600);
            el.classList.add('your-turn');
            this.timer = setTimeout(() => { el.classList.remove('your-turn'); next(i + 1); }, wait);
          } else {
            next(i + 1);
          }
        };
        u.onend = end; u.onerror = end;
        speechSynthesis.speak(u);
      };
      next(0);
    },
  };

  // Any button with data-say="<selector>" speaks the matching elements inside its card
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault();
    const scope = b.closest('[data-card]') || document;
    Speech.speak($$(b.dataset.say, scope), b, { shadow: b.hasAttribute('data-shadow') });
  });

  /* =========================================================
     Section state (search + category filter)
     ========================================================= */
  const DATA = {
    english: window.ENGLISH_LESSONS || [],
    interview: window.INTERVIEW_QUESTIONS || [],
    phrases: window.KEY_PHRASES || [],
    tips: window.LEARNING_TIPS || [],
  };
  const LABEL = { english: 'Learn English · الدروس', interview: 'Interview · الإنترفيو', phrases: 'Phrases · الجمل', tips: 'Tips · النصايح' };
  const INTERVIEW_TOPICS = [
    { id: 'HR', icon: '🙋' },
    { id: 'SQL', icon: '🗄️' },
    { id: 'Power BI', icon: '📊' },
    { id: 'Python', icon: '🐍' },
    { id: 'Excel', icon: '📗' },
  ];
  const state = {
    english: { q: '', cat: 'All' },
    interview: { q: '', cat: store.get('iv-cat', 'SQL'), topic: 'All' },
    phrases: { q: '', cat: 'All' },
    tips: { q: '', cat: 'All' },
  };
  const mastered = store.get('mastered', {});
  let practice = store.get('practice', false);

  function filtered(section) {
    const { q, cat } = state[section];
    const needle = q.trim().toLowerCase();
    const topic = section === 'interview' ? state.interview.topic : 'All';
    return DATA[section].filter((item) =>
      (cat === 'All' || item.category === cat) &&
      (topic === 'All' || item.topic === topic) &&
      (!needle || JSON.stringify(item).toLowerCase().includes(needle))
    );
  }

  function renderChips(section) {
    if (section === 'interview') {
      // sub-sections: fixed topics + any extra category found in the data
      const topics = [...new Set([...INTERVIEW_TOPICS.map((t) => t.id), ...DATA.interview.map((i) => i.category).filter(Boolean)])];
      $('#chips-interview').innerHTML = topics.map((c) => {
        const t = INTERVIEW_TOPICS.find((x) => x.id === c) || { id: c, icon: '📁' };
        const n = DATA.interview.filter((i) => i.category === c).length;
        return `<button class="chip subtab${state.interview.cat === c ? ' active' : ''}" role="tab" data-cat="${esc(c)}" data-section="interview">
          <span class="st-icon">${t.icon}</span><span>${esc(c)}</span><em>${n}</em></button>`;
      }).join('');
      // topic chips inside the current sub-section (e.g. Data Modeling / Power Query / DAX)
      const topicsHere = [...new Set(DATA.interview.filter((i) => i.category === state.interview.cat).map((i) => i.topic).filter(Boolean))];
      $('#topics-interview').innerHTML = topicsHere.length > 1
        ? ['All', ...topicsHere].map((t) =>
            `<button class="chip${state.interview.topic === t ? ' active' : ''}" data-topic="${esc(t)}">${t === 'All' ? 'All · الكل' : esc(t)}</button>`).join('')
        : '';
      return;
    }
    const cats = ['All', ...new Set(DATA[section].map((i) => i.category).filter(Boolean))];
    $('#chips-' + section).innerHTML = cats.length > 2 || (cats.length === 2) ? cats.map((c) =>
      `<button class="chip${state[section].cat === c ? ' active' : ''}" data-cat="${esc(c)}" data-section="${section}">${c === 'All' ? 'All · الكل' : esc(c)}</button>`
    ).join('') : '';
  }

  const emptyMsg = (section) => DATA[section].length
    ? '<div class="empty ar">مفيش نتايج للبحث ده 🔍</div>'
    : '<div class="empty ar">لسه مفيش محتوى هنا — ابعت اللي اتعلمته وهيتضاف ✍️</div>';

  function starBtn(key) {
    const on = !!mastered[key];
    return `<button class="star${on ? ' on' : ''}" data-star="${key}" title="علّم إنك حفظتها">${on ? '✔ حفظتها' : '☆ حفظتها؟'}</button>`;
  }

  function updateProgress(section) {
    const el = $('#progress-' + section);
    if (!el) return;
    const pool = section === 'interview'
      ? DATA.interview.filter((i) => i.category === state.interview.cat)
      : DATA[section];
    const total = pool.length;
    const done = pool.filter((i) => mastered[keyOf(section, i)]).length;
    el.textContent = total ? `حفظت ${done} من ${total}` : '';
  }
  const keyOf = (section, item) => section + ':' + hash(item.q || item.en || item.title);

  /* ---------- 1) Lessons ---------- */
  function renderBlock(b) {
    if (typeof b === 'string') return `<p dir="auto">${md(b)}</p>`;
    switch (b.type) {
      case 'heading': return `<h4>${line(b)}</h4>`;
      case 'text': return `<p dir="auto">${md(b.text)}</p>`;
      case 'vocab':
        return `<div class="vocab">${(b.items || []).map((v) => `
          <div class="vocab-row" data-card>
            <button class="say" data-say=".v-word, .v-ex" title="اسمع الكلمة والمثال">🔊</button>
            <div class="v-head">
              <strong class="v-word">${line({ en: v.word, ar: v.meaning })}</strong>
              <span class="v-meaning ar">${esc(v.meaning)}</span>
              ${v.use ? `<span class="v-use ar">${md(v.use)}</span>` : ''}
            </div>
            <div class="v-examples">${(v.examples || []).map((ex) => `<div class="v-ex">${line(ex)}</div>`).join('')}</div>
          </div>`).join('')}</div>`;
      case 'example':
        return `<div class="example" data-card><button class="say" data-say=".say-text" title="اسمع">🔊</button>
                  <div><span class="say-text">${line(b)}</span></div></div>`;
      case 'note': {
        // Arabic note if the first letter in it is Arabic
        const first = (b.text.match(/[A-Za-z؀-ۿ]/) || [''])[0];
        const isAr = /[؀-ۿ]/.test(first);
        return `<div class="note${isAr ? ' ar' : ''}">${md(b.text)}</div>`;
      }
      case 'list': return `<ul>${(b.items || []).map((i) => `<li dir="auto">${line(i)}</li>`).join('')}</ul>`;
      case 'table':
        return `<div class="table-wrap"><table>
          ${b.head ? `<thead><tr>${b.head.map((h) => `<th>${line(h)}</th>`).join('')}</tr></thead>` : ''}
          <tbody>${(b.rows || []).map((r) => `<tr>${r.map((c) => `<td dir="auto">${line(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      default: return b.en ? `<p>${line(b)}</p>` : '';
    }
  }

  function renderEnglish() {
    const items = filtered('english');
    const openAll = !!state.english.q.trim();
    $('#list-english').innerHTML = items.length ? items.map((l, i) => `
      <details class="card lesson"${openAll || (i === 0 && items.length === 1) ? ' open' : ''}>
        <summary>
          <div>
            ${l.category ? `<span class="badge">${esc(l.category)}</span>` : ''}
            <h3>${esc(l.title)}</h3>
            ${l.titleAr ? `<p class="ar">${esc(l.titleAr)}</p>` : ''}
          </div>
          <span class="chev">▼</span>
        </summary>
        <div class="lesson-body">${(l.content || []).map(renderBlock).join('')}</div>
      </details>`).join('') : emptyMsg('english');
  }

  /* ---------- 2) Interview ---------- */
  function renderInterview() {
    const items = filtered('interview');
    $('#list-interview').innerHTML = items.length ? items.map((it) => {
      const key = keyOf('interview', it);
      const answer = Array.isArray(it.a) ? it.a : [it.a];
      return `
      <article class="card qa" data-card>
        <div class="meta">
          ${it.category ? `<span class="badge">${esc(it.category)}</span>` : ''}
          ${it.topic ? `<span class="badge topic">${esc(it.topic)}</span>` : ''}
          ${it.level ? `<span class="level">${esc(it.level)}</span>` : ''}
          ${starBtn(key)}
        </div>
        <h3 class="q"><span class="q-text">${line({ en: it.q, ar: it.qAr })}</span></h3>
        <div class="qa-actions">
          <button class="btn primary" data-say=".q-text">🔊 <span class="btn-en">Question</span> <span class="ar">اسمع السؤال</span></button>
          <button class="btn" data-say=".a-line">🔊 <span class="btn-en">Answer</span> <span class="ar">اسمع الإجابة</span></button>
          <button class="btn shadow-btn" data-say=".a-line" data-shadow title="بيقرا جملة ويسكت عشان تقولها وراه">🎧 <span class="btn-en">Shadowing</span> <span class="ar">قول وراه</span></button>
          <button class="btn toggle-answer" data-toggle>${practice ? '👁 Show answer' : '🙈 Hide answer'}</button>
        </div>
        <div class="answer"${practice ? ' hidden' : ''}>
          <div class="answer-label">Answer</div>
          ${answer.map((a) => `
            <div class="a-row" data-card>
              <button class="say say-sm" data-say=".a-line" title="اسمع الجملة دي بس">🔊</button>
              <p><span class="a-line">${line(a)}</span></p>
            </div>`).join('')}
          ${it.code ? `<pre class="code" dir="ltr"><code>${esc(it.code)}</code></pre>` : ''}
          ${it.tip ? `<div class="tip-box ar">💡 ${md(it.tip)}</div>` : ''}
        </div>
      </article>`;
    }).join('') : (state.interview.q.trim()
      ? emptyMsg('interview')
      : `<div class="empty ar">لسه مفيش أسئلة ${esc(state.interview.cat)} — ابعتها وهتتضاف هنا ✍️</div>`);
    updateProgress('interview');
  }

  /* ---------- 3) Phrases ---------- */
  function renderPhrases() {
    const items = filtered('phrases');
    $('#list-phrases').innerHTML = items.length ? items.map((p) => {
      const key = keyOf('phrases', p);
      return `
      <article class="card phrase" data-card>
        <div class="meta">
          ${p.category ? `<span class="badge">${esc(p.category)}</span>` : ''}
          ${starBtn(key)}
        </div>
        <div class="phrase-main">
          <button class="say" data-say=".p-text" title="اسمع">🔊</button>
          <span class="p-text">${line({ en: p.en, ar: p.ar })}</span>
        </div>
        ${p.example ? `<div class="ex" data-card style="display:flex;gap:10px;align-items:flex-start">
            <button class="say" data-say=".ex-text" title="اسمع المثال">🔊</button>
            <span class="ex-text">${line(p.example)}</span></div>` : ''}
        ${p.note ? `<div class="phrase-note ar">📝 ${md(p.note)}</div>` : ''}
      </article>`;
    }).join('') : emptyMsg('phrases');
    updateProgress('phrases');
  }

  /* ---------- 4) Tips ---------- */
  function renderTips() {
    const items = filtered('tips');
    $('#list-tips').innerHTML = items.length ? items.map((t) => `
      <article class="card tipcard" dir="rtl">
        <div class="meta">${t.category ? `<span class="badge" dir="ltr">${esc(t.category)}</span>` : ''}</div>
        <h3 class="ar"><span class="tip-icon">${esc(t.icon || '💡')}</span> ${esc(t.title)}</h3>
        ${t.text ? `<p class="ar">${md(t.text)}</p>` : ''}
        ${t.points ? `<ul class="ar">${t.points.map((p) => `<li>${md(p)}</li>`).join('')}</ul>` : ''}
        ${(t.examples || []).map((ex) => `
          <div class="example" dir="ltr" data-card>
            <button class="say" data-say=".say-text" title="اسمع">🔊</button>
            <div><span class="say-text">${line(ex)}</span></div>
          </div>`).join('')}
      </article>`).join('') : emptyMsg('tips');
  }

  const RENDER = { english: renderEnglish, interview: renderInterview, phrases: renderPhrases, tips: renderTips };

  /* ---------- Answer rules (top of the interview section) ---------- */
  function renderRules() {
    const R = window.ANSWER_RULES, box = $('#answer-rules');
    if (!R || !box) { if (box) box.hidden = true; return; }
    // [slot] in a pattern -> highlighted placeholder
    const pat = (p) => esc(p).replace(/\[([^\]]+)\]/g, '<span class="slot">$1</span>');
    box.open = store.get('rules-open', true);
    box.innerHTML = `
      <summary>
        <span class="rules-title ar">📏 قواعد الإجابة — إزاي تبدأ أي إجابة</span>
        <span class="chev">▼</span>
      </summary>
      <div class="rules-body">
        <p class="ar rules-intro">${md(R.intro)}</p>
        <div class="rules-grid">
          ${R.rules.map((r) => `
            <div class="rule">
              <h4 class="ar">${esc(r.title)}</h4>
              ${r.text ? `<p class="ar">${md(r.text)}</p>` : ''}
              ${r.pattern ? `<div class="pattern" dir="ltr">${pat(r.pattern)}</div>` : ''}
              ${(r.examples || []).map((ex) => `
                <div class="example" dir="ltr" data-card>
                  <button class="say" data-say=".say-text" title="اسمع">🔊</button>
                  <div><span class="say-text">${line(ex)}</span></div>
                </div>`).join('')}
            </div>`).join('')}
        </div>
        ${R.starters ? `
          <h4 class="ar starters-title">🚀 جمل تبدأ بيها</h4>
          <div class="starters" dir="ltr">
            ${R.starters.map((s) => `
              <span class="starter" data-card>
                <button class="say say-sm" data-say=".say-text" title="اسمع">🔊</button>
                <span class="say-text">${line(s)}</span>
              </span>`).join('')}
          </div>` : ''}
      </div>`;
    box.addEventListener('toggle', () => store.set('rules-open', box.open));
  }
  renderRules();

  /* =========================================================
     Global word search (header)
     Collects every English ↔ Arabic pair in all sections
     ========================================================= */
  function collectPairs() {
    const out = [], seen = new Set();
    const add = (en, ar, section, cat) => {
      en = plain(en); ar = String(ar ?? '').trim();
      if (!en || !ar) return;
      const k = section + '|' + (cat || '') + '|' + en.toLowerCase() + '|' + ar;
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ en, ar, section, cat });
    };
    const walk = (v, section, cat) => {
      if (typeof v === 'string') {
        for (const m of v.matchAll(/\[\[([^\]|]+)\|([^\]]+)\]\]/g)) add(m[1], m[2], section, cat);
      } else if (Array.isArray(v)) {
        v.forEach((x) => walk(x, section, cat));
      } else if (v && typeof v === 'object') {
        if (typeof v.word === 'string' && v.meaning) add(v.word, v.meaning, section, cat);
        if (typeof v.q === 'string' && v.qAr) add(v.q, v.qAr, section, cat);
        if (typeof v.en === 'string' && v.ar) add(v.en, v.ar, section, cat);
        Object.entries(v).forEach(([k, x]) => { if (k !== 'code') walk(x, section, cat); });
      }
    };
    Object.keys(DATA).forEach((s) => DATA[s].forEach((item) => walk(item, s, item.category)));
    return out;
  }
  const PAIRS = collectPairs();

  function highlight(text, q) {
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0 || !q) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }

  function searchPairs(q) {
    const n = q.trim().toLowerCase();
    if (!n) return [];
    const wordRe = new RegExp('\\b' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    return PAIRS.map((p) => {
      const en = p.en.toLowerCase().replace(/[?.!,]+$/, '');
      let score = -1;
      if (en === n) score = 0;
      else if (en.startsWith(n)) score = 1;
      else if (wordRe.test(p.en)) score = 2;
      else if (en.includes(n)) score = 3;
      else if (p.ar.includes(q.trim())) score = 2;
      return { p, score };
    }).filter((r) => r.score >= 0)
      .sort((a, b) => a.score - b.score || a.p.en.length - b.p.en.length)
      .slice(0, 40).map((r) => r.p);
  }

  const gsInput = $('#global-search'), gsBox = $('#gs-results');
  let gsList = [], gsActive = -1;

  function renderGS() {
    const q = gsInput.value.trim();
    if (!q) { gsBox.hidden = true; return; }
    gsList = searchPairs(q);
    gsActive = gsList.length ? 0 : -1;
    gsBox.innerHTML = gsList.length
      ? `<div class="gs-count ar">${gsList.length === 40 ? '+40' : gsList.length} نتيجة</div>` + gsList.map((p, i) => `
        <button class="gs-item${i === 0 ? ' active' : ''}" data-gs="${i}">
          <span class="gs-en">${highlight(p.en, q)}</span>
          <span class="gs-ar ar">${highlight(p.ar, q)}</span>
          <span class="gs-src">${p.section === 'interview' ? 'Interview · ' + esc(p.cat || '') : LABEL[p.section]}</span>
        </button>`).join('')
      : '<div class="gs-empty ar">مفيش الكلمة دي لسه في الكشكول 🤷</div>';
    gsBox.hidden = false;
  }

  function jumpTo(p) {
    gsBox.hidden = true;
    const s = p.section;
    state[s].q = '';
    state[s].cat = s === 'interview' ? (p.cat || state.interview.cat) : 'All';
    if (s === 'interview') { state.interview.topic = 'All'; store.set('iv-cat', state[s].cat); }
    const inp = $(`.search[data-for="${s}"]`); if (inp) inp.value = '';
    renderChips(s); RENDER[s]();
    history.replaceState(null, '', '#' + s);
    showTab(s);
    const el = $$(`#panel-${s} .tr`).find((e) => e.dataset.ar === p.ar && plain(e.textContent).toLowerCase() === p.en.toLowerCase());
    if (!el) return;
    const d = el.closest('details'); if (d) d.open = true;
    const ans = el.closest('.answer');
    if (ans && ans.hidden) {
      ans.hidden = false;
      const tg = $('[data-toggle]', ans.closest('[data-card]')); if (tg) tg.textContent = '🙈 Hide answer';
    }
    requestAnimationFrame(() => {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    });
  }

  gsInput.addEventListener('input', renderGS);
  gsInput.addEventListener('focus', renderGS);
  gsInput.addEventListener('keydown', (e) => {
    if (gsBox.hidden || !gsList.length) { if (e.key === 'Escape') gsBox.hidden = true; return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      gsActive = (gsActive + (e.key === 'ArrowDown' ? 1 : -1) + gsList.length) % gsList.length;
      $$('.gs-item', gsBox).forEach((b, i) => b.classList.toggle('active', i === gsActive));
      $$('.gs-item', gsBox)[gsActive].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault(); jumpTo(gsList[Math.max(0, gsActive)]);
    } else if (e.key === 'Escape') {
      gsBox.hidden = true;
    }
  });
  gsBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gs]');
    if (b) jumpTo(gsList[+b.dataset.gs]);
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.gsearch')) gsBox.hidden = true; });
  // press "/" anywhere to jump to search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); gsInput.focus(); }
  });

  /* =========================================================
     Events
     ========================================================= */
  // search
  $$('.search').forEach((inp) => inp.addEventListener('input', () => {
    state[inp.dataset.for].q = inp.value;
    RENDER[inp.dataset.for]();
  }));

  document.addEventListener('click', (e) => {
    // category chips
    // topic chips (interview)
    const tchip = e.target.closest('[data-topic]');
    if (tchip) {
      state.interview.topic = tchip.dataset.topic;
      Speech.stop();
      renderChips('interview'); renderInterview();
      return;
    }
    const chip = e.target.closest('.chip');
    if (chip) {
      const s = chip.dataset.section;
      state[s].cat = chip.dataset.cat;
      if (s === 'interview') { state.interview.topic = 'All'; store.set('iv-cat', state[s].cat); Speech.stop(); }
      renderChips(s); RENDER[s]();
      return;
    }
    // mastered star
    const star = e.target.closest('[data-star]');
    if (star) {
      const k = star.dataset.star;
      if (mastered[k]) delete mastered[k]; else mastered[k] = 1;
      store.set('mastered', mastered);
      const on = !!mastered[k];
      star.classList.toggle('on', on);
      star.textContent = on ? '✔ حفظتها' : '☆ حفظتها؟';
      updateProgress(k.split(':')[0]);
      return;
    }
    // show/hide single answer
    const tg = e.target.closest('[data-toggle]');
    if (tg) {
      const ans = $('.answer', tg.closest('[data-card]'));
      ans.hidden = !ans.hidden;
      tg.textContent = ans.hidden ? '👁 Show answer' : '🙈 Hide answer';
    }
  });

  // practice mode
  const pm = $('#practice-mode');
  pm.checked = practice;
  pm.addEventListener('change', () => { practice = pm.checked; store.set('practice', practice); Speech.stop(); renderInterview(); });

  // tabs (#english / #interview / #phrases)
  function showTab(id) {
    if (!DATA[id]) id = 'english';
    $$('.panel').forEach((p) => { p.hidden = p.id !== 'panel-' + id; });
    $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === id));
    Speech.stop(); hideTip();
    store.set('tab', id);
  }
  $$('.tab').forEach((t) => t.addEventListener('click', () => { history.replaceState(null, '', '#' + t.dataset.tab); showTab(t.dataset.tab); window.scrollTo(0, 0); }));
  window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

  // theme
  const themeBtn = $('#theme-toggle');
  const savedTheme = store.get('theme', null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme
      || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
  });

  // voice settings toggle (phones)
  const setBtn = $('#settings-toggle');
  setBtn.addEventListener('click', () => {
    const open = document.querySelector('.site-header').classList.toggle('settings-open');
    setBtn.setAttribute('aria-expanded', String(open));
  });

  // keyboard: Esc stops audio
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { Speech.stop(); hideTip(); } });

  /* ---------- Boot ---------- */
  Object.keys(DATA).forEach((s) => {
    $('#count-' + s).textContent = DATA[s].length;
    renderChips(s); RENDER[s]();
  });
  Speech.init();
  showTab(location.hash.slice(1) || store.get('tab', 'english'));
})();
