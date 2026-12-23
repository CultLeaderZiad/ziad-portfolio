const f = (k, label, type = 'text', x = {}) => ({ k, label, type, ...x });

export const palette = ['gold', 'coral', 'lime', 'blue', 'violet', 'teal', 'leaf'];
export const icons = [
  '',
  'php',
  'laravel',
  'python',
  'typescript',
  'javascript',
  'alpinejs',
  'html5',
  'css',
  'dart',
  'java',
  'cplusplus',
  'flutter',
  'expo',
  'react',
  'nextjs',
  'tailwindcss',
  'arduino',
  'fastapi',
  'supabase',
  'postgresql',
  'firebase',
  'mysql',
  'googlecloud',
  'n8n',
  'claude',
  'googlegemini',
  'groq',
  'openrouter',
  'elevenlabs',
  'git',
  'github',
  'docker',
  'hostinger',
  'vercel',
  'netlify',
  'render',
  'railway',
  'cloudflare',
  'postman',
  'whatsapp',
];

export const schema = [
  f('cases', 'المشاريع', 'list', {
    title: 'title',
    // How the dashboard splits the long form. Every field must be in one of these.
    parts: [
      ['الأساسيات', ['title', 'id', 'page', 'logo', 'color', 'tagline', 'about', 'line', 'status']],
      ['الشاشات', ['device', 'flow', 'shot', 'demo']],
      ['القصة', ['problem', 'features', 'decisions', 'facts', 'limits']],
      ['الأدوات واللينكات', ['live', 'repo', 'uses', 'tools', 'stack']],
    ],
    fields: [
      f('title', 'اسم المشروع'),
      f('id', 'اللينك (slug)', 'slug', { hint: 'حروف إنجليزي صغيرة وشرطات، زي my-app' }),
      f('hidden', 'مخفي من الموقع', 'bool'),
      f('page', 'له صفحة كاملة (من غيرها بيظهر في لوحة الكابلات بس)', 'bool'),
      f('logo', 'اللوجو', 'image'),
      f('color', 'لون المنتج', 'select', { options: palette }),
      f('tagline', 'الجملة الرئيسية', 'tt'),
      f('about', 'الوصف', 'tta'),
      f('line', 'سطر قصير للوحة الكابلات', 'tt'),
      f('flow', 'شاشات المنتج بالترتيب', 'list', { title: 'title', fields: [f('img', 'الصورة', 'image'), f('dark', 'نفس الشاشة غامق (اختياري)', 'image'), f('title', 'اسم الشاشة', 'tt'), f('text', 'بيحصل فيها إيه', 'tt')] }),
      f('device', 'شكل الشاشات', 'select', { options: ['browser', 'phone'] }),
      f('shot', 'صورة واحدة (لو مفيش شاشات)', 'image'),
      f('live', 'لينك السايت', 'url'),
      f('repo', 'لينك الكود', 'url'),
      f('tools', 'لوجوهات الأدوات', 'multi', { options: icons.filter(Boolean) }),
      f('uses', 'المهارات (الكابلات)', 'multi', { options: ['mobile', 'web', 'backend', 'ai', 'automation'] }),
      f('problem', 'المشكلة', 'tta'),
      f('features', 'بيعمل إيه', 'list', { title: 'h', fields: [f('h', 'العنوان', 'tt'), f('p', 'الشرح', 'tta')] }),
      f('decisions', 'قررت إيه', 'list', { title: 'h', fields: [f('h', 'العنوان', 'tt'), f('p', 'الشرح', 'tta')] }),
      f('facts', 'أرقام', 'list', { title: 'v', fields: [f('v', 'الرقم'), f('k', 'بيعدّ إيه', 'tt')] }),
      f('limits', 'إيه اللي لسه', 'tta'),
      f('status', 'الحالة', 'tt'),
      f('stack', 'مبني بـ'),
      f('demo', 'ديمو تفاعلي في صفحة المشروع', 'select', { options: ['none', 'dm', 'ads'] }),
    ],
  }),
  f('posts', 'البلوج', 'list', {
    title: 'title',
    fields: [
      f('title', 'العنوان', 'tt'),
      f('slug', 'اللينك (slug)', 'slug'),
      f('published', 'منشور', 'bool'),
      f('date', 'التاريخ', 'date'),
      f('cover', 'صورة', 'image'),
      f('summary', 'ملخص', 'tt'),
      f('body', 'المقال', 'tta', { hint: '## عنوان، - نقطة، **تقيل**، [نص](لينك)، و ``` للكود' }),
    ],
  }),
  f('founder', 'الفاوندر والإيجنسي', 'group', {
    fields: [
      f('logo', 'لوجو الشركة المتحرك', 'image', { hint: 'لوجو بالعرض على خلفية سودا' }),
      f('bot', 'اظهر البوت', 'bool'),
      f('says', 'كلام البوت (كل ضغطة جملة)', 'list', { title: 'text', fields: [f('text', 'الجملة', 'tt')] }),
      f('play', 'كلام البوت جوه شاشة Cyreax Intelligence', 'list', { title: 'text', fields: [f('text', 'الجملة', 'tt')] }),
      f('heading', 'العنوان', 'tt'),
      f('text', 'النص', 'tta'),
      f('updates', 'آخر الحاجات', 'list', {
        title: 'title',
        fields: [f('hidden', 'مخفي من الموقع', 'bool'), f('title', 'العنوان', 'tt'), f('text', 'التفاصيل', 'tt'), f('logo', 'اللوجو', 'image'), f('url', 'لينك', 'url'), f('date', 'التاريخ')],
      }),
    ],
  }),
  f('activity', 'نشاط GitHub', 'group', {
    fields: [
      f('since', 'احسب الـ commits من تاريخ', 'date'),
      f('extra', 'المشاريع (الريبو العام رقمه بيزيد لوحده، والخاص بتعدّله إنت)', 'list', {
        title: 'name',
        fields: [f('name', 'الاسم'), f('logo', 'اللوجو', 'image'), f('url', 'اللينك', 'url'), f('commits', 'عدد الـ commits من نفس التاريخ')],
      }),
    ],
  }),
  f('education', 'الجامعة ومشروع التخرج', 'group', {
    fields: [
      f('logo', 'لوجو الجامعة', 'image'),
      f('school', 'اسم الجامعة', 'tt'),
      f('heading', 'العنوان', 'tt'),
      f('degree', 'الشهادة', 'tt'),
      f('project', 'اسم المشروع', 'tt'),
      f('lead', 'الجملة الرئيسية', 'tt'),
      f('text', 'الوصف', 'tta'),
      f('steps', 'بيعمل إيه', 'list', { title: 'text', fields: [f('text', 'الخطوة', 'tt')] }),
      f('tools', 'الأدوات واللغات', 'list', { title: 'name', fields: [f('name', 'الاسم'), f('icon', 'اللوجو', 'select', { options: icons })] }),
      f('post', 'لينك البوست', 'url'),
      f('videos', 'فيديوهات المشروع', 'list', {
        title: 'title',
        fields: [f('title', 'العنوان', 'tt'), f('url', 'لينك الفيديو', 'url', { hint: 'جوجل درايف أو يوتيوب بيشتغل جوه الموقع' }), f('cover', 'الصورة', 'image')],
      }),
    ],
  }),
  f('videos', 'الفيديوهات', 'list', {
    title: 'title',
    fields: [
      f('hidden', 'مخفي من الموقع', 'bool'),
      f('title', 'العنوان', 'tt'),
      f('url', 'لينك الفيديو', 'url', { hint: 'يوتيوب بيشتغل جوه السايت، والباقي بيفتح في مكانه' }),
      f('cover', 'صورة الغلاف', 'image'),
    ],
  }),
  f('stack', 'الستاك', 'list', {
    title: 'name',
    fields: [
      f('hidden', 'مخفي من الموقع', 'bool'),
      f('name', 'المجموعة', 'tt'),
      f('items', 'الأدوات', 'list', { title: 'name', fields: [f('name', 'الاسم'), f('icon', 'اللوجو', 'select', { options: icons })] }),
    ],
  }),
  f('bench', 'مشاريع تانية', 'list', {
    title: 'name',
    fields: [f('hidden', 'مخفي من الموقع', 'bool'), f('name', 'الاسم'), f('logo', 'اللوجو', 'image'), f('what', 'الوصف', 'tt'), f('tools', 'الأدوات'), f('href', 'لينك', 'url')],
  }),
  f('hero', 'المقدمة', 'group', { fields: [f('photo', 'صورتك (بتظهر في أول الصفحة)', 'image'), f('role', 'الوصف تحت صورتك: السطر الكبير', 'tta'), f('intro', 'الوصف تحت صورتك: السطر التاني', 'tta')] }),
  f('skills', 'بتبني إيه (ناحية الكابلات)', 'list', {
    title: 'name',
    fields: [f('id', 'بيتوصل بـ', 'select', { options: ['mobile', 'web', 'backend', 'ai', 'automation'] }), f('name', 'الاسم', 'tt'), f('note', 'سطر بسيط', 'tt')],
  }),
  f('how', 'بشتغل إزاي', 'group', { fields: [f('heading', 'العنوان', 'tt'), f('text', 'النص', 'tta')] }),
  f('contact', 'سكشن التواصل', 'group', { fields: [f('heading', 'العنوان', 'tt'), f('text', 'النص', 'tta'), f('quick', 'الرسالة الجاهزة في واتساب و Gmail', 'tt')] }),
  f('show', 'إظهار السكاشن', 'group', {
    fields: [
      ['bay', 'لوحة الكابلات'],
      ['work', 'المشاريع'],
      ['bench', 'مشاريع تانية'],
      ['stack', 'الستاك'],
      ['founder', 'الفاوندر'],
      ['videos', 'الفيديوهات'],
      ['blog', 'البلوج'],
      ['how', 'بشتغل إزاي'],
      ['education', 'الجامعة ومشروع التخرج'],
      ['github', 'نشاط GitHub'],
    ].map(([k, l]) => f(k, l, 'bool')),
  }),
  f('links', 'بيانات التواصل', 'group', {
    fields: [
      f('email', 'الإيميل'),
      f('whatsapp', 'واتساب', 'text', { hint: 'بكود الدولة من غير + زي 2010…' }),
      f('linkedin', 'LinkedIn', 'url'),
      f('github', 'GitHub', 'url'),
      f('cv', 'ملف الـ CV', 'pdf'),
      f('showCv', 'اظهر الـ CV للناس', 'bool'),
    ],
  }),
];

export const blank = (x) =>
  x.type === 'list' || x.type === 'multi'
    ? []
    : x.type === 'bool'
      ? false
      : x.type === 'tt' || x.type === 'tta'
        ? { en: '', ar: '' }
        : x.type === 'group'
          ? blankOf(x.fields)
          : x.type === 'select'
            ? x.options[0]
            : '';
export const blankOf = (fs) => Object.fromEntries(fs.map((x) => [x.k, blank(x)]));

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const safeUrl = (v) => (/^https?:\/\//i.test(v) || /^\/(?!\/)/.test(v) ? v : '');

/** Rebuilds the document from the schema, so unknown keys and unsafe links never reach storage. */
export function clean(fs, input, path = '', errors = []) {
  const out = {};
  for (const x of fs) {
    const v = input?.[x.k],
      at = path + x.label;
    if (x.type === 'tt' || x.type === 'tta') out[x.k] = { en: str(v?.en, 40000), ar: str(v?.ar, 40000) };
    else if (x.type === 'bool') out[x.k] = v === true;
    else if (x.type === 'select') out[x.k] = x.options.includes(v) ? v : x.options[0];
    else if (x.type === 'multi') out[x.k] = Array.isArray(v) ? x.options.filter((o) => v.includes(o)) : [];
    else if (x.type === 'group') out[x.k] = clean(x.fields, v, at + ': ', errors);
    else if (x.type === 'list') {
      out[x.k] = (Array.isArray(v) ? v.slice(0, 200) : []).map((it, i) => clean(x.fields, it, `${at} ${i + 1}: `, errors));
      const s = x.fields.find((y) => y.type === 'slug');
      if (s) {
        const ids = out[x.k].map((it) => it[s.k]);
        if (new Set(ids).size !== ids.length) errors.push(`${at}: فيه لينك متكرر`);
      }
    } else {
      const s = str(v, 2000).trim();
      if (x.type === 'slug' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) errors.push(`${at}: لازم حروف إنجليزي صغيرة وأرقام وشرطات`);
      if ((x.type === 'url' || x.type === 'image' || x.type === 'pdf') && s && !safeUrl(s)) errors.push(`${at}: اللينك لازم يبدأ بـ https://`);
      out[x.k] = s;
    }
  }
  return out;
}
