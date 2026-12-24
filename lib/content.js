export const t = (en, ar) => ({ en, ar });

const skills = [
  { id: 'mobile', name: t('Mobile apps', 'تطبيقات موبايل'), note: t('In your pocket, even offline', 'في جيبك، حتى من غير نت') },
  { id: 'web', name: t('Web products', 'منتجات ويب'), note: t('Open a link and start', 'افتح اللينك وابدأ') },
  { id: 'backend', name: t('Business systems', 'أنظمة شغل'), note: t('The part that holds it together', 'الجزء اللي ماسك كل حاجة') },
  { id: 'ai', name: t('AI agents', 'وكلاء ذكاء اصطناعي'), note: t('They hand back finished work', 'بيسلّموا شغل خلصان') },
  { id: 'automation', name: t('Automations', 'أتمتة'), note: t('They run while you sleep', 'شغالة وانت نايم') },
];

const cases = [
  {
    id: 'cyreax-intelligence',
    title: 'Cyreax Intelligence',
    color: 'leaf',
    uses: ['ai', 'web', 'automation'],
    page: true,
    demo: 'none',
    hidden: false,
    logo: '/brand/cyreax-intelligence.webp',
    device: 'browser',
    tools: ['php', 'laravel', 'javascript', 'alpinejs', 'html5', 'css', 'tailwindcss', 'mysql', 'n8n', 'googlegemini', 'groq', 'openrouter', 'git', 'github', 'hostinger'],
    flow: [
      {
        img: '/flow/ci-home-v6.webp',
        title: t('Your business, one place', 'شغلك كله في مكان واحد'),
        text: t('Find customers, know your market, and make the pictures and videos, all from one workspace.', 'لاقي عملاء، واعرف سوقك، واعمل الصور والفيديوهات، كله من مساحة شغل واحدة.'),
      },
      {
        img: '/flow/ci-ask-v5.webp',
        title: t('Ask Marv', 'اسأل Marv'),
        text: t('Type the job in plain words, or start from a ready task. The cards show what a task costs in credits.', 'اكتب الشغل بكلامك العادي، أو ابدأ من مهمة جاهزة. والكروت بتوريك تكلفة المهمة بالرصيد.'),
      },
      {
        img: '/flow/ci-studio-v4.webp',
        title: t('Creator Studio', 'استوديو الإبداع'),
        text: t('Pictures, video and voice from one box. The prompt can be Arabic, and Marv can improve the idea.', 'صور وفيديو وصوت من خانة واحدة. تقدر تكتب بالعربي، و Marv يحسّن الفكرة.'),
      },
      {
        img: '/flow/ci-models-v4.webp',
        title: t('Pick a model', 'اختار الموديل'),
        text: t('Google, OpenAI, Alibaba, ByteDance and MiniMax models, each with its starting price in credits.', 'موديلات Google و OpenAI و Alibaba و ByteDance و MiniMax، وكل واحد بسعره بالرصيد.'),
      },
      {
        img: '/flow/ci-business-v5.webp',
        title: t('My business', 'البيزنس بتاعي'),
        text: t('Tell Marv about the business once. It then writes and answers in that voice, from those facts only.', 'عرّف Marv على البيزنس مرة واحدة، وبعدها يكتب ويرد بأسلوبك ومن معلوماتك بس.'),
      },
      {
        img: '/flow/ci-settings-v5.webp',
        title: t('Your account', 'حسابك'),
        text: t('Billing, usage, memory and past work in one panel. It also installs as an app on a phone or computer.', 'الفواتير والاستهلاك والذاكرة وشغلك القديم في لوحة واحدة. وكمان بيتسطب كتطبيق على الموبايل أو الكمبيوتر.'),
      },
      {
        img: '/flow/ci-steps-v4.webp',
        title: t('Start in four steps', 'ابدأ في 4 خطوات'),
        text: t('Pick a credit pack and pay once. The account opens after the payment is confirmed.', 'اختار باقة رصيد وادفع مرة واحدة، والحساب بيفتح بعد تأكيد الدفع.'),
      },
      {
        img: '/flow/ci-build-v4.webp',
        title: t('Build something', 'ابني حاجة'),
        text: t('One click from the idea to the workspace.', 'ضغطة واحدة من الفكرة لمساحة الشغل.'),
      },
    ],
    about: t(
      "Ask in plain language and Marv gets it done: real prospects with emails and phone numbers, a competitor's page taken apart, a funnel drawn step by step, images, video and voice. It remembers your chats, so you pick up where you stopped.",
      'اطلب بكلامك العادي و Marv بيخلّصه: عملاء حقيقيين بإيميلاتهم وأرقامهم، وصفحة منافس متحللة، و funnel مرسوم خطوة بخطوة، وصور وفيديو وصوت. وبيفتكر محادثاتك، فتكمّل من مكان ما وقفت.',
    ),
    line: t('An AI work partner that hands back finished work.', 'شريك شغل بالذكاء الاصطناعي بيسلّمك الشغل خلصان.'),
    tagline: t('An AI work partner that hands back finished work, not suggestions.', 'شريك شغل بالذكاء الاصطناعي بيسلّمك شغل خلصان، مش اقتراحات.'),
    status: t('Live, paid by use with no monthly fee. The source is private.', 'شغال، وبتدفع على قد استخدامك من غير اشتراك شهري. والكود private.'),
    stack: 'PHP 8.2, Laravel 12, Blade, Alpine.js, Tailwind CSS 4, Vite, MySQL, n8n, Gemini, Groq, OpenRouter, GitHub Actions, Hostinger',
    live: 'https://cyreax.com',
    repo: '',
    shot: '',
    problem: t(
      'A small business gets advice from one AI chat, then still has to find the leads, make the ad and draw the plan in five other tools.',
      'البيزنس الصغير بياخد نصيحة من شات، وبعدها لسه لازم يدوّر على العملاء ويعمل الإعلان ويرسم الخطة في خمس أدوات تانية.',
    ),
    features: [
      {
        h: t('Finds real prospects', 'بيلاقي عملاء حقيقيين'),
        p: t(
          'Describe the companies or people you want, in any country, and get lists with emails and phone numbers.',
          'وصّف الشركات أو الناس اللي عايزهم، في أي بلد، وخد قوايم بالإيميلات والتليفونات.',
        ),
      },
      {
        h: t('Reads any creator or brand', 'بيفهم أي كرييتور أو براند'),
        p: t(
          'Paste a link from Instagram, X or TikTok. The screen splits to show the profile, the content and what is working for them.',
          'الزق لينك من إنستجرام أو X أو تيك توك. الشاشة بتتقسم وتوريك الحساب والمحتوى وإيه اللي ناجح عنده.',
        ),
      },
      {
        h: t('Draws the funnel', 'بيرسم الـ funnel'),
        p: t('Marv maps it as a step-by-step diagram. Tap a step, ask about it, and get a plain answer.', 'Marv بيرسمه خطوة بخطوة. دوس على أي خطوة واسأل عنها وتاخد إجابة بسيطة.'),
      },
      {
        h: t('Makes images, video and voice', 'بيعمل صور وفيديو وصوت'),
        p: t('Generate from text, or edit a picture with markup, comments, resize, background removal and erase.', 'ولّد من نص، أو عدّل صورة بالتعليم والتعليقات وتغيير المقاس وشيل الخلفية والمسح.'),
      },
      {
        h: t('Searches for jobs and remembers you', 'بيدوّر على شغل وفاكرك'),
        p: t('It looks for jobs and opportunities, and keeps your chats so you can pick up where you stopped.', 'بيدوّر على وظايف وفرص، وفاكر محادثاتك عشان تكمّل من مكان ما وقفت.'),
      },
    ],
    facts: [],
    decisions: [
      {
        h: t('The price comes first', 'السعر الأول'),
        p: t('Every paid AI step shows its cost before it runs, and larger jobs wait for approval.', 'كل خطوة مدفوعة بتوري تكلفتها قبل ما تشتغل، والشغل الكبير بيستنى موافقتك.'),
      },
      { h: t('Failed work is free', 'اللي يفشل ببلاش'), p: t('Credits are held, then released if a result is empty or fails.', 'الرصيد بيتحجز، ويرجع لو النتيجة فاضية أو فشلت.') },
    ],
    limits: t('', ''),
  },
  {
    id: 'maxx',
    title: 'MAXX',
    color: 'gold',
    uses: ['mobile', 'backend'],
    page: true,
    demo: 'none',
    hidden: false,
    logo: '/brand/maxx.webp',
    device: 'phone',
    tools: ['flutter', 'dart', 'supabase', 'github'],
    flow: [
      {
        img: '/flow/maxx-welcome-v2.webp',
        title: t('First launch', 'أول فتحة'),
        text: t('Start the trial or sign in. The light and dark switch is there from the first screen.', 'ابدأ التجربة أو سجّل دخولك. وزرار الفاتح والغامق موجود من أول شاشة.'),
      },
      {
        img: '/flow/maxx-home-v2.webp',
        title: t('Daily missions', 'مهام اليوم'),
        text: t('A short list for today. Each task adds XP toward the next rank.', 'قايمة قصيرة لليوم، وكل مهمة بتزوّد XP للرتبة الجاية.'),
      },
      {
        img: '/flow/maxx-exercise-v2.webp',
        title: t('Guided form', 'الأداء الصح'),
        text: t('A form video for the lift, and a home version when there is no equipment.', 'فيديو للأداء الصح، ونسخة للبيت لو مفيش معدات.'),
      },
      { img: '/flow/maxx-supplements-v2.webp', title: t('Supplements', 'المكمّلات'), text: t('What each one does, the dose, and a link to check it.', 'كل واحد بيعمل إيه، والجرعة، ولينك تراجعه منه.') },
      { img: '/flow/maxx-mind-v3.webp', title: t('Mind', 'الذهن'), text: t('One idea a day, mentor profiles and a small library.', 'فكرة كل يوم، وصفحات للمرشدين، ومكتبة صغيرة.') },
      { img: '/flow/maxx-profile-v2.webp', title: t('Progress', 'التقدم'), text: t('Streak, workouts, XP and badges on one screen.', 'الـ streak والتمارين والـ XP والشارات في شاشة واحدة.') },
    ],
    about: t(
      'Missions, guided exercises, supplements and progress in one app. Everything is on the phone from the first launch, so it works on a plane or in a basement gym.',
      'مهام وتمارين بفيديو ومكمّلات ومتابعة تقدم في تطبيق واحد. كل حاجة على الموبايل من أول فتحة، فبيشتغل في الطيارة أو في جيم تحت الأرض.',
    ),
    line: t('A training app that works fully offline.', 'تطبيق تدريب شغال بالكامل من غير نت.'),
    tagline: t('A training app that is ready before you find a signal.', 'تطبيق تدريب جاهز قبل ما النت يمسك.'),
    status: t('Android demo build. iOS project included, not yet built on a Mac.', 'نسخة ديمو أندرويد. مشروع iOS موجود ولسه ما اتبناش على ماك.'),
    stack: 'Flutter, Dart, Riverpod 3, go_router, Supabase, GitHub Actions',
    live: '',
    repo: 'https://github.com/CultLeaderZiad/MAXX_App',
    shot: '',
    problem: t(
      'Most training apps stop working without a login and a gym. MAXX had to be useful at home, on a weak connection, from the first launch.',
      'أغلب تطبيقات التمرين بتقف من غير تسجيل دخول وجيم. MAXX كان لازم ينفع في البيت، بنت ضعيف، من أول مرة تفتحه.',
    ),
    features: [],
    facts: [
      { v: '48', k: t('documented screens', 'شاشة متوثقة') },
      { v: '18', k: t('test files', 'ملف اختبار') },
      { v: '116', k: t('commits', 'commit') },
    ],
    decisions: [
      {
        h: t('Screens never touch a backend', 'الشاشات مش بتكلم الباك إند'),
        p: t(
          'Widgets read Riverpod controllers, and controllers talk to a repository interface. The demo database and Supabase sit behind the same contract, so both run identical UI code.',
          'الواجهة بتقرا من Riverpod controllers، والـ controllers بتكلم repository interface. قاعدة الديمو وSupabase ورا نفس العقد، فالاتنين بيشغّلوا نفس كود الواجهة.',
        ),
      },
      {
        h: t('Offline is the default', 'الأوفلاين هو الأساس'),
        p: t(
          'A seeded local database ships with the app. Accounts, streaks and missions persist on the device.',
          'التطبيق نازل بقاعدة بيانات محلية جاهزة. الحسابات والـ streaks والمهام بتتحفظ على الموبايل.',
        ),
      },
      {
        h: t('Every gym lift has a home swap', 'كل تمرين جيم ليه بديل في البيت'),
        p: t('A squat becomes a backpack squat, with its own form video that loads only when tapped.', 'السكوات بيبقى سكوات بشنطة ضهر، وليه فيديو بيتحمّل بس لما تضغط عليه.'),
      },
    ],
    limits: t(
      'Checkout is a labelled demo until payment links are connected, and the Firebase adapter is still a skeleton.',
      'الدفع ديمو مكتوب عليه كده لحد ما لينكات الدفع تتوصل، ومحوّل Firebase لسه هيكل.',
    ),
  },
  {
    id: 'cyreax-dm',
    title: 'Cyreax DM',
    color: 'coral',
    uses: ['web', 'backend', 'ai', 'automation'],
    page: true,
    demo: 'dm',
    hidden: false,
    logo: '/brand/cyreax.webp',
    device: 'browser',
    tools: ['nextjs', 'react', 'typescript', 'supabase', 'vercel'],
    flow: [
      {
        img: '/flow/dm-home-v3.webp',
        title: t('Your shop answers', 'محلك بيرد'),
        text: t('A customer asks about a dress and gets the price. When the agent is not sure, a person takes over.', 'عميل بيسأل على فستان وبيوصله السعر. ولو الـ agent مش متأكد، شخص بيكمّل مكانه.'),
      },
      {
        img: '/flow/dm-where-v3.webp',
        title: t('Every channel', 'كل القنوات'),
        text: t('Instagram, Messenger, Facebook, Telegram and the chat on your own website.', 'إنستجرام وماسنجر وفيسبوك وتليجرام والشات اللي على موقعك.'),
      },
      {
        img: '/flow/dm-questions-v3.webp',
        title: t('What it answers', 'بيرد على إيه'),
        text: t('Price, stock, one inbox, and a warning before the 24-hour reply window closes.', 'السعر، والمتاح، وصندوق رسايل واحد، وتنبيه قبل ما مهلة الـ 24 ساعة للرد تخلص.'),
      },
      {
        img: '/flow/dm-flow-v3.webp',
        title: t('Build the flow', 'ارسم المحادثة'),
        text: t('Pick what starts it, write each message, and try it on a phone before publishing.', 'اختار إيه اللي يبدأها، واكتب كل رسالة، وجرّبها على موبايل قبل النشر.'),
      },
      {
        img: '/flow/dm-agent-v3.webp',
        title: t('AI assistant', 'المساعد الذكي'),
        text: t('Choose how it talks and what it knows, then ask it like a customer.', 'اختار أسلوبه والمعلومات اللي يعرفها، واسأله كأنك عميل.'),
      },
      {
        img: '/flow/dm-channels-v3.webp',
        title: t('Connect accounts', 'ربط الحسابات'),
        text: t('Each client connects their own account through a link, so no password reaches the agency.', 'كل عميل بيربط حسابه بنفسه من لينك، فمفيش باسورد بيوصل للوكالة.'),
      },
    ],
    about: t(
      "It replies privately, carries the conversation forward in your brand's tone, and hands it to your team when a human is needed. Instagram, Messenger, Facebook, Telegram and website chat land in one inbox. Built for local brands and creators.",
      'بيرد في الخاص، ويكمّل المحادثة بأسلوب البراند بتاعك، ويسلّمها لفريقك لما يحتاج شخص. إنستجرام وماسنجر وفيسبوك وتليجرام وشات الموقع في صندوق واحد. معمول للبراندات المحلية والكرييتورز.',
    ),
    line: t('Turns social comments into private conversations.', 'بيحوّل الكومنتات لمحادثات خاصة.'),
    tagline: t('A customer comments "price?" at 2 a.m. The answer is already in their DMs.', 'عميل كتب "بكام؟" الساعة 2 بالليل. الرد وصله في الرسايل.'),
    status: t('Live.', 'شغال.'),
    stack: 'Next.js 16, React 19, TypeScript, Supabase Postgres, React Flow, Playwright',
    live: 'https://cyreax-dm.vercel.app',
    repo: 'https://github.com/CultLeaderZiad/cyreax-dm',
    shot: '/flow/dm-home-v3.webp',
    problem: t(
      'When a post works, the comments arrive faster than anyone can answer. Each unanswered "price?" is a customer who asked and left.',
      'لما البوست ينجح، الكومنتات بتيجي أسرع من إن حد يرد. وكل "بكام؟" من غير رد هي عميل سأل ومشي.',
    ),
    features: [
      { h: t('Automations', 'الأتمتة'), p: t('Comment-to-DM and keyword replies.', 'من الكومنت للرسايل، وردود على كلمات معينة.') },
      { h: t('Visual flows', 'الـ flows'), p: t('Each conversation is designed step by step, with no code.', 'كل محادثة بتترسم خطوة بخطوة، من غير كود.') },
      {
        h: t('AI agent', 'الـ AI agent'),
        p: t("It answers from the brand's own knowledge, in its tone, and hands over to a person when needed.", 'بيرد من معلومات البراند وبأسلوبه، ويسلّم لشخص وقت ما يلزم.'),
      },
      { h: t('Unified inbox', 'الـ inbox الموحد'), p: t('Instagram, Messenger, Telegram and web chat in one place.', 'إنستجرام وماسنجر وتليجرام وشات السايت في مكان واحد.') },
      { h: t('Campaigns', 'الحملات'), p: t('Broadcasts and drip sequences.', 'رسايل جماعية ورسايل متتابعة.') },
    ],
    facts: [
      { v: '61', k: t('test files', 'ملف اختبار') },
      { v: '361', k: t('commits', 'commit') },
      { v: '5', k: t('channels: Instagram, Messenger, Facebook, Telegram, website chat', 'قنوات: إنستجرام وماسنجر وفيسبوك وتليجرام وشات الموقع') },
    ],
    decisions: [
      {
        h: t('One workspace per client', 'مساحة عمل لكل عميل'),
        p: t(
          'Agencies run many brands from one login, so data is isolated by workspace and access is set by role.',
          'الوكالات بتدير براندات كتير من حساب واحد، فالبيانات معزولة لكل مساحة والصلاحيات حسب الدور.',
        ),
      },
      {
        h: t('Arabic is not a translation layer', 'العربي مش مجرد ترجمة'),
        p: t(
          'Message bubbles are natively right to left, and prices and SKUs are isolated so mixed text stays readable.',
          'فقاعات الرسايل من اليمين للشمال أصلًا، والأسعار والأكواد معزولة عشان النص المختلط يفضل مقروء.',
        ),
      },
      {
        h: t('Payments that work in Egypt', 'دفع يناسب مصر'),
        p: t(
          'Cards go through a signed Whop webhook. Egyptian customers can pay by InstaPay or wallet, and an admin approves the receipt.',
          'الكروت عن طريق webhook موقّع من Whop. والعميل المصري يقدر يدفع InstaPay أو محفظة، والأدمن يوافق على الإيصال.',
        ),
      },
    ],
    limits: t('The project is derived from open-source DM tooling, credited in the repository licence.', 'المشروع مبني على أدوات DM مفتوحة المصدر، ومذكورة في رخصة الريبو.'),
  },
  {
    id: 'helix',
    title: 'Helix Intelligence',
    color: 'lime',
    uses: ['web', 'backend', 'ai'],
    page: true,
    demo: 'none',
    hidden: false,
    logo: '/brand/helix.svg',
    device: 'browser',
    tools: ['react', 'python', 'fastapi', 'postgresql', 'render'],
    flow: [
      {
        img: '/flow/hx-home-v3.webp',
        title: t('One ad, taken apart', 'الإعلان متفكك'),
        text: t('The opening line, the call to action, the versions and the days it has run, each marked on the ad itself.', 'أول جملة، والزرار، والنسخ، وعدد أيام العرض، كل حاجة متعلّم عليها على الإعلان نفسه.'),
      },
      {
        img: '/flow/hx-discover-v3.webp',
        title: t('Discover', 'البحث'),
        text: t(
          'Search a brand in Arabic or English and get its live Meta ads, with how long each one has run.',
          'ابحث عن براند بالعربي أو الإنجليزي، وهتلاقي إعلاناته على Meta ومدة عرض كل إعلان.',
        ),
      },
      {
        img: '/flow/hx-longest-v3.webp',
        title: t('What keeps running', 'اللي لسه شغال'),
        text: t("A brand's ads side by side over 90 days. The longest bar is the ad they keep paying for.", 'إعلانات البراند جنب بعض على 90 يوم. أطول خط هو الإعلان اللي لسه بيدفعوا فيه.'),
      },
      {
        img: '/flow/hx-features-v3.webp',
        title: t('Search, watch, save, ask', 'ابحث وتابع واحفظ واسأل'),
        text: t('Follow a competitor on a schedule, save ads to a board, and send a client a link that expires.', 'تابع منافسك بمواعيد ثابتة، واحفظ الإعلانات في لوحة، وابعت للعميل لينك ليه مدة.'),
      },
      {
        img: '/flow/hx-ask-v4.webp',
        title: t('Ask Helix', 'اسأل Helix'),
        text: t('An AI assistant that reads your searches, monitors and boards, and never acts without your approval.', 'مساعد ذكاء اصطناعي بيقرا بحثك ومتابعاتك ولوحاتك، وما بيعملش حاجة من غير موافقتك.'),
      },
    ],
    about: t(
      'Search a competitor in Arabic or English. Helix finds the ads they keep paying for in the Meta Ad Library and takes each one apart: the opening line, the call to action, the versions and how long it has run. Then it keeps watching, and shows you what is new, stopped or rewritten.',
      'ابحث عن منافسك بالعربي أو الإنجليزي. Helix بيلاقي الإعلانات اللي لسه بيدفع فيها في مكتبة إعلانات Meta، ويفكك كل إعلان: أول جملة، والزرار، والنسخ، ومدة العرض. وبعدها بيفضل متابع، ويوريك الجديد واللي وقف واللي اتكتب من جديد.',
    ),
    line: t('Shows what your competitors are advertising.', 'بيوريك منافسينك بيعلنوا عن إيه.'),
    tagline: t('See what your competitors are advertising, and learn from it.', 'شوف منافسينك بيعلنوا عن إيه، واتعلم منه.'),
    status: t('In beta. A new account gets 7 days free, with no card.', 'نسخة تجريبية. الحساب الجديد بياخد 7 أيام مجانًا من غير كارت.'),
    stack: 'React 19, Vite, FastAPI, Python workers, PostgreSQL, Alembic',
    live: 'https://helix-intelligence-ai-six.vercel.app',
    repo: 'https://github.com/CultLeaderZiad/helix-intelligence-ai',
    shot: '/shots/helix-v2.webp',
    problem: t(
      'Ad libraries show everything a brand has run, with no hint of what worked. An advertiser rarely pays for a losing ad for three months, so time on air is the useful signal.',
      'مكتبات الإعلانات بتوريك كل حاجة البراند نزّلها من غير ما تقولك إيه اللي نجح. ومحدش بيدفع 3 شهور في إعلان خسران، فمدة العرض هي الإشارة المفيدة.',
    ),
    features: [
      { h: t('Discover', 'البحث'), p: t("Search competitors' Meta ads, then filter and sort the results.", 'ابحث في إعلانات منافسينك على Meta، وبعدها فلتر ورتّب النتايج.') },
      { h: t('Monitors', 'المتابعة'), p: t('Follow a brand daily or weekly and see which ads are new, stopped or rewritten.', 'تابع براند كل يوم أو كل أسبوع، وشوف الجديد واللي وقف واللي اتغيّر.') },
      { h: t('Swipe Files', 'الإعلانات المحفوظة'), p: t('Save ads into boards and share them with a link.', 'احفظ الإعلانات في لوحات وشاركها بلينك.') },
      { h: t('Ask Helix', 'اسأل Helix'), p: t('Ask an AI assistant about your ad research.', 'اسأل مساعد ذكاء اصطناعي عن بحثك في الإعلانات.') },
      { h: t('Teams', 'الفريق'), p: t('Invite teammates to a private workspace.', 'اعزم فريقك على مساحة عمل خاصة.') },
    ],
    facts: [
      { v: '190', k: t('test files', 'ملف اختبار') },
      { v: '461', k: t('commits', 'commit') },
    ],
    decisions: [
      {
        h: t('Searches are durable jobs', 'البحث job مستمر'),
        p: t('A search can outlive the browser tab. It runs in the background and the page reads its progress.', 'البحث ممكن يكمّل بعد ما تقفل التاب. بيشتغل في الخلفية والصفحة بتقرا تقدمه.'),
      },
      {
        h: t('One search, two languages', 'بحث واحد بلغتين'),
        p: t('An Arabic search also runs in English, so a brand that advertises in both is not half missing.', 'البحث بالعربي بيتعمل بالإنجليزي كمان، عشان البراند اللي بيعلن باللغتين ما يضيعش نص إعلاناته.'),
      },
      {
        h: t('Workspaces stay separate', 'كل مساحة لوحدها'),
        p: t("Each workspace's data is kept separate, so one team's research never mixes with another's.", 'بيانات كل مساحة عمل منفصلة، فبحث فريق ما بيختلطش ببحث فريق تاني.'),
      },
    ],
    limits: t('The API runs on a free instance, so the first request after a quiet spell is slow.', 'الـ API على سيرفر مجاني، فأول طلب بعد فترة هدوء بيبقى بطيء.'),
  },
  {
    id: 'sultan',
    title: 'SULTAN',
    color: 'blue',
    uses: ['mobile', 'backend', 'ai'],
    page: true,
    demo: 'none',
    hidden: false,
    logo: '/brand/sultan.webp',
    device: 'phone',
    tools: ['flutter', 'dart', 'firebase', 'googlegemini', 'github'],
    flow: [
      { img: '/flow/sultan-home-v2.webp', dark: '/flow/sultan-home-dark-v2.webp', title: t('Today', 'النهارده'), text: t('How much you can still spend today, with one star for each day of the month.', 'تقدر تصرف كام النهارده، ونجمة لكل يوم في الشهر.') },
      { img: '/flow/sultan-budgets-v2.webp', dark: '/flow/sultan-budgets-dark-v2.webp', title: t('Budgets', 'الميزانية'), text: t('A limit for each category, and a clear warning when one goes over.', 'حد لكل نوع مصروف، وتنبيه واضح لما تعدّيه.') },
      { img: '/flow/sultan-gamiya-v2.webp', dark: '/flow/sultan-gamiya-dark-v2.webp', title: t("Gam'iyas", 'الجمعيات'), text: t('The savings circle, with your turn, your next payment and what you collect.', 'دورك في الجمعية، والقسط الجاي، وهتقبض كام.') },
      { img: '/flow/sultan-zakat-v2.webp', dark: '/flow/sultan-zakat-dark-v2.webp', title: t('Zakat', 'الزكاة'), text: t('Zakat on cash, gold, silver and debts, with the nisab and the lunar year.', 'زكاة الكاش والدهب والفضة والديون، بالنصاب والحول.') },
      { img: '/flow/sultan-invest-v2.webp', dark: '/flow/sultan-invest-dark-v2.webp', title: t('Gold', 'الدهب'), text: t('Gold and investments, valued at the current world price.', 'الدهب والاستثمارات بالسعر العالمي الحالي.') },
      { img: '/flow/sultan-reports-v2.webp', dark: '/flow/sultan-reports-dark-v2.webp', title: t('Reports', 'التقارير'), text: t('Six months of income and spending, and where the money went.', 'دخل ومصاريف 6 شهور، والفلوس راحت فين.') },
    ],
    about: t(
      "Budgets, goals, gam'iyas, gold and zakat in one Arabic-first app. It works without an account, and signing in syncs your records.",
      'ميزانية وأهداف وجمعيات ودهب وزكاة في تطبيق واحد معمول بالعربي الأول. شغال من غير حساب، ولو سجّلت دخولك بياناتك بتتزامن.',
    ),
    line: t('A halal money app, Arabic first.', 'تطبيق فلوس حلال، بالعربي الأول.'),
    tagline: t('How much can I still spend today?', 'أقدر أصرف كام النهارده؟'),
    status: t('Working build, not on the stores yet.', 'التطبيق شغال، ولسه ما نزلش على المتاجر.'),
    stack: 'Flutter, Dart, Riverpod 3, go_router, drift, Firebase, Gemini',
    live: '',
    repo: 'https://github.com/CultLeaderZiad/Sultan',
    shot: '',
    problem: t(
      "Most money apps do not know what a gam'iya is, when zakat is due, or how to handle income you have doubts about. SULTAN starts from those, and opens with one number: what is left for today.",
      'أغلب تطبيقات الفلوس ما تعرفش يعني إيه جمعية، ولا الزكاة بتيجي إمتى، ولا تعمل إيه في دخل فيه شبهة. سلطان بدأ من دول، وأول حاجة بتشوفها رقم واحد: فاضلك كام النهارده.',
    ),
    features: [
      { h: t('Daily allowance', 'مصروف اليوم'), p: t("Worked out from the month's income, budgets and remaining days.", 'محسوب من دخل الشهر والميزانية والأيام الباقية.') },
      { h: t('Zakat and purification', 'الزكاة والتطهير'), p: t('Counts the lunar year, compares with the nisab at live metal prices, and tracks doubtful income to give away.', 'بيحسب الحول، ويقارن بالنصاب بأسعار المعادن الحالية، ويتابع الدخل اللي فيه شبهة عشان تخرّجه.') },
      { h: t('AI advisor', 'مساعد ذكي'), p: t('Signed-in users can ask Gemini about their money.', 'اللي مسجّل دخوله يقدر يسأل Gemini عن فلوسه.') },
      { h: t('Halal guide and prayer times', 'دليل الحلال ومواقيت الصلاة'), p: t('A guide with its sources, and prayer times worked out on the phone.', 'دليل بمصادره، ومواقيت صلاة بتتحسب على الموبايل نفسه.') },
    ],
    facts: [
      { v: '44', k: t('automated tests', 'اختبار تلقائي') },
      { v: '12', k: t('screens', 'شاشة') },
      { v: '2', k: t('languages, light and dark', 'لغة، فاتح وغامق') },
    ],
    decisions: [
      {
        h: t('No decimals hold a balance', 'الرصيد عمره ما يتخزن بكسور'),
        p: t('Money is stored as whole thousandths. Sums cannot drift, and currencies with three decimal places work too.', 'الفلوس متخزنة أرقام صحيحة من ألف. فالجمع ما بيغلطش، والعملات اللي ليها 3 خانات شغالة برضه.'),
      },
      {
        h: t('One store, two homes', 'نفس الشاشات للضيف والمسجّل'),
        p: t('Screens only know a Store interface. Guests use a database on the phone, signed-in users use Firestore, and the screens share the same code.', 'الشاشات بتكلم واجهة واحدة اسمها Store. الضيف بياناته على موبايله، والمسجّل على Firestore، والكود واحد.'),
      },
      {
        h: t('The server checks ownership', 'السيرفر بيتأكد من صاحب البيانات'),
        p: t('Firestore rules limit each record to its owner and check every field. They have their own tests.', 'قواعد Firestore بتخلّي كل سجل لصاحبه بس وبتفحص كل خانة، وليها اختباراتها.'),
      },
    ],
    limits: t(
      'The halal guide needs a scholar’s review before release. Metal prices are world spot prices, without local markup.',
      'دليل الحلال محتاج مراجعة عالم قبل النشر. وأسعار المعادن عالمية، من غير المصنعية وفرق السوق المحلي.',
    ),
  },
];

const bench = [
  {
    name: 'SULTAN',
    what: t('Arabic and English personal finance, with gold holdings and a zakat calculator.', 'إدارة فلوس بالعربي والإنجليزي، فيها الدهب وحاسبة زكاة.'),
    tools: 'Expo, Convex, FastAPI',
    href: 'https://github.com/CultLeaderZiad/SULTAN-App',
    logo: '',
    hidden: true,
  },
  {
    name: 'Training Booking CRM',
    what: t('Scheduling for personal trainers and their clients.', 'حجز وجدولة للمدربين وعملائهم.'),
    tools: 'React, Supabase',
    href: 'https://training-booking-crm.vercel.app',
    logo: '',
    hidden: false,
  },
  {
    name: 'CalSnap',
    what: t('Estimates calories and macros from a photo of a meal.', 'بيقدّر السعرات والماكروز من صورة الأكلة.'),
    tools: 'React, Supabase',
    href: 'https://calorie-app-zms.netlify.app/',
    logo: '',
    hidden: false,
  },
  {
    name: 'GM Lead Extractor',
    what: t('A browser extension that collects business leads from Google Maps.', 'إضافة متصفح بتجمع بيانات البيزنس من خرائط جوجل.'),
    tools: 'JavaScript',
    href: 'https://github.com/CultLeaderZiad/GM-lead-extractor',
    logo: '',
    hidden: false,
  },
];

export const seed = {
  links: { github: 'https://github.com/CultLeaderZiad', linkedin: 'https://www.linkedin.com/in/ziad-sabry-cl/', email: 'cultleaderzoz.dev@gmail.com', whatsapp: '201557242579', cv: '', showCv: false },
  show: { bay: true, work: true, bench: true, stack: true, founder: true, videos: true, blog: true, how: true, education: true, github: true },
  hero: {
    photo: '/brand/ziad.webp',
    role: t('Founder & Builder at Cyreax', 'مؤسس وباني Cyreax'),
    intro: t('SEEK TRUTH THROUGH FUNNY', 'SEEK TRUTH THROUGH FUNNY'),
  },
  skills,
  cases,
  bench,
  // Counted on 22 Dec 2026. Public repositories grow from GitHub by themselves; private ones are updated by hand.
  activity: {
    since: '2026-10-25',
    extra: [
      { name: 'Cyreax Intelligence', logo: '/brand/cyreax-intelligence.webp', url: 'https://cyreax.com', commits: '262' },
      { name: 'Helix Intelligence', logo: '/brand/helix.svg', url: 'https://github.com/CultLeaderZiad/helix-intelligence-ai', commits: '165' },
      { name: 'Cyreax DM', logo: '/brand/cyreax.webp', url: 'https://github.com/CultLeaderZiad/cyreax-dm', commits: '35' },
      { name: 'MAXX', logo: '/brand/maxx.webp', url: 'https://github.com/CultLeaderZiad/MAXX_App', commits: '18' },
      { name: 'SULTAN', logo: '/brand/sultan.webp', url: 'https://github.com/CultLeaderZiad/Sultan', commits: '15' },
    ],
  },
  education: {
    logo: '/edu/fue.webp',
    school: t('Future University in Egypt', 'جامعة المستقبل'),
    heading: t('Graduated from Future University in Egypt', 'خريج جامعة المستقبل'),
    degree: t("Bachelor's degree in Computer Science, graduated in 2026", 'بكالوريوس علوم حاسب، دفعة 2026'),
    project: t('Smart eCommerce, our graduation project', 'Smart eCommerce، مشروع التخرج بتاعنا'),
    lead: t("One product image shouldn't require an entire marketing team.", 'صورة منتج واحدة مش محتاجة فريق تسويق كامل.'),
    text: t(
      'I built its AI content system. Give it a product image and a simple prompt, such as "a man using these headphones in a modern office", and it returns a finished marketing asset.',
      'بنيت نظام المحتوى بالذكاء الاصطناعي اللي جواه. تديله صورة منتج وجملة بسيطة، زي "راجل بيستخدم السماعة دي في مكتب مودرن"، ويرجّعلك مادة تسويقية جاهزة.',
    ),
    steps: [
      { text: t('Cleans and enhances the product image', 'بينضّف صورة المنتج ويحسّنها') },
      { text: t('Places it naturally inside the scene you asked for', 'بيحطه بشكل طبيعي جوه المشهد اللي طلبته') },
      { text: t('Generates a realistic person using it, and keeps the product consistent', 'بيولّد شخص واقعي بيستخدمه، ويحافظ على شكل المنتج') },
      { text: t('Produces a UGC-style image and an 8-second video for social media', 'بيطلّع صورة بأسلوب UGC وفيديو 8 ثواني للسوشيال ميديا') },
    ],
    tools: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'Gemini + Veo 3', icon: 'googlegemini' },
      { name: 'Google Cloud', icon: 'googlecloud' },
      { name: 'Postman API', icon: 'postman' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
    ],
    post: 'https://www.linkedin.com/posts/ziad-sabry-cl_artificialintelligence-generativeai-automation-ugcPost-7478145339343147008-nesU/',
    videos: [
      { title: t('Xbox Series X', 'Xbox Series X'), url: 'https://drive.google.com/file/d/1V7bnsYlEtzueuctAsj-aNeGNPH34DVuB/view', cover: '/edu/xbox.webp' },
      { title: t('Under Armour running shoes', 'كوتشي جري Under Armour'), url: 'https://drive.google.com/file/d/1mwPIao-8vRJrnAQ9xbhOcjOML_56Tjsa/view', cover: '/edu/under-armour.webp' },
      { title: t('Project Hail Mary by Andy Weir', 'كتاب Project Hail Mary'), url: 'https://drive.google.com/file/d/1q7VpW7vj77NbGIDcjScLI8IRwio618j0/view', cover: '/edu/hail-mary.webp' },
      { title: t('MacBook Pro 14 M3 Pro', 'MacBook Pro 14 M3 Pro'), url: 'https://drive.google.com/file/d/1L91p8Lwe8Kj1jGppfx3XmMrDpLVNOFdU/view', cover: '/edu/macbook.webp' },
    ],
  },
  stack: [
    {
      name: t('Languages', 'لغات'),
      items: [
        ['PHP', 'php'],
        ['Python', 'python'],
        ['TypeScript', 'typescript'],
        ['JavaScript', 'javascript'],
        ['Dart', 'dart'],
        ['Java', 'java'],
        ['C++', 'cplusplus'],
      ],
    },
    {
      name: t('Apps and web', 'موبايل وويب'),
      items: [
        ['Flutter', 'flutter'],
        ['Expo', 'expo'],
        ['React', 'react'],
        ['Next.js', 'nextjs'],
        ['Tailwind CSS', 'tailwindcss'],
        ['Arduino', 'arduino'],
      ],
    },
    {
      name: t('Backend and data', 'باك إند وبيانات'),
      items: [
        ['Laravel', 'laravel'],
        ['FastAPI', 'fastapi'],
        ['Supabase', 'supabase'],
        ['PostgreSQL', 'postgresql'],
        ['Firebase', 'firebase'],
        ['MySQL', 'mysql'],
        ['Google Cloud', 'googlecloud'],
      ],
    },
    {
      name: t('AI and automation', 'ذكاء اصطناعي وأتمتة'),
      items: [
        ['n8n', 'n8n'],
        ['Claude', 'claude'],
        ['Gemini', 'googlegemini'],
        ['Groq', 'groq'],
        ['OpenRouter', 'openrouter'],
        ['ElevenLabs', 'elevenlabs'],
        ['Vapi', ''],
      ],
    },
    {
      name: t('Shipping', 'نشر وتشغيل'),
      items: [
        ['Git', 'git'],
        ['GitHub', 'github'],
        ['Docker', 'docker'],
        ['Vercel', 'vercel'],
        ['Netlify', 'netlify'],
        ['Render', 'render'],
        ['Railway', 'railway'],
        ['Cloudflare', 'cloudflare'],
        ['Hostinger', 'hostinger'],
        ['Postman', 'postman'],
      ],
    },
  ].map((g) => ({ name: g.name, hidden: false, items: g.items.map(([name, icon]) => ({ name, icon })) })),
  founder: {
    logo: '/brand/cyreax-wordmark.webp',
    bot: true,
    says: [
      { text: t('Ziad founded Cyreax.', 'زياد أسس Cyreax.') },
      { text: t("I'm Marv. I work inside Cyreax Intelligence.", 'أنا Marv، بشتغل جوه Cyreax Intelligence.') },
      { text: t('Ask me for clients, a funnel or a video.', 'اطلب مني عملاء أو funnel أو فيديو.') },
    ],
    play: [
      { text: t('Pick me up!', 'شيلني!') },
      { text: t('What are we building today?', 'هنبني إيه النهارده؟') },
      { text: t('Throw me. I land on my feet.', 'ارميني، بقع واقف.') },
      { text: t('I find clients too, you know.', 'على فكرة، بجيب عملاء كمان.') },
    ],
    heading: t('I run Cyreax.', 'أنا اللي بدير Cyreax.'),
    text: t(
      'I founded Cyreax. I built Cyreax Intelligence and Cyreax DM under it, and client work comes through it too.',
      'أسست Cyreax، وبنيت تحتها Cyreax Intelligence و Cyreax DM، وشغل العملاء بيجي من خلالها كمان.',
    ),
    updates: [
      {
        title: t('Cyreax Intelligence is live', 'Cyreax Intelligence اشتغل'),
        text: t('Market research, clean leads, ad images and video, paid per use.', 'أبحاث سوق وعملاء محتملين وصور وفيديو إعلانات، بتدفع على قد استخدامك.'),
        logo: '/brand/cyreax-intelligence.webp',
        url: 'https://cyreax.com',
        date: '',
        hidden: false,
      },
      {
        title: t('Cyreax DM reached version 2', 'Cyreax DM وصل النسخة التانية'),
        text: t('Comment-to-DM funnels for Instagram, Facebook and Telegram.', 'من الكومنت للرسالة على إنستجرام وفيسبوك وتليجرام.'),
        logo: '/brand/cyreax.webp',
        url: 'https://cyreax-dm.vercel.app',
        date: '',
        hidden: false,
      },
    ],
  },
  videos: [],
  posts: [],
  how: {
    heading: t('I build with coding agents, and I check their work.', 'ببني بمساعدة coding agents، وبراجع شغلهم.'),
    text: t(
      'Agents write a lot of the code in these repositories, and the commit history says so. My part is deciding what gets built, writing the contract it has to meet, and refusing it when it does not.\n\nThat is why each project carries its own design rules, API contracts and tests. On 22 December 2026 the three open products held 256 test files across 876 commits.',
      'الـ agents بتكتب جزء كبير من كود الريبوهات دي، وتاريخ الـ commits بيقول كده. دوري إني أقرر إيه اللي يتبني، وأكتب العقد اللي لازم يلتزم بيه، وأرفضه لو ما التزمش.\n\nعشان كده كل مشروع معاه قواعد تصميم وعقود API واختبارات. يوم 22 ديسمبر 2026 كان في المنتجات التلاتة المفتوحة 256 ملف اختبار على 876 commit.',
    ),
  },
  contact: {
    quick: t('Hi Ziad, I came from your portfolio. I have a question about ', 'أهلًا زياد، جيت من البورتفوليو بتاعك وعندي سؤال عن '),
    heading: t("Let's build something together.", 'تعالى نبني حاجة سوا.'),
    text: t(
      'Bring a product, a partnership or a client project. Tell me what you want to exist, and we start from there.',
      'عندك منتج أو شراكة أو مشروع لعميل؟ قولّي عايز إيه يبقى موجود، ونبدأ من هناك.',
    ),
  },
};

export const ui = {
  work: t('Work', 'الشغل'),
  how: t('How I build', 'ببني إزاي'),
  contact: t('Contact', 'تواصل'),
  both: t('Both', 'الاتنين'),
  light: t('Light', 'فاتح'),
  dark: t('Dark', 'غامق'),
  see: t('See the work', 'شوف الشغل'),
  cv: t('View CV', 'شوف الـ CV'),
  bayHint: t('Pick a product to see what went into it.', 'اختار منتج تشوف اتبنى من إيه.'),
  skills: t('What I build', 'ببني إيه'),
  products: t('Products', 'المنتجات'),
  read: t('Read the case study', 'اقرا دراسة الحالة'),
  live: t('Open live site', 'افتح السايت'),
  code: t('View code', 'شوف الكود'),
  priv: t('Private repository', 'ريبو خاص'),
  also: t('Also built', 'مشاريع تانية'),
  problem: t('The problem', 'المشكلة'),
  features: t('What it does', 'بيعمل إيه'),
  decisions: t('What I decided', 'قررت إيه'),
  limits: t('What is not finished', 'إيه اللي لسه'),
  status: t('Status', 'الحالة'),
  stack: t('Built with', 'مبني بـ'),
  next: t('Next case', 'الحالة الجاية'),
  back: t('All work', 'كل الشغل'),
};

/** What visitors may see. Hidden entries and the CV address never leave the server. */
export const publicSite = (s) => ({
  ...s,
  links: { ...s.links, cv: s.links.showCv && s.links.cv ? '/cv' : '' },
  cases: s.show.work || s.show.bay ? s.cases.filter((c) => !c.hidden) : [],
  bench: s.show.bench ? s.bench.filter((x) => !x.hidden) : [],
  stack: s.show.stack ? s.stack.filter((x) => !x.hidden) : [],
  founder: { ...s.founder, updates: s.show.founder ? s.founder.updates.filter((x) => !x.hidden) : [] },
  videos: s.show.videos ? s.videos.filter((x) => !x.hidden && x.url) : [],
  posts: s.show.blog ? s.posts.filter((x) => x.published) : [],
});
