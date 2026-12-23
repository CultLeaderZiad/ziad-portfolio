/** Dashboard wording. Arabic is the source text; this maps it to English. */
const en = {
  // sections
  'الرئيسية': 'Overview', 'المشاريع': 'Projects', 'البلوج': 'Blog', 'الفاوندر والإيجنسي': 'Founder and agency', 'نشاط GitHub': 'GitHub activity', 'الجامعة ومشروع التخرج': 'University and graduation project',
  'الفيديوهات': 'Videos', 'الستاك': 'Stack', 'مشاريع تانية': 'Other projects', 'المقدمة': 'Intro', 'بتبني إيه (ناحية الكابلات)': 'What you build (cable side)', 'بشتغل إزاي': 'How I work', 'سكشن التواصل': 'Contact section',
  'إظهار السكاشن': 'Visible sections', 'بيانات التواصل': 'Contact details', 'الصور والملفات': 'Images and files', 'الرسايل': 'Messages', 'المحتوى': 'Content', 'سكاشن الصفحة': 'Page sections', 'الإعدادات': 'Settings', 'المكتبة': 'Library',
  // project fields
  'اسم المشروع': 'Project name', 'اللينك (slug)': 'Link (slug)', 'حروف إنجليزي صغيرة وشرطات، زي my-app': 'Small letters and dashes, like my-app', 'مخفي من الموقع': 'Hidden from the site',
  'له صفحة كاملة (من غيرها بيظهر في لوحة الكابلات بس)': 'Has its own page (without it, it only shows on the cable panel)', 'اللوجو': 'Logo', 'لون المنتج': 'Product colour', 'الجملة الرئيسية': 'Headline', 'الوصف': 'Description',
  'سطر قصير للوحة الكابلات': 'Short line for the cable panel', 'شاشات المنتج بالترتيب': 'Product screens, in order', 'الصورة': 'Image', 'نفس الشاشة غامق (اختياري)': 'Same screen in dark (optional)', 'اسم الشاشة': 'Screen name', 'بيحصل فيها إيه': 'What happens on it', 'شكل الشاشات': 'Screen frame',
  'صورة واحدة (لو مفيش شاشات)': 'Single image (if there are no screens)', 'لينك السايت': 'Site link', 'لينك الكود': 'Code link', 'لوجوهات الأدوات': 'Tool logos', 'المهارات (الكابلات)': 'Skills (cables)', 'المشكلة': 'The problem',
  'بيعمل إيه': 'What it does', 'العنوان': 'Title', 'الشرح': 'Explanation', 'قررت إيه': 'Decisions', 'أرقام': 'Numbers', 'الرقم': 'Number', 'بيعدّ إيه': 'What it counts', 'إيه اللي لسه': 'Still to do', 'الحالة': 'Status', 'مبني بـ': 'Built with',
  'ديمو تفاعلي في صفحة المشروع': 'Interactive demo on the project page', 'الأساسيات': 'Basics', 'الشاشات': 'Screens', 'القصة': 'Story', 'الأدوات واللينكات': 'Tools and links',
  // other fields
  'منشور': 'Published', 'التاريخ': 'Date', 'صورة': 'Image', 'ملخص': 'Summary', 'المقال': 'Article', '## عنوان، - نقطة، **تقيل**، [نص](لينك)، و ``` للكود': '## heading, - bullet, **bold**, [text](link), and ``` for code',
  'لوجو الشركة المتحرك': 'Animated company logo', 'لوجو بالعرض على خلفية سودا': 'A wide logo on a black background', 'اظهر البوت': 'Show the robot', 'كلام البوت (كل ضغطة جملة)': 'What the robot says (one line per press)', 'الجملة': 'Line',
  'كلام البوت جوه شاشة Cyreax Intelligence': 'What the robot says inside the Cyreax Intelligence screen', 'النص': 'Text', 'آخر الحاجات': 'Latest updates', 'التفاصيل': 'Details', 'لينك': 'Link', 'احسب الـ commits من تاريخ': 'Count commits since',
  'المشاريع (الريبو العام رقمه بيزيد لوحده، والخاص بتعدّله إنت)': 'Projects (public repos count up on their own, you edit private ones)', 'الاسم': 'Name', 'اللينك': 'Link', 'عدد الـ commits من نفس التاريخ': 'Commits since the same date',
  'لوجو الجامعة': 'University logo', 'اسم الجامعة': 'University name', 'الشهادة': 'Degree', 'الخطوة': 'Step', 'الأدوات واللغات': 'Tools and languages', 'لينك البوست': 'Post link', 'فيديوهات المشروع': 'Project videos', 'لينك الفيديو': 'Video link',
  'جوجل درايف أو يوتيوب بيشتغل جوه الموقع': 'Google Drive and YouTube play inside the site', 'يوتيوب بيشتغل جوه السايت، والباقي بيفتح في مكانه': 'YouTube plays inside the site, others open where they are', 'صورة الغلاف': 'Cover image', 'المجموعة': 'Group',
  'الأدوات': 'Tools', 'صورتك (بتظهر في أول الصفحة)': 'Your photo (top of the page)', 'الوصف تحت صورتك: السطر الكبير': 'Description under your photo: big line', 'الوصف تحت صورتك: السطر التاني': 'Description under your photo: second line', 'التعريف': 'Introduction', 'بيتوصل بـ': 'Connects to', 'سطر بسيط': 'Short line', 'الرسالة الجاهزة في واتساب و Gmail': 'Ready message for WhatsApp and Gmail',
  'لوحة الكابلات': 'Cable panel', 'الفاوندر': 'Founder', 'الإيميل': 'Email', 'واتساب': 'WhatsApp', 'بكود الدولة من غير + زي 2010…': 'With the country code, no +, like 2010…', 'ملف الـ CV': 'CV file', 'اظهر الـ CV للناس': 'Show the CV to visitors',
  // interface
  'لوحة التحكم': 'Dashboard', 'الباسورد': 'Password', 'ادخل': 'Sign in', 'بيدخّلك…': 'Signing in…', 'أهلاً يا زياد. الموقع مستنيك.': 'Hi Ziad. Your site is waiting.', 'امسكني وارميني لو زهقان.': 'Pick me up and throw me if you are bored.',
  'افتح الموقع': 'Open site', 'خروج': 'Sign out', 'احفظ': 'Save', 'بيحفظ…': 'Saving…', 'اتحفظ وظهر على الموقع': 'Saved and live on the site', 'فيه تعديلات لسه ما اتحفظتش': 'You have unsaved changes', 'الغي التعديلات': 'Discard changes',
  'ترجع لآخر نسخة محفوظة؟ كل اللي غيّرته من بعدها هيروح.': 'Go back to the last saved version? Everything changed since then will be lost.', 'رجّع آخر نسخة': 'Discard', 'لأ': 'Cancel', 'القايمة': 'Menu', 'اقفل القايمة': 'Close menu', 'فاتح': 'Light mode',
  'روح للمكان': 'Take me there', 'ضيف جديد': 'Add new', 'ضيف مشروع': 'Add project', 'اكتب مقال': 'Write a post', 'من غير عنوان': 'Untitled', 'ظاهر': 'Visible', 'مخفي': 'Hidden', 'مسودة': 'Draft', 'امسح': 'Delete', 'رجّعه': 'Undo', 'اتمسح': 'Deleted',
  'طلّع لفوق': 'Move up', 'نزّل لتحت': 'Move down', 'اسحب للترتيب': 'Drag to reorder', 'لسه مفيش حاجة هنا.': 'Nothing here yet.', 'عدّل': 'Edit', 'كل المشاريع': 'All projects', 'كل المقالات': 'All posts', 'افتح صفحته': 'Open its page', 'ناقص إنجليزي': 'English missing', 'ناقص عربي': 'Arabic missing',
  'ارفع من جهازك': 'Upload', 'ارفع غيرها': 'Replace', 'بيترفع…': 'Uploading…', 'شيلها': 'Remove', 'أو اسحب الملف هنا': 'or drop the file here', 'مفيش صورة': 'No image', 'مفيش ملف': 'No file', 'افتح الملف المحفوظ': 'Open the saved file', 'اختار من صورك المرفوعة': 'Pick from your uploads', 'استخدم الصورة دي': 'Use this image',
  'ارفع كذا شاشة مرة واحدة': 'Upload several screens at once', 'ارفع صور': 'Upload images', 'مستخدمة': 'In use', 'مش مستخدمة': 'Not used', 'تمسح الملف ده نهائي؟ مش هينفع يرجع.': 'Delete this file for good? It cannot be restored.', 'لسه ما رفعتش حاجة. اللي ترفعه من هنا أو من جوه أي مشروع هيظهر هنا.': 'No uploads yet. Anything you upload here or inside a project shows up here.',
  'لسه مفيش رسايل. اللي يبعتلك من الموقع هتلاقيه هنا.': 'No messages yet. Anything sent from the site lands here.', 'من غير اسم': 'No name', 'رد عليه': 'Reply', 'تمسح الرسالة دي نهائي؟ مش هينفع ترجع.': 'Delete this message for good? It cannot be restored.',
  'موقعك دلوقتي': 'Your site right now', 'كمبيوتر': 'Desktop', 'موبايل': 'Phone', 'المعاينة بتتحدّث بعد الحفظ.': 'The preview updates after you save.', 'ناقصك': 'Left to finish', 'مفيش حاجة ناقصة.': 'Nothing is missing.', 'آخر الرسايل': 'Latest messages', 'كل الرسايل': 'All messages',
  'الـ CV لسه ما اترفعش': 'The CV is not uploaded yet', 'الـ CV مرفوع بس مخفي عن الناس': 'The CV is uploaded but hidden from visitors', 'لسه ما كتبتش أي مقال، فالبلوج مش باين': 'No posts yet, so the blog is not showing', 'لسه مفيش فيديوهات، فالسكشن مش باين': 'No videos yet, so that section is not showing', 'مفيش صور للشاشات': 'No screen images', 'مخفي عن الناس': 'Hidden from visitors',
  // server
  'مفيش اتصال بالسيرفر': 'Cannot reach the server', 'سجّل دخولك تاني': 'Sign in again', 'البيانات ناقصة': 'Some data is missing', 'الحفظ فشل. اتأكد إن DATABASE_URL مظبوط': 'Saving failed. Check DATABASE_URL', 'طلب مرفوض': 'Request refused',
  'ضيف ADMIN_EMAIL و ADMIN_PASSWORD (12 حرف أو أكتر) و SESSION_SECRET في إعدادات البيئة': 'Add ADMIN_EMAIL, ADMIN_PASSWORD (12+ characters) and SESSION_SECRET to the environment settings', 'قاعدة البيانات مش متاحة دلوقتي': 'The database is not available right now', 'محاولات كتير. جرّب بعد ربع ساعة': 'Too many attempts. Try again in 15 minutes',
  'الإيميل أو الباسورد غلط': 'Wrong email or password', 'الملف لازم يكون أقل من 4 ميجا': 'The file must be under 4 MB', 'الملف ده مش صورة مدعومة. استخدم JPG أو PNG أو WebP': 'That is not a supported image. Use JPG, PNG or WebP', 'رفع الصورة فشل. اتأكد إن DATABASE_URL مظبوط': 'The upload failed. Check DATABASE_URL',
  'الملف ده مستخدم في الموقع. شيله من مكانه واحفظ الأول': 'This file is used on the site. Remove it there and save first', 'فيه لينك متكرر': 'two items share the same link', 'لازم حروف إنجليزي صغيرة وأرقام وشرطات': 'use small letters, numbers and dashes', 'اللينك لازم يبدأ بـ https://': 'the link must start with https://',
  'مش قادر أوصل لقاعدة البيانات. اتأكد من DATABASE_URL وجرّب تاني.': 'Cannot reach the database. Check DATABASE_URL and try again.',
};
const options = {
  mobile: ['موبايل', 'Mobile'], web: ['ويب', 'Web'], backend: ['باك إند', 'Backend'], ai: ['ذكاء اصطناعي', 'AI'], automation: ['أوتوميشن', 'Automation'], browser: ['شاشة كمبيوتر', 'Browser window'], phone: ['موبايل', 'Phone'],
  none: ['من غير', 'None'], dm: ['محادثة Cyreax DM', 'Cyreax DM chat'], ads: ['إعلانات Helix', 'Helix ads'], '': ['من غير لوجو', 'No logo'],
  gold: ['دهبي', 'Gold'], coral: ['مرجاني', 'Coral'], lime: ['ليموني', 'Lime'], blue: ['أزرق', 'Blue'], violet: ['بنفسجي', 'Violet'], teal: ['تركواز', 'Teal'], leaf: ['أخضر فاتح', 'Leaf'],
};
/** Server errors arrive as "section 1: field: reason | …", so each piece is looked up on its own. */
export const textIn = (lang) => (s) => {
  if (lang === 'ar' || !s) return s;
  if (en[s]) return en[s];
  return s
    .split(/( \| |: )/)
    .map((x) => {
      const [, a, n = ''] = x.match(/^(.*?)( \d+)?$/s);
      return (en[a] ?? a) + n;
    })
    .join('');
};
export const optionIn = (lang) => (o) => options[o]?.[lang === 'ar' ? 0 : 1] ?? o;
