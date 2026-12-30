/* ===================== MB CV builder — app ===================== */
(function () {
  'use strict';

  var LS_KEY = 'mbcv_v1';

  var PALETTES = [
    { id: 'navy',    name: 'كحلي',    ac: '#12324f', acd: '#0b2033', acs: '#eef3f8' },
    { id: 'gold',    name: 'ذهبي',    ac: '#8a6a1f', acd: '#6b5116', acs: '#f8f2e2' },
    { id: 'charcoal',name: 'فحمي',    ac: '#2b3440', acd: '#1b222b', acs: '#eff1f4' },
    { id: 'olive',   name: 'أخضر زيتي',ac: '#4b5d3a', acd: '#39472c', acs: '#f0f3ec' },
    { id: 'wine',    name: 'عنابي',   ac: '#6d2233', acd: '#521826', acs: '#f7ebee' },
    { id: 'teal',    name: 'بترولي',  ac: '#0f4c5c', acd: '#0a3742', acs: '#e9f2f4' }
  ];

  var TEMPLATES = [
    { id: 'exec',     name: 'تنفيذي' },
    { id: 'bold',     name: 'ترويسة عريضة' },
    { id: 'timeline', name: 'مسار زمني' },
    { id: 'elegant',  name: 'بسيط راقٍ' },
    { id: 'blocks',   name: 'أقسام ملوّنة' },
    { id: 'academic', name: 'أكاديمي' }
  ];

  var LABELS = {
    ar: {
      summary: 'الملخص المهني', experience: 'الخبرات العملية', education: 'التعليم',
      skills: 'المهارات', languages: 'اللغات', courses: 'الدورات والشهادات', projects: 'المشاريع',
      present: 'حتى الآن', name: 'اسمك هنا', role: 'المسمى الوظيفي',
      sign: 'أُعدّت هذه السيرة بالتعاون مع <b>مركز إم بي للخدمات الإلكترونية</b>',
      levels: { 5: 'ممتاز', 4: 'جيد جدًا', 3: 'جيد', 2: 'متوسط', 1: 'مبتدئ' }
    },
    en: {
      summary: 'Professional Summary', experience: 'Work Experience', education: 'Education',
      skills: 'Skills', languages: 'Languages', courses: 'Courses & Certificates', projects: 'Projects',
      present: 'Present', name: 'Your Name', role: 'Job Title',
      sign: 'Prepared with <b>MB Electronic Services Center</b>',
      levels: { 5: 'Excellent', 4: 'Very Good', 3: 'Good', 2: 'Fair', 1: 'Basic' }
    }
  };

  var LEVELS = [
    { v: 5, ar: 'ممتاز', en: 'Excellent' },
    { v: 4, ar: 'جيد جدًا', en: 'Very Good' },
    { v: 3, ar: 'جيد', en: 'Good' },
    { v: 2, ar: 'متوسط', en: 'Fair' },
    { v: 1, ar: 'مبتدئ', en: 'Basic' }
  ];

  var SUGGESTIONS = [
    'محاسب خبرة ٦ سنوات في شركات المقاولات والتجارة، متخصص في الحسابات الختامية والإقرارات الضريبية، وبدير فريق محاسبين، وبشتغل باحتراف على Excel وبرامج المحاسبة.',
    'خريج تجارة حديث، عندي خبرة عملية في خدمة العملاء والمبيعات، بجيد التعامل مع الناس وبحب الشغل المنظم، وبطمح أشتغل في مجال البنوك أو الشركات.',
    'مدرّس لغة إنجليزية بخبرة ٨ سنوات في المدارس الدولية، بستخدم أساليب تعليم حديثة، وعندي قدرة عالية على إدارة الفصل والتواصل مع أولياء الأمور.'
  ];

  /* ---------- sample shown in the preview before the user types ---------- */
  var SAMPLE = {
    name: 'محمد أحمد', title: 'محاسب عام', phone: '01012345678', email: 'name@email.com',
    city: 'الجيزة، مصر', link: 'linkedin.com/in/username', photo: '',
    summary: 'محاسب خبرة ٦ سنوات في شركات المقاولات والتجارة، متخصص في الحسابات الختامية والإقرارات الضريبية الشهرية. بستخدم Excel بشكل احترافي وبدير فريق محاسبين.',
    experience: [
      { role: 'محاسب أول', company: 'شركة النور للمقاولات', city: 'الجيزة', from: '03/2021', to: '', current: true,
        desc: 'إعداد الحسابات الختامية والميزانيات السنوية\nمتابعة الإقرارات الضريبية الشهرية\nتدريب ومراجعة أعمال ٣ محاسبين' },
      { role: 'محاسب', company: 'مؤسسة الأمانة التجارية', city: 'القاهرة', from: '06/2019', to: '02/2021', current: false,
        desc: 'تسجيل قيود اليومية ومراجعة الحسابات\nإعداد كشوف المرتبات الشهرية لعدد ٤٠ موظف' }
    ],
    education: [{ degree: 'بكالوريوس تجارة — شعبة محاسبة', school: 'جامعة القاهرة', from: '2014', to: '2018', grade: 'جيد جدًا' }],
    skills: ['Excel متقدم', 'الحسابات الختامية', 'الإقرارات الضريبية', 'برامج المحاسبة', 'إدارة فريق'],
    languages: [{ name: 'العربية', level: 5 }, { name: 'الإنجليزية', level: 3 }],
    courses: [{ name: 'المحاسبة المالية المتقدمة', provider: 'Coursera', year: '2024' }],
    projects: []
  };

  function isDemo() {
    var d = S.data;
    return !has(d.name) && !has(d.phone) && !has(d.summary) &&
      !(d.experience || []).length && !(d.education || []).length &&
      !(d.skills || []).length && !(d.languages || []).length;
  }

  /* ---------- state ---------- */
  function blank() {
    return {
      template: 'exec', palette: 'navy', lang: 'ar', step: 0,
      data: {
        name: '', title: '', phone: '', email: '', city: '', link: '', photo: '',
        summary: '',
        experience: [], education: [], skills: [], languages: [], courses: [], projects: []
      }
    };
  }

  var S = blank();

  function uid() { return Math.random().toString(36).slice(2, 9); }

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return;
      var saved = JSON.parse(raw);
      if (!saved || !saved.data) return;
      S.template = saved.template || 'exec';
      S.palette = saved.palette || 'navy';
      S.lang = saved.lang || 'ar';
      Object.keys(S.data).forEach(function (k) {
        if (saved.data[k] !== undefined) S.data[k] = saved.data[k];
      });
    } catch (e) { /* ignore corrupt storage */ }
  }

  var saveT;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      try {
        localStorage.setItem(LS_KEY, JSON.stringify({ template: S.template, palette: S.palette, lang: S.lang, data: S.data }));
        var el = document.getElementById('saveState');
        if (el) el.textContent = 'اتحفظ تلقائي ✓ ' + new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
      } catch (e) {
        var el2 = document.getElementById('saveState');
        if (el2) el2.textContent = 'مش قادر يحفظ على الجهاز (المساحة مليانة؟)';
      }
    }, 450);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nl2br(s) { return esc(s).replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>'); }
  function has(v) { return v != null && String(v).trim() !== ''; }

  /* ---------- icons ---------- */
  var ICON = {
    phone: '<svg viewBox="0 0 24 24"><path d="M4 5c0 8 7 15 15 15l2-3-4-2-2 2c-3-1-6-4-7-7l2-2-2-4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>'
  };

  /* ---------- form ---------- */
  function bindInputs() {
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      var k = el.getAttribute('data-bind');
      el.value = S.data[k] || '';
      el.addEventListener('input', function () {
        S.data[k] = el.value;
        if (k === 'summary') updateCount();
        render();
        save();
      });
    });
  }

  function updateCount() {
    var c = document.querySelector('[data-count-for="summary"]');
    if (c) c.textContent = (S.data.summary || '').length + ' حرف';
  }

  var REPEATERS = {
    experience: {
      el: 'expList', label: 'خبرة',
      title: function (it) { return it.role || it.company || 'خبرة جديدة'; },
      fields: [
        { k: 'role', t: 'المسمى الوظيفي', ph: 'مثال: محاسب عام' },
        { k: 'company', t: 'الشركة / جهة العمل', ph: 'مثال: شركة النور للمقاولات' },
        { k: 'city', t: 'المدينة', ph: 'مثال: الجيزة' },
        { k: 'from', t: 'من', ph: 'مثال: 03/2020' },
        { k: 'to', t: 'إلى', ph: 'مثال: 05/2023', hideIfCurrent: true },
        { k: 'desc', t: 'أهم المهام والإنجازات (كل مهمة في سطر)', ph: 'مثال: إعداد الحسابات الختامية\nمتابعة الإقرارات الضريبية الشهرية', type: 'textarea', full: true }
      ],
      current: true
    },
    education: {
      el: 'eduList', label: 'مؤهل',
      title: function (it) { return it.degree || it.school || 'مؤهل جديد'; },
      fields: [
        { k: 'degree', t: 'المؤهل', ph: 'مثال: بكالوريوس تجارة — محاسبة' },
        { k: 'school', t: 'الجامعة / المدرسة', ph: 'مثال: جامعة القاهرة' },
        { k: 'from', t: 'من', ph: 'مثال: 2014' },
        { k: 'to', t: 'إلى', ph: 'مثال: 2018' },
        { k: 'grade', t: 'التقدير (اختياري)', ph: 'مثال: جيد جدًا' }
      ]
    },
    languages: {
      el: 'langList', label: 'لغة',
      title: function (it) { return it.name || 'لغة جديدة'; },
      fields: [
        { k: 'name', t: 'اللغة', ph: 'مثال: الإنجليزية' },
        { k: 'level', t: 'المستوى', type: 'select', opts: LEVELS.map(function (l) { return { v: l.v, t: l.ar }; }) }
      ],
      defaults: { level: 4 }
    },
    courses: {
      el: 'courseList', label: 'دورة',
      title: function (it) { return it.name || 'دورة جديدة'; },
      fields: [
        { k: 'name', t: 'اسم الدورة', ph: 'مثال: محاسبة مالية متقدمة' },
        { k: 'provider', t: 'الجهة', ph: 'مثال: Coursera' },
        { k: 'year', t: 'السنة', ph: 'مثال: 2024' }
      ]
    },
    projects: {
      el: 'projList', label: 'مشروع',
      title: function (it) { return it.name || 'مشروع جديد'; },
      fields: [
        { k: 'name', t: 'اسم المشروع', ph: 'مثال: نظام حسابات لمحل' },
        { k: 'desc', t: 'تفاصيل قصيرة', ph: 'مثال: برنامج بسيط لمتابعة المبيعات والمخزون', type: 'textarea', full: true }
      ]
    }
  };

  function renderRepeaters() {
    Object.keys(REPEATERS).forEach(function (key) {
      var cfg = REPEATERS[key];
      var host = document.getElementById(cfg.el);
      if (!host) return;
      var list = S.data[key] || [];
      if (!list.length) {
        host.innerHTML = '<p class="hint" style="margin:0 0 4px">لسه مفيش حاجة مضافة.</p>';
        return;
      }
      host.innerHTML = list.map(function (it, i) {
        var fields = cfg.fields.map(function (f) {
          var val = it[f.k] != null ? it[f.k] : '';
          var hidden = f.hideIfCurrent && it.current ? ' style="opacity:.45;pointer-events:none"' : '';
          var inner;
          if (f.type === 'textarea') {
            inner = '<textarea data-rep="' + key + '" data-idx="' + i + '" data-k="' + f.k + '" placeholder="' + esc(f.ph || '') + '">' + esc(val) + '</textarea>';
          } else if (f.type === 'select') {
            inner = '<select data-rep="' + key + '" data-idx="' + i + '" data-k="' + f.k + '">' +
              f.opts.map(function (o) {
                return '<option value="' + o.v + '"' + (String(val) === String(o.v) ? ' selected' : '') + '>' + esc(o.t) + '</option>';
              }).join('') + '</select>';
          } else {
            inner = '<input type="text" data-rep="' + key + '" data-idx="' + i + '" data-k="' + f.k + '" value="' + esc(val) + '" placeholder="' + esc(f.ph || '') + '">';
          }
          return '<label class="' + (f.full ? 'full' : '') + '"' + hidden + '><span>' + esc(f.t) + '</span>' + inner + '</label>';
        }).join('');

        var cur = cfg.current ? '<label class="chk"><input type="checkbox" data-rep="' + key + '" data-idx="' + i + '" data-k="current"' + (it.current ? ' checked' : '') + '> لسه شغال فيها</label>' : '';

        return '<div class="rcard">' +
          '<div class="rc-head"><b>' + esc(cfg.label) + ' ' + (i + 1) + ' — ' + esc(cfg.title(it)) + '</b>' +
          '<button class="rc-del" type="button" data-del="' + key + '" data-idx="' + i + '">حذف</button></div>' +
          '<div class="rc-grid">' + fields + cur + '</div></div>';
      }).join('');
    });
  }

  function onRepeaterInput(e) {
    var t = e.target;
    var key = t.getAttribute && t.getAttribute('data-rep');
    if (!key) return;
    var idx = +t.getAttribute('data-idx');
    var k = t.getAttribute('data-k');
    var item = S.data[key][idx];
    if (!item) return;
    if (t.type === 'checkbox') item[k] = t.checked;
    else if (k === 'level') item[k] = +t.value;
    else item[k] = t.value;
    // refresh card title only on blur to avoid losing focus
    render(); save();
    if (e.type === 'change' && k === 'current') renderRepeaters();
  }

  document.addEventListener('input', onRepeaterInput);
  document.addEventListener('change', onRepeaterInput);

  document.addEventListener('click', function (e) {
    var del = e.target.closest && e.target.closest('[data-del]');
    if (del) {
      var key = del.getAttribute('data-del');
      var idx = +del.getAttribute('data-idx');
      S.data[key].splice(idx, 1);
      renderRepeaters(); render(); save();
      return;
    }
    var add = e.target.closest && e.target.closest('[data-add]');
    if (add) {
      var k = add.getAttribute('data-add');
      var cfg = REPEATERS[k];
      var item = {};
      cfg.fields.forEach(function (f) { item[f.k] = ''; });
      if (cfg.defaults) Object.assign(item, cfg.defaults);
      if (cfg.current) item.current = false;
      S.data[k].push(item);
      renderRepeaters(); render(); save();
      var host = document.getElementById(cfg.el);
      var last = host.lastElementChild;
      if (last) {
        last.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var inp = last.querySelector('input,textarea');
        if (inp) setTimeout(function () { inp.focus(); }, 250);
      }
      return;
    }
  });

  /* ---------- skills chips ---------- */
  function renderSkills() {
    var host = document.getElementById('skillsChips');
    host.innerHTML = (S.data.skills || []).map(function (s, i) {
      return '<span class="chip">' + esc(s) + '<button type="button" data-skill-del="' + i + '">✕</button></span>';
    }).join('');
  }

  function initSkills() {
    var input = document.getElementById('skillInput');
    function add() {
      var v = input.value.replace(/[,،]/g, ' ').trim();
      if (!v) return;
      if (S.data.skills.indexOf(v) === -1) S.data.skills.push(v);
      input.value = '';
      renderSkills(); render(); save();
    }
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ',' || e.key === '،') { e.preventDefault(); add(); }
      if (e.key === 'Backspace' && !input.value && S.data.skills.length) {
        S.data.skills.pop(); renderSkills(); render(); save();
      }
    });
    input.addEventListener('blur', add);
    document.getElementById('skillsChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-skill-del]');
      if (!b) return;
      S.data.skills.splice(+b.getAttribute('data-skill-del'), 1);
      renderSkills(); render(); save();
    });
  }

  /* ---------- photo ---------- */
  function initPhoto() {
    var input = document.getElementById('photoInput');
    input.addEventListener('change', function () {
      var f = input.files && input.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 480;
          var sc = Math.min(1, max / Math.max(img.width, img.height));
          var c = document.createElement('canvas');
          c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          S.data.photo = c.toDataURL('image/jpeg', 0.86);
          renderPhoto(); render(); save();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
      input.value = '';
    });
    document.getElementById('photoRemove').addEventListener('click', function () {
      S.data.photo = ''; renderPhoto(); render(); save();
    });
  }

  function renderPhoto() {
    var fr = document.getElementById('photoFrame');
    fr.innerHTML = S.data.photo
      ? '<img src="' + S.data.photo + '" alt="">'
      : '<span>صورتك<br><small>اختياري</small></span>';
  }

  /* ---------- CV rendering ---------- */
  function palette() {
    return PALETTES.filter(function (p) { return p.id === S.palette; })[0] || PALETTES[0];
  }

  function contactList(d) {
    var out = [];
    if (has(d.phone)) out.push('<li>' + ICON.phone + '<span dir="ltr">' + esc(d.phone) + '</span></li>');
    if (has(d.email)) out.push('<li>' + ICON.mail + '<span dir="ltr">' + esc(d.email) + '</span></li>');
    if (has(d.city)) out.push('<li>' + ICON.pin + '<span>' + esc(d.city) + '</span></li>');
    if (has(d.link)) out.push('<li>' + ICON.link + '<span dir="ltr">' + esc(d.link.replace(/^https?:\/\//, '')) + '</span></li>');
    return out.length ? '<ul class="cv-contact">' + out.join('') + '</ul>' : '';
  }

  function secSummary(d, L) {
    if (!has(d.summary)) return '';
    return '<section class="cv-sec" data-k="summary"><h2>' + L.summary + '</h2><p class="lead">' + nl2br(d.summary) + '</p></section>';
  }

  function secExperience(d, L) {
    var list = (d.experience || []).filter(function (x) { return has(x.role) || has(x.company); });
    if (!list.length) return '';
    var items = list.map(function (x) {
      var date = [x.from, x.current ? L.present : x.to].filter(has).join(' — ');
      var bullets = has(x.desc)
        ? '<ul>' + x.desc.split(/\n+/).filter(has).map(function (b) {
            return '<li>' + esc(b.replace(/^[-•*]\s*/, '')) + '</li>';
          }).join('') + '</ul>'
        : '';
      var sub = [x.company, x.city].filter(has).map(esc).join('<span class="dot">•</span>');
      return '<div class="cv-item">' +
        '<div class="cv-item-top"><span class="cv-item-t">' + esc(x.role || x.company) + '</span>' +
        (date ? '<span class="cv-item-date">' + esc(date) + '</span>' : '') + '</div>' +
        (sub ? '<div class="cv-item-sub">' + sub + '</div>' : '') + bullets + '</div>';
    }).join('');
    return '<section class="cv-sec" data-k="experience"><h2>' + L.experience + '</h2>' + items + '</section>';
  }

  function secEducation(d, L) {
    var list = (d.education || []).filter(function (x) { return has(x.degree) || has(x.school); });
    if (!list.length) return '';
    var items = list.map(function (x) {
      var date = [x.from, x.to].filter(has).join(' — ');
      var sub = [x.school, x.grade].filter(has).map(esc).join('<span class="dot">•</span>');
      return '<div class="cv-item">' +
        '<div class="cv-item-top"><span class="cv-item-t">' + esc(x.degree || x.school) + '</span>' +
        (date ? '<span class="cv-item-date">' + esc(date) + '</span>' : '') + '</div>' +
        (sub ? '<div class="cv-item-sub">' + sub + '</div>' : '') + '</div>';
    }).join('');
    return '<section class="cv-sec" data-k="education"><h2>' + L.education + '</h2>' + items + '</section>';
  }

  function secSkills(d, L) {
    if (!d.skills || !d.skills.length) return '';
    return '<section class="cv-sec" data-k="skills"><h2>' + L.skills + '</h2><div class="cv-skills">' +
      d.skills.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></section>';
  }

  function secLanguages(d, L) {
    var list = (d.languages || []).filter(function (x) { return has(x.name); });
    if (!list.length) return '';
    return '<section class="cv-sec" data-k="languages"><h2>' + L.languages + '</h2>' + list.map(function (x) {
      var lv = +x.level || 4;
      var bars = '<span class="bars">';
      for (var i = 1; i <= 5; i++) bars += '<i class="' + (i <= lv ? 'on' : '') + '"></i>';
      bars += '</span>';
      return '<div class="cv-lang"><b>' + esc(x.name) + '</b>' + bars + '</div>';
    }).join('') + '</section>';
  }

  function secCourses(d, L) {
    var list = (d.courses || []).filter(function (x) { return has(x.name); });
    if (!list.length) return '';
    return '<section class="cv-sec" data-k="courses"><h2>' + L.courses + '</h2>' + list.map(function (x) {
      return '<div class="cv-course"><b>' + esc(x.name) + (has(x.provider) ? ' — ' + esc(x.provider) : '') + '</b>' +
        (has(x.year) ? '<span>' + esc(x.year) + '</span>' : '') + '</div>';
    }).join('') + '</section>';
  }

  function secProjects(d, L) {
    var list = (d.projects || []).filter(function (x) { return has(x.name) || has(x.desc); });
    if (!list.length) return '';
    return '<section class="cv-sec" data-k="projects"><h2>' + L.projects + '</h2>' + list.map(function (x) {
      return '<div class="cv-proj"><b>' + esc(x.name) + '</b>' +
        (has(x.desc) ? '<p>' + nl2br(x.desc) + '</p>' : '') + '</div>';
    }).join('') + '</section>';
  }

  function headHTML(d, L, opts) {
    opts = opts || {};
    var photo = has(d.photo) ? '<div class="cv-photo"><img src="' + d.photo + '" alt=""></div>' : '';
    var name = '<h1 class="cv-name">' + esc(has(d.name) ? d.name : L.name) + '</h1>';
    var role = '<p class="cv-role">' + esc(has(d.title) ? d.title : L.role) + '</p>';
    var contact = opts.noContact ? '' : contactList(d);
    var inner = '<div class="cv-head-main">' + name + role + contact + '</div>';
    if (opts.photoFirst) return '<header class="cv-head">' + photo + inner + '</header>';
    return '<header class="cv-head">' + inner + photo + '</header>';
  }

  function signHTML(L) {
    return '<div class="cv-sign"><span>' + L.sign + '</span><span class="cv-sign-name">MR Basem Wageih</span></div>';
  }

  function cvHTMLFor(tpl, data, lang, pal) {
    var d = data || (isDemo() ? SAMPLE : S.data);
    var L = LABELS[lang || S.lang] || LABELS.ar;
    var p = pal || palette();
    var dir = (lang || S.lang) === 'en' ? 'ltr' : 'rtl';

    var sum = secSummary(d, L), exp = secExperience(d, L), edu = secEducation(d, L);
    var sk = secSkills(d, L), lg = secLanguages(d, L), co = secCourses(d, L), pr = secProjects(d, L);

    var body = '';
    if (tpl === 'exec') {
      body = '<div class="cv-body">' +
        '<div class="cv-main">' + headHTML(d, L, { noContact: true }) + sum + exp + edu + pr + '</div>' +
        '<aside class="cv-side">' +
          (has(d.photo) ? '<div class="cv-photo"><img src="' + d.photo + '" alt=""></div>' : '') +
          '<div class="cv-sec" data-k="contact"><h2>' + (L === LABELS.en ? 'Contact' : 'بيانات الاتصال') + '</h2>' + contactList(d) + '</div>' +
          sk + lg + co +
        '</aside>' +
        '</div>';
    } else if (tpl === 'bold' || tpl === 'blocks') {
      body = headHTML(d, L, {}) +
        '<div class="cv-body">' +
          '<div class="cv-main">' + sum + exp + edu + pr + '</div>' +
          '<aside class="cv-side">' + sk + lg + co + '</aside>' +
        '</div>';
    } else if (tpl === 'timeline') {
      body = '<header class="cv-head"><div class="cv-head-main">' +
          '<h1 class="cv-name">' + esc(has(d.name) ? d.name : L.name) + '</h1>' +
          '<p class="cv-role">' + esc(has(d.title) ? d.title : L.role) + '</p></div>' +
          contactList(d) + '</header>' +
        '<div class="cv-body">' + sum + exp + edu + sk + lg + co + pr + '</div>';
    } else if (tpl === 'elegant') {
      body = headHTML(d, L, { photoFirst: false }) +
        '<div class="cv-body">' + sum + exp + edu + sk + lg + co + pr + '</div>';
    } else if (tpl === 'academic') {
      body = headHTML(d, L, {}) +
        '<div class="cv-body">' + sum + edu + exp + sk + lg + co + pr + '</div>';
    } else {
      body = headHTML(d, L, {}) + '<div class="cv-body">' + sum + exp + edu + sk + lg + co + pr + '</div>';
    }

    return '<div class="cv cv--' + tpl + '" style="--ac:' + p.ac + ';--acd:' + p.acd + ';--acs:' + p.acs + '" dir="' + dir + '">' +
      body + signHTML(L) + '</div>';
  }

  function cvHTML() {
    return cvHTMLFor(S.template, isDemo() ? SAMPLE : S.data, S.lang, palette());
  }

  function render() {
    var html = cvHTML();
    var a = document.getElementById('cvPage');
    var b = document.getElementById('cvPageSheet');
    var c = document.getElementById('printRoot');
    if (a) a.innerHTML = html;
    if (b) b.innerHTML = html;
    var badge = document.getElementById('demoBadge');
    if (badge) badge.classList.toggle('is-on', isDemo());
    if (c) c.innerHTML = '<div class="cv-page" dir="' + (S.lang === 'en' ? 'ltr' : 'rtl') + '">' + html + '</div>';
    fit();
  }

  /* ---------- scaling ---------- */
  function fit() {
    var stage = document.getElementById('stage');
    var scaleEl = document.getElementById('scale');
    var page = document.getElementById('cvPage');
    if (!stage || !scaleEl || !page) return;
    var availW = stage.clientWidth - 40;
    var availH = stage.clientHeight - 40;
    var pageH = Math.max(page.offsetHeight, 1123);
    var s = Math.min(1, availW / 794, availH / pageH);
    scaleEl.style.transform = 'scale(' + s + ')';
    scaleEl.style.height = (pageH * s) + 'px';
    scaleEl.style.width = '794px';
  }

  function fitSheet() {
    var body = document.querySelector('.sheet-body');
    var el = document.getElementById('sheetScale');
    if (!body || !el) return;
    var s = Math.min(1, (body.clientWidth - 20) / 794);
    el.style.transform = 'scale(' + s + ')';
    el.style.height = (1123 * s) + 'px';
    el.style.width = '794px';
  }

  window.addEventListener('resize', function () { fit(); fitSheet(); });

  /* ---------- templates / palettes ---------- */
  function renderTemplates() {
    var grid = document.getElementById('tplGrid');
    var pal = palette();
    grid.innerHTML = TEMPLATES.map(function (t) {
      return '<button type="button" class="tpl ' + (S.template === t.id ? 'is-on' : '') + '" data-tpl="' + t.id + '">' +
        '<span class="tpl-thumb"><span class="tpl-scale"><div class="cv-page">' +
          cvHTMLFor(t.id, isDemo() ? SAMPLE : S.data, S.lang, pal) +
        '</div></span></span>' +
        '<span class="tpl-name">' + t.name + '</span></button>';
    }).join('');
    var seg = document.getElementById('tplSeg');
    seg.innerHTML = TEMPLATES.map(function (t) {
      return '<button type="button" data-tpl="' + t.id + '" class="' + (S.template === t.id ? 'is-on' : '') + '">' + t.name + '</button>';
    }).join('');
  }

  function renderSwatches() {
    document.getElementById('swatches').innerHTML = PALETTES.map(function (p) {
      return '<button type="button" class="sw ' + (S.palette === p.id ? 'is-on' : '') + '" data-pal="' + p.id +
        '" title="' + p.name + '" style="background:linear-gradient(135deg,' + p.ac + ',' + p.acd + ')"></button>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-tpl]');
    if (t) {
      S.template = t.getAttribute('data-tpl');
      renderTemplates(); render(); save();
      return;
    }
    var p = e.target.closest && e.target.closest('[data-pal]');
    if (p) {
      S.palette = p.getAttribute('data-pal');
      renderSwatches(); render(); save();
      return;
    }
    var lang = e.target.closest && e.target.closest('[data-lang]');
    if (lang) {
      S.lang = lang.getAttribute('data-lang');
      document.querySelectorAll('#langSeg button').forEach(function (b) {
        b.classList.toggle('is-on', b.getAttribute('data-lang') === S.lang);
      });
      render(); save();
    }
  });

  /* ---------- steps ---------- */
  var TOTAL = 6;
  function gotoStep(i) {
    i = Math.max(0, Math.min(TOTAL - 1, i));
    S.step = i;
    document.querySelectorAll('.panel').forEach(function (p) {
      p.classList.toggle('is-on', +p.getAttribute('data-step') === i);
    });
    document.querySelectorAll('.step-chip').forEach(function (c) {
      var n = +c.getAttribute('data-goto');
      c.classList.toggle('is-on', n === i);
      c.classList.toggle('is-done', n < i);
    });
    document.getElementById('progressBar').style.width = ((i + 1) / TOTAL * 100) + '%';
    document.getElementById('stepCount').textContent = 'خطوة ' + (i + 1) + ' من ' + TOTAL;
    document.getElementById('btnPrev').style.visibility = i === 0 ? 'hidden' : 'visible';
    document.getElementById('btnNext').textContent = i === TOTAL - 1 ? 'خلاص، خلّصت' : 'التالي';
    document.getElementById('btnNext').style.display = i === TOTAL - 1 ? 'none' : '';
    var active = document.querySelector('.step-chip.is-on');
    if (active && active.scrollIntoView) {
      try { active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fit();
  }

  function initSteps() {
    document.querySelectorAll('.step-chip').forEach(function (c) {
      c.addEventListener('click', function () { gotoStep(+c.getAttribute('data-goto')); });
    });
    document.getElementById('btnPrev').addEventListener('click', function () { gotoStep(S.step - 1); });
    document.getElementById('btnNext').addEventListener('click', function () { gotoStep(S.step + 1); });
  }

  /* ---------- print ---------- */
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('is-on'); }, 3200);
  }

  function doPrint() {
    if (isDemo()) {
      toast('املا اسمك وبياناتك الأول، وبعدها نطلّع الـCV 🙂');
      gotoStep(0);
      var f = document.querySelector('[data-bind="name"]');
      if (f) setTimeout(function () { f.focus(); }, 500);
      return;
    }
    var root = document.getElementById('printRoot');
    root.innerHTML = '<div class="cv-page" dir="' + (S.lang === 'en' ? 'ltr' : 'rtl') + '">' + cvHTML() + '</div>';
    setTimeout(function () { window.print(); }, 120);
  }

  function initPrint() {
    ['btnPrint', 'btnPrintTop', 'btnPrintSheet'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', doPrint);
    });
    window.addEventListener('beforeprint', function () {
      document.getElementById('printRoot').innerHTML =
        '<div class="cv-page" dir="' + (S.lang === 'en' ? 'ltr' : 'rtl') + '">' + cvHTML() + '</div>';
    });
  }

  /* ---------- sheet ---------- */
  function initSheet() {
    var sheet = document.getElementById('sheet');
    function open() {
      sheet.classList.add('is-open');
      sheet.setAttribute('aria-hidden', 'false');
      render();
      setTimeout(fitSheet, 60);
    }
    function close() {
      sheet.classList.remove('is-open');
      sheet.setAttribute('aria-hidden', 'true');
    }
    ['btnSheet', 'btnPreviewSheet', 'btnFabPreview'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.addEventListener('click', open);
    });
    document.getElementById('sheetClose').addEventListener('click', close);
  }

  /* ---------- suggestions ---------- */
  function initSuggest() {
    var host = document.getElementById('summarySuggest');
    host.innerHTML = SUGGESTIONS.map(function (s, i) {
      return '<button type="button" data-sug="' + i + '">' + esc(s) + '</button>';
    }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sug]');
      if (!b) return;
      var v = SUGGESTIONS[+b.getAttribute('data-sug')];
      S.data.summary = v;
      document.querySelector('[data-bind="summary"]').value = v;
      updateCount(); render(); save();
    });
  }

  /* ---------- reset ---------- */
  function initReset() {
    document.getElementById('btnReset').addEventListener('click', function () {
      if (!confirm('هتمسح كل البيانات اللي كتبتها وترجع من الأول. متأكد؟')) return;
      S = blank();
      localStorage.removeItem(LS_KEY);
      boot(true);
    });
  }


  /* ---------- submit / modes ---------- */
  var MODE = 'build', ORDER_CODE = '', ORDER_ID = '';

  function param(k) {
    var m = new RegExp('[?&]' + k + '=([^&]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  function packData() {
    var d = S.data;
    return {
      summary: d.summary || '',
      experience: d.experience || [], education: d.education || [],
      skills: d.skills || [], languages: d.languages || [],
      courses: d.courses || [], projects: d.projects || []
    };
  }

  function applyOrder(row) {
    var d = row.data || {};
    S.template = row.template || 'exec';
    S.palette = row.palette || 'navy';
    S.lang = row.lang || 'ar';
    S.data.name = row.name || d.name || '';
    S.data.title = row.role || '';
    S.data.phone = row.phone || '';
    S.data.email = row.email || '';
    S.data.city = row.city || '';
    S.data.link = row.link || '';
    S.data.photo = row.photo || '';
    S.data.summary = d.summary || '';
    ['experience', 'education', 'skills', 'languages', 'courses', 'projects'].forEach(function (k) {
      S.data[k] = Array.isArray(d[k]) ? d[k] : [];
    });
  }

  function showConfirm(code) {
    var el = document.getElementById('confirmScreen');
    document.getElementById('confirmCode').textContent = code || 'MB-0000';
    el.hidden = false;
    document.body.classList.add('is-confirm');
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
  }

  function hideConfirm() {
    document.getElementById('confirmScreen').hidden = true;
    document.body.classList.remove('is-confirm');
  }

  async function submitOrder() {
    if (MODE !== 'build') return;
    if (isDemo()) { toast('املا اسمك ورقم موبايلك الأول 🙂'); gotoStep(0); return; }
    var d = S.data;
    if (!has(d.name) || !has(d.phone)) {
      toast('الاسم ورقم الموبايل مطلوبين قبل الإرسال.');
      gotoStep(0);
      setTimeout(function () { var f = document.querySelector('[data-bind="' + (has(d.name) ? 'phone' : 'name') + '"]'); if (f) f.focus(); }, 400);
      return;
    }
    if (!window.MB || !MB.client) { toast('النت واقع شوية — جرّب تاني بعد لحظة.'); return; }
    var btn = document.getElementById('btnSend');
    var old = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'بيبعت...';
    var payload = {
      name: d.name, role: d.title, phone: d.phone, email: d.email, city: d.city, link: d.link,
      photo: d.photo || '', template: S.template, palette: S.palette, lang: S.lang, data: packData()
    };
    var r = await MB.client.rpc('cv_submit', { payload: payload });
    btn.disabled = false; btn.innerHTML = old;
    if (r.error) { toast('حصلت مشكلة في الإرسال — جرّب تاني.'); return; }
    showConfirm(r.data && r.data.code);
  }

  async function saveOrder() {
    if (!ORDER_ID || !MB.client) return;
    var d = S.data;
    var btn = document.getElementById('btnAdminSave');
    var old = btn.textContent;
    btn.disabled = true; btn.textContent = 'بيحفظ...';
    var r = await MB.client.from('cv_orders').update({
      name: d.name, role: d.title, phone: d.phone, email: d.email, city: d.city, link: d.link,
      photo: d.photo || '', template: S.template, palette: S.palette, lang: S.lang,
      data: packData(), updated_at: new Date().toISOString()
    }).eq('id', ORDER_ID);
    btn.disabled = false; btn.textContent = old;
    toast(r.error ? ('مش قادر أحفظ: ' + r.error.message) : 'تم الحفظ ✓');
  }

  async function setStatus(st) {
    if (!ORDER_ID || !MB.client) return;
    var r = await MB.client.rpc('cv_set_status', { p_id: ORDER_ID, p_status: st });
    toast(r.error ? 'مش قادر أغيّر الحالة' : (st === 'done' ? 'اتعلّم كـ «تم» ✓' : 'اتعلّم كـ «متبعت» ✓'));
  }

  function viewOnly() {
    document.body.classList.add('is-view');
    document.querySelectorAll('.panel input, .panel textarea, .panel button').forEach(function (el) {
      if (el.id === 'btnPrint' || el.closest('.download-card')) return;
      el.disabled = true;
    });
    var bar = document.getElementById('adminBar');
    bar.hidden = false;
    document.getElementById('adminBarTxt').textContent = 'نسخة السيرة';
    ['btnAdminSave'].forEach(function (id) { var b = document.getElementById(id); if (b) b.style.display = 'none'; });
    document.querySelectorAll('[data-admin-status]').forEach(function (b) { b.style.display = 'none'; });
    var back = bar.querySelector('a'); if (back) back.style.display = 'none';
  }

  async function initMode() {
    var order = param('order'), view = param('view');
    if (!window.MB || !MB.client) return true;
    if (order) {
      var s = await MB.client.auth.getSession();
      var session = s && s.data && s.data.session;
      if (!session) { location.href = 'admin.html'; return false; }
      var r = await MB.client.from('cv_orders').select('*').eq('code', order).maybeSingle();
      if (r.error || !r.data) { alert('الطلب مش موجود أو مفيش صلاحية.'); location.href = 'admin.html'; return false; }
      applyOrder(r.data);
      MODE = 'admin'; ORDER_CODE = r.data.code; ORDER_ID = r.data.id;
      var bar = document.getElementById('adminBar');
      bar.hidden = false;
      document.getElementById('adminBarTxt').textContent = 'طلب ' + r.data.code + ' — ' + (r.data.name || 'بدون اسم');
      var sc = document.getElementById('sendCard'); if (sc) sc.hidden = true;
      var rs = document.querySelector('.danger-row'); if (rs) rs.hidden = true;
    } else if (view) {
      var r2 = await MB.client.rpc('cv_view', { p_code: view });
      if (r2.error || !r2.data) { alert('اللينك مش صحيح.'); return false; }
      applyOrder(r2.data);
      MODE = 'view';
    }
    return true;
  }

  function initSubmitUI() {
    var b = document.getElementById('btnSend');
    if (b) b.addEventListener('click', submitOrder);
    var s = document.getElementById('btnAdminSave');
    if (s) s.addEventListener('click', saveOrder);
    document.querySelectorAll('[data-admin-status]').forEach(function (x) {
      x.addEventListener('click', function () { setStatus(x.getAttribute('data-admin-status')); });
    });
    var cp = document.getElementById('btnConfirmPdf');
    if (cp) cp.addEventListener('click', function () { hideConfirm(); setTimeout(doPrint, 250); });
    var cc = document.getElementById('btnConfirmClose');
    if (cc) cc.addEventListener('click', hideConfirm);
  }

  /* ---------- boot ---------- */
  function boot(isReset) {
    if (!isReset) load();
    bindInputs();
    renderPhoto();
    renderRepeaters();
    renderSkills();
    renderTemplates();
    renderSwatches();
    document.querySelectorAll('#langSeg button').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lang') === S.lang);
    });
    updateCount();
    gotoStep(0);
    render();
    setTimeout(function () { fit(); }, 100);
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var ok = true;
    try { ok = await initMode(); } catch (e) { ok = true; }
    if (ok === false) return;
    initSkills(); initPhoto(); initSteps(); initPrint(); initSheet(); initSuggest(); initReset(); initSubmitUI();
    boot();
    if (MODE === 'view') viewOnly();
  });
})();
