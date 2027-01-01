import { useEffect, useState } from "react";

// ─── Palette: deep plum, soft lavender, and a quiet aqua glow ───
const C = {
  paper: "#13111A",
  paperDeep: "#201C28",
  paperMuted: "#C9C1D3",
  ink: "#F5F1FA",
  inkRGB: "245,241,250",
  inkSoft: "#B8B0C2",
  teal: "#B9A1E8",
  tealRGB: "185,161,232",
  tealSoft: "#2A2435",
  brass: "#8E7AAF",
  gilt: "#F0E7FF",
};

// ─── Images — served from /public ───
// PUBLIC_URL keeps these correct wherever the site is mounted: "" in dev,
// "." on GitHub Pages under /homepage/. Absolute "/x.jpg" paths 404 on a subpath.
const BASE = process.env.PUBLIC_URL || "";
const IMG = {
  profile: `${BASE}/profile-picture.jpg`,
  sharif: `${BASE}/sharif.svg`,
  sampad: `${BASE}/sampad.svg`,
  weblite: `${BASE}/weblite.svg`,
  sahab: `${BASE}/sahab.jpeg`,
  hardwar: `${BASE}/hardwar2.jpg`,
  gamein: `${BASE}/gamein.jpeg`,
  datadays: `${BASE}/datadays.jpeg`,
  loc: `${BASE}/loc.jpeg`,
  wss: `${BASE}/wss.jpg`,
  aic: `${BASE}/aic.jpg`,
  rhythmo: `${BASE}/rhythmo-feature.png`,
};


// ─── Content — English and Persian side by side ───
const DICT = {
  en: {
    dir: "ltr",
    nav: { education: "Education", work: "Work", apps: "Apps", prints: "Prints", contact: "Contact" },
    greeting: "Hello —",
    name: "Mohammad Hossein",
    lastName: "Dolatabadi",
    tagline:
      "Backend developer at Sahab · Computer engineering at Sharif University of Technology. I build for the web — back to front.",
    explore: "Explore apps",
    appsTitle: "Applications",
    appsPlatform: "Android · Web",
    appsDesc: "A private cloud music player for your personal library. Keep your files at original quality and listen across Android and the web.",
    appAction: "Open Rhythmo",
    appsDetails: "View app projects",
    layehName: "Layeh",
    layehStatus: "MVP",
    layehDesc: "A web MVP for quoting FDM 3D-print jobs from STL files using real slicer output.",
    printsTitle: "3D-printed pieces",
    printsIntro: "A selection of objects I design, print, and offer for sale will appear here soon.",
    skillsTitle: "Interests & skills",
    contactTitle: "Want to build something?",
    contactAccent: "Say hello.",
    copyright: "© Mohammad Hossein Dolatabadi — mhdolatabadi.ir",
    toggle: "فارسی",
    sections: [
      {
        id: "education",
        title: "Education",
        cards: [
          {
            title: "Sharif University of Technology",
            duration: "2019 — now",
            desc: "Bachelor's in computer engineering at Sharif University of Technology.",
            link: "https://en.sharif.edu/",
            picture: IMG.sharif,
          },
          {
            title: "Shahid Babaee Highschool",
            duration: "2016 — 2019",
            desc: "Studied Math and Physics at Shahid Babaee highschool (Sampad), Qazvin province.",
            link: "https://en.wikipedia.org/wiki/Shahid_Babaee_High_School_(Qazvin_Sampad)",
            picture: IMG.sampad,
          },
        ],
      },
      {
        id: "work",
        title: "Work experience",
        cards: [
          {
            title: "Sahab",
            duration: "2023 — now",
            desc: "Part-time backend developer. Sahab provides data-oriented solutions for organizations — creating transformation wherever there is data and the desire to use it.",
            link: "https://sahab.ir",
            picture: IMG.sahab,
          },
          {
            title: "Weblite",
            duration: "2020 — 2023",
            desc: "Part-time full-stack developer. Weblite is a platform providing educational tools for students, where you can easily publish your web app using its kind API.",
            link: "https://weblite.me",
            picture: IMG.weblite,
          },
        ],
      },
      {
        id: "student-works",
        title: "Student works",
        cards: [
          {
            title: "Hardwar",
            duration: "2023",
            desc: "Front-end developer of the event website — a hardware-knowledge event for bachelor students.",
            picture: IMG.hardwar,
          },
          {
            title: "Gamein",
            duration: "2022",
            desc: "Front-end developer of the game client — Iran's first industrial-engineering challenge, held annually by Sharif students.",
            picture: IMG.gamein,
          },
          {
            title: "Data Days",
            duration: "2022",
            desc: "Front-end developer of the website — the CE department's first data science competition.",
            picture: IMG.datadays,
          },
          {
            title: "League of Coders",
            duration: "2022",
            desc: "The only front-end developer of the website — an event on Java, hardware, blockchain, and ML for CS/CE students.",
            link: "https://locsharif.com",
            picture: IMG.loc,
          },
          {
            title: "Winter Seminar Series",
            duration: "2022",
            desc: "Front-end developer of the 7th WSS website — scientific seminars gathering successful Iranians in computer science worldwide.",
            link: "https://wss.ce.sharif.edu/",
            picture: IMG.wss,
          },
          {
            title: "AI Challenge",
            duration: "2021",
            desc: "Member of the graphic team at AIChallenge 2021 — Sharif's programming competition for AI enthusiasts.",
            picture: IMG.aic,
          },
        ],
      },
    ],
    skills: [
      {
        title: "Technical skills",
        desc: "Experienced in web development, both back-end and front-end — with JavaScript frameworks like Vue.js, React.js, Node.js and Nest.js. Familiar with clean code, OOP, functional programming and design patterns.",
      },
      {
        title: "Programming",
        desc: "Time flies when I'm programming — few other activities feel the same, and sometimes I code just for fun. I've written C, Java and Python along the way.",
      },
      {
        title: "Linux",
        desc: "“A computer is like air conditioning, it becomes useless if you open Windows.” — working with Linux since 2020: resource-friendly, safe, and programming in it is simply fun.",
      },
    ],
  },

  fa: {
    dir: "rtl",
    nav: { education: "تحصیلات", work: "سوابق کاری", apps: "اپلیکیشن‌ها", prints: "چاپ سه‌بعدی", contact: "تماس" },
    greeting: "سلام —",
    name: "محمدحسین",
    lastName: "دولت‌آبادی",
    tagline:
      "توسعه‌دهنده‌ی بک‌اند در سحاب · مهندسی کامپیوتر دانشگاه صنعتی شریف. برای وب می‌سازم — از بک‌اند تا فرانت.",
    explore: "اپلیکیشن‌ها را ببینید",
    appsTitle: "اپلیکیشن‌هایی که ساخته‌ام",
    appsPlatform: "اندروید · وب",
    appsDesc: "پخش‌کنندهٔ موسیقی ابری شخصی؛ کتابخانه‌ات را با کیفیت اصلی نگه دار و از اندروید یا وب به آن گوش کن.",
    appAction: "رفتن به ریتمو",
    appsDetails: "دیدن پروژه‌ها",
    layehName: "لایه",
    layehStatus: "نسخهٔ MVP",
    layehDesc: "پروژهٔ سفارش و قیمت‌گذاری پرینت FDM که برای برآورد، از خروجی اسلایسر واقعی فایل STL استفاده می‌کند.",
    printsTitle: "چاپ‌های سه‌بعدی",
    printsIntro: "منتخبی از چیزهایی که طراحی و با پرینتر سه‌بعدی چاپ می‌کنم و برای فروش می‌گذارم، به‌زودی اینجا قرار می‌گیرد.",
    skillsTitle: "علاقه‌مندی‌ها و مهارت‌ها",
    contactTitle: "دنبال ساختن چیزی هستید؟",
    contactAccent: "سلام کنید.",
    copyright: "© محمدحسین دولت‌آبادی — mhdolatabadi.ir",
    toggle: "English",
    sections: [
      {
        id: "education",
        title: "تحصیلات",
        cards: [
          {
            title: "دانشگاه صنعتی شریف",
            duration: "۱۳۹۸ — اکنون",
            desc: "کارشناسی مهندسی کامپیوتر در دانشگاه صنعتی شریف.",
            link: "https://en.sharif.edu/",
            picture: IMG.sharif,
          },
          {
            title: "دبیرستان شهید بابایی",
            duration: "۱۳۹۵ — ۱۳۹۸",
            desc: "رشته‌ی ریاضی و فیزیک در دبیرستان شهید بابایی (سمپاد)، استان قزوین.",
            link: "https://en.wikipedia.org/wiki/Shahid_Babaee_High_School_(Qazvin_Sampad)",
            picture: IMG.sampad,
          },
        ],
      },
      {
        id: "work",
        title: "سوابق کاری",
        cards: [
          {
            title: "سحاب",
            duration: "۱۴۰۲ — اکنون",
            desc: "توسعه‌دهنده‌ی پاره‌وقت بک‌اند. سحاب با تکیه بر تخصص داده‌محور، راهکارهایی برای نیازهای داده‌ای سازمان‌ها فراهم می‌کند — هرجا داده هست و اشتیاق به استفاده از آن.",
            link: "https://sahab.ir",
            picture: IMG.sahab,
          },
          {
            title: "وب‌لایت",
            duration: "۱۳۹۹ — ۱۴۰۲",
            desc: "توسعه‌دهنده‌ی پاره‌وقت فول‌استک. وب‌لایت پلتفرمی است که ابزارهای آموزشی برای دانش‌آموزان فراهم می‌کند و می‌توانید وب‌اپ خود را با API ساده‌اش منتشر کنید.",
            link: "https://weblite.me",
            picture: IMG.weblite,
          },
        ],
      },
      {
        id: "student-works",
        title: "کارهای دانشجویی",
        cards: [
          {
            title: "هاروار",
            duration: "۱۴۰۲",
            desc: "توسعه‌دهنده‌ی فرانت‌اند وب‌سایت رویداد — رویدادی کوچک بر پایه‌ی دانش سخت‌افزار برای دانشجویان کارشناسی.",
            picture: IMG.hardwar,
          },
          {
            title: "گیمین",
            duration: "۱۴۰۱",
            desc: "توسعه‌دهنده‌ی فرانت‌اند کلاینت بازی — نخستین چالش مهندسی صنایع ایران که سالانه توسط دانشجویان شریف برگزار می‌شود.",
            picture: IMG.gamein,
          },
          {
            title: "دیتا دیز",
            duration: "۱۴۰۱",
            desc: "توسعه‌دهنده‌ی فرانت‌اند وب‌سایت — نخستین مسابقه‌ی علم داده‌ی دانشکده‌ی مهندسی کامپیوتر.",
            picture: IMG.datadays,
          },
          {
            title: "لیگ برنامه‌نویسان",
            duration: "۱۴۰۱",
            desc: "تنها توسعه‌دهنده‌ی فرانت‌اند وب‌سایت — رویدادی برای آشنایی با جاوا، سخت‌افزار، بلاک‌چین و یادگیری ماشین.",
            link: "https://locsharif.com",
            picture: IMG.loc,
          },
          {
            title: "سمینارهای زمستانی",
            duration: "۱۴۰۱",
            desc: "توسعه‌دهنده‌ی فرانت‌اند وب‌سایت هفتمین WSS — سمینارهای علمی با حضور ایرانیان موفق حوزه‌ی علوم کامپیوتر از سراسر دنیا.",
            link: "https://wss.ce.sharif.edu/",
            picture: IMG.wss,
          },
          {
            title: "مسابقه‌ی هوش مصنوعی",
            duration: "۱۴۰۰",
            desc: "عضو تیم گرافیک در AIChallenge 2021 — مسابقه‌ی برنامه‌نویسی شریف برای علاقه‌مندان هوش مصنوعی.",
            picture: IMG.aic,
          },
        ],
      },
    ],
    skills: [
      {
        title: "مهارت‌های فنی",
        desc: "باتجربه در توسعه‌ی وب، هم بک‌اند و هم فرانت‌اند — با فریم‌ورک‌های جاوااسکریپت مثل Vue.js، React.js، Node.js و Nest.js. آشنا با کد تمیز، برنامه‌نویسی شیءگرا و تابعی، و الگوهای طراحی.",
      },
      {
        title: "برنامه‌نویسی",
        desc: "وقت که برنامه‌نویسی می‌کنم زود می‌گذرد — کمتر کاری چنین حسی دارد، و گاهی فقط برای تفریح کد می‌زنم. در این مسیر با C، جاوا و پایتون هم کد نوشته‌ام.",
      },
      {
        title: "لینوکس",
        desc: "«کامپیوتر مثل کولر است؛ اگر پنجره را باز کنی بی‌فایده می‌شود.» — از ۱۳۹۹ با لینوکس کار می‌کنم: کم‌مصرف، امن، و برنامه‌نویسی در آن واقعاً لذت‌بخش است.",
      },
    ],
  },
};

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/mhdolatabadi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mhdolatabadi" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/12337783/mohammadhossein-dolatabadi" },
  { label: "Twitter", href: "https://twitter.com/mhdolatabadi" },
  { label: "Telegram", href: "https://telegram.me/mhdolatabadi" },
  { label: "Instagram", href: "https://instagram.com/mhdolatabadi" },
];

const EMAIL = "m.h.dolatabadi.a@gmail.com";

export default function Homepage({ lang: externalLang, setLang: externalSetLang } = {}) {
  const [localLang, setLocalLang] = useState("en");
  const lang = externalLang ?? localLang;
  const setLang = externalSetLang ?? setLocalLang;
  const t = DICT[lang];
  const rtl = t.dir === "rtl";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  const pad = "clamp(22px, 7vw, 104px)";
  const bodyFont = rtl ? "'Vazirmatn', system-ui, sans-serif" : "'Inter', system-ui, sans-serif";
  const displayFont = rtl ? "'Vazirmatn', sans-serif" : "'Inter', system-ui, sans-serif";

  return (
    <div className="site-shell" dir={t.dir} style={{ fontFamily: bodyFont }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Vazirmatn:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; background: ${C.paper}; }
        body { margin: 0; background: ${C.paper}; }
        ::selection { background: ${C.teal}; color: ${C.paper}; }
        .site-shell { min-height: 100vh; color: ${C.ink}; overflow: hidden; background: radial-gradient(ellipse at 50% -20%, #282134 0%, ${C.paper} 54%); }
        .nav { width: min(1280px, 100%); margin: 0 auto; padding: 28px ${pad}; display:flex; align-items:center; justify-content:space-between; gap:24px; }
        .brand { color:${C.ink}; text-decoration:none; font-size:17px; font-weight:800; letter-spacing:.04em; }
        .nav-links { display:flex; align-items:center; justify-content:flex-end; flex-wrap:wrap; gap:clamp(12px,2.2vw,26px); }
        .navlink { color:${C.inkSoft}; text-decoration:none; font-size:13px; transition:color .2s; }
        .navlink:hover { color:${C.ink}; }
        .langbtn { border:1px solid rgba(240,231,255,.25); background:rgba(255,255,255,.035); color:${C.gilt}; border-radius:999px; padding:9px 16px; cursor:pointer; font-family:inherit; font-size:13px; font-weight:500; transition:background .2s,border .2s; }
        .langbtn:hover { background:rgba(240,231,255,.1); border-color:rgba(240,231,255,.55); }
        a:focus-visible, button:focus-visible { outline:2px solid ${C.gilt}; outline-offset:4px; border-radius:5px; }
        .hero { width:min(1280px,100%); min-height:min(680px, calc(100svh - 72px)); margin:0 auto; padding:12px ${pad} 64px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; }
        .hero-copy { position:relative; z-index:1; order:2; display:flex; flex-direction:column; align-items:center; }
        .eyebrow { color:${C.teal}; font-size:14px; letter-spacing:.12em; margin:0 0 22px; }
        .hero h1 { font-family:${displayFont}; font-size:clamp(3.2rem,6.6vw,5.2rem); line-height:1.08; letter-spacing:-.055em; font-weight:700; margin:0; max-width:none; }
        [dir="rtl"] .hero h1 { letter-spacing:0; line-height:1.2; }
        .hero h1 span { color:${C.teal}; }
        .tagline { color:${C.inkSoft}; font-size:clamp(1rem,1.5vw,1.2rem); line-height:1.9; max-width:650px; margin:22px 0 0; }
        .hero-actions { display:flex; align-items:center; justify-content:center; gap:22px; flex-wrap:wrap; margin-top:30px; }
        .primary-cta { min-height:50px; display:inline-flex; align-items:center; justify-content:center; padding:0 25px; border-radius:999px; color:${C.paper}; background:${C.gilt}; color:#211A2B; font-size:14px; font-weight:600; text-decoration:none; transition:transform .2s,box-shadow .2s; }
        .primary-cta:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(185,161,232,.23); }
        .text-cta { color:${C.inkSoft}; text-decoration:none; font-size:14px; padding:12px 0; }
        .text-cta:hover { color:${C.ink}; }
        .portrait-stage { min-height:285px; order:1; position:relative; display:grid; place-items:center; isolation:isolate; }
        .portrait-glow { position:absolute; width:min(30vw,360px); aspect-ratio:1; border-radius:50%; z-index:-1; background:radial-gradient(circle at 34% 30%,rgba(226,215,255,.92),rgba(145,123,200,.55) 30%,rgba(96,149,169,.35) 52%,rgba(24,20,34,0) 72%); filter:blur(16px); animation:float 7s ease-in-out infinite; }
        .portrait-halo { position:absolute; width:min(32vw,390px); aspect-ratio:1; border:1px solid rgba(234,224,255,.2); border-radius:50%; box-shadow:inset 0 0 42px rgba(186,163,231,.1),0 0 60px rgba(137,118,184,.08); }
        .portrait-halo::before,.portrait-halo::after { content:""; position:absolute; inset:9%; border:1px solid rgba(234,224,255,.11); border-radius:50%; }
        .portrait-halo::after { inset:19%; border-color:rgba(160,218,222,.13); }
        .portrait { width:clamp(220px,24vw,300px); aspect-ratio:1; border-radius:50%; object-fit:cover; object-position:center 37%; border:1px solid rgba(255,255,255,.5); box-shadow:0 24px 90px rgba(0,0,0,.32),0 0 55px rgba(172,151,221,.19); }
        @keyframes float { 0%,100% { transform:translateY(0) scale(1); } 50% { transform:translateY(-11px) scale(1.025); } }
        .reveal { opacity:0; transform:translateY(16px); transition:opacity .65s ease,transform .65s ease; }
        .reveal.in { opacity:1; transform:none; }
        .content { width:min(1120px,100%); margin:0 auto; padding:18px ${pad} 106px; }
        .section { padding:70px 0 8px; scroll-margin-top:28px; }
        .section-title { display:flex; align-items:center; gap:16px; margin:0 0 22px; color:${C.ink}; font:600 16px ${displayFont}; letter-spacing:.12em; text-transform:uppercase; }
        [dir="rtl"] .section-title { letter-spacing:0; }
        .section-title::after { content:""; height:1px; flex:1; background:linear-gradient(90deg,rgba(185,161,232,.45),rgba(185,161,232,0)); }
        [dir="rtl"] .section-title::after { background:linear-gradient(270deg,rgba(185,161,232,.45),rgba(185,161,232,0)); }
        .ledger { list-style:none; margin:0; padding:0; }
        .ledger-link { display:block; padding:22px 18px; margin:0 -18px; border-bottom:1px solid rgba(240,231,255,.09); border-radius:14px; color:inherit; text-decoration:none; transition:background .2s,transform .2s; }
        .ledger-link:hover,.ledger-link:focus-visible { background:rgba(255,255,255,.045); transform:translateX(3px); }
        [dir="rtl"] .ledger-link:hover,[dir="rtl"] .ledger-link:focus-visible { transform:translateX(-3px); }
        .ledger-head { display:flex; align-items:center; gap:14px; }
        .ledger-title { flex:1; min-width:0; margin:0; font:600 17px ${displayFont}; }
        .ledger-duration { color:${C.teal}; font-size:13px; white-space:nowrap; }
        .ledger-logo { width:38px; height:38px; padding:3px; border-radius:10px; object-fit:cover; background:#fff; flex-shrink:0; }
        .ledger-desc { color:${C.inkSoft}; font-size:14.5px; line-height:${rtl ? 1.95 : 1.8}; max-width:70ch; margin:11px 0 0 52px; }
        [dir="rtl"] .ledger-desc { margin:11px 52px 0 0; }
        .skills-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
        .app-card { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,.92fr); overflow:hidden; border:1px solid rgba(240,231,255,.1); border-radius:20px; background:linear-gradient(135deg,rgba(255,255,255,.05),rgba(255,255,255,.012)); }
        .app-cover { width:100%; height:100%; min-height:220px; object-fit:cover; }
        .app-copy { padding:clamp(22px,4vw,42px); display:flex; flex-direction:column; align-items:flex-start; justify-content:center; }
        .app-platform { color:${C.teal}; font-size:12px; letter-spacing:.12em; margin:0 0 12px; }
        .app-copy h3 { font:700 clamp(1.7rem,3vw,2.5rem) ${displayFont}; margin:0; }
        .app-copy p:not(.app-platform) { color:${C.inkSoft}; font-size:14.5px; line-height:1.85; max-width:42ch; margin:14px 0 22px; }
        .app-cta { color:${C.gilt}; text-decoration:none; font-size:14px; font-weight:600; padding:10px 0; border-bottom:1px solid rgba(240,231,255,.3); }
        .prints-empty { min-height:180px; padding:clamp(24px,5vw,48px); display:flex; flex-direction:column; justify-content:center; border:1px dashed rgba(240,231,255,.18); border-radius:18px; background:rgba(255,255,255,.018); }
        .prints-mark { width:38px; height:38px; display:grid; place-items:center; border:1px solid rgba(185,161,232,.4); border-radius:50%; color:${C.teal}; font-size:22px; margin-bottom:18px; }
        .prints-empty p { max-width:58ch; color:${C.inkSoft}; font-size:14.5px; line-height:1.8; margin:0; }
        .app-preview { display:flex; align-items:center; gap:20px; padding:16px; border:1px solid rgba(240,231,255,.1); border-radius:18px; color:${C.ink}; text-decoration:none; background:linear-gradient(135deg,rgba(255,255,255,.05),rgba(255,255,255,.012)); transition:background .2s,transform .2s; }
        .app-preview + .app-preview { margin-top:12px; }
        .app-preview:hover { transform:translateY(-2px); background:rgba(255,255,255,.06); }
        .app-preview-logo { width:160px; aspect-ratio:2.05/1; object-fit:cover; border-radius:12px; }
        .app-preview > span:nth-child(2) { flex:1; min-width:0; }
        .app-preview strong,.app-preview small { display:block; }
        .app-preview strong { font-size:17px; }
        .app-preview small { margin-top:5px; color:${C.inkSoft}; line-height:1.6; font-size:13px; }
        .preview-link { color:${C.gilt}; font-size:13px; white-space:nowrap; }
        .print-preview .prints-mark { flex:0 0 38px; margin:0; }
        .layeh-mark { width:38px; height:38px; display:grid; place-items:center; flex:0 0 38px; border-radius:12px; background:#2a2435; color:${C.teal}; font-size:20px; font-weight:700; }
        .skill { padding:22px 20px; border:1px solid rgba(240,231,255,.1); border-radius:16px; background:linear-gradient(145deg,rgba(255,255,255,.045),rgba(255,255,255,.012)); }
        .skill h3 { margin:0 0 12px; font:600 16px ${displayFont}; }
        .skill p { color:${C.inkSoft}; font-size:14px; line-height:${rtl ? 1.95 : 1.8}; margin:0; }
        .contact { width:min(1120px,100%); margin:0 auto; padding:32px ${pad} 44px; border-top:1px solid rgba(240,231,255,.1); }
        .contact h2 { font:600 clamp(1.7rem,4vw,3.2rem) ${displayFont}; line-height:1.3; max-width:700px; margin:0; }
        .contact h2 span { color:${C.teal}; }
        .email { display:inline-block; color:${C.gilt}; text-decoration:none; margin-top:18px; padding:10px 0; border-bottom:1px solid rgba(240,231,255,.25); }
        .socials { display:flex; flex-wrap:wrap; gap:20px; margin-top:30px; }
        .copyright { color:${C.inkSoft}; font-size:12px; margin:44px 0 0; }
        @media (max-width:760px) {
          .nav { padding-top:22px; }
          .nav-links { gap:14px; }
          .app-preview { flex-wrap:wrap; gap:14px; }
          .app-preview-logo { width:115px; }
          .preview-link { margin-inline-start:auto; }
          .hero { min-height:auto; padding-top:32px; padding-bottom:32px; }
          .portrait-stage { min-height:270px; }
          .portrait-glow { width:min(70vw,320px); }
          .portrait-halo { width:min(76vw,350px); }
          .portrait { width:min(62vw,300px); }
          .hero h1 { max-width:none; font-size:clamp(2.6rem,9.5vw,4.3rem); }
          .skills-grid { grid-template-columns:1fr; }
          .section { padding-top:54px; }
          .ledger-desc { margin-left:0; }
          [dir="rtl"] .ledger-desc { margin-right:0; }
        }
        @media (max-width:480px) {
          .nav { align-items:flex-start; }
          .nav { gap:12px; }
          .nav-links { gap:8px 11px; }
          .navlink { font-size:11px; }
          .langbtn { padding:7px 11px; }
          .portrait-stage { min-height:250px; }
          .ledger-link { margin:0 -10px; padding:20px 10px; }
          .ledger-head { gap:10px; flex-wrap:wrap; }
          .ledger-duration { margin-inline-start:auto; }
          .ledger-title { font-size:15px; }
        }
        @media (prefers-reduced-motion:reduce) {
          html { scroll-behavior:auto; }
          *,*::before,*::after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
          .reveal { opacity:1; transform:none; }
        }
      `}</style>

      <nav className="nav" aria-label={lang === "fa" ? "پیمایش اصلی" : "Main navigation"}>
        <a className="brand" href="#top" aria-label="MH — home">MH</a>
        <div className="nav-links">
          <a className="navlink" href="#education">{t.nav.education}</a>
          <a className="navlink" href="#work">{t.nav.work}</a>
          <a className="navlink" href="#/apps">{t.nav.apps}</a>
          <a className="navlink" href="#/prints">{t.nav.prints}</a>
          <a className="navlink" href="#contact">{t.nav.contact}</a>
          <button className="langbtn" onClick={() => setLang(lang === "en" ? "fa" : "en")} aria-label={lang === "en" ? "Switch to Persian" : "Switch to English"}>
            {t.toggle}
          </button>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{t.greeting}</p>
          <h1>{t.name}<br /><span>{t.lastName}</span></h1>
          <p className="tagline">{t.tagline}</p>
          <div className="hero-actions">
            <a className="primary-cta" href="#/apps">{t.explore}</a>
            <a className="text-cta" href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
          </div>
        </div>
        <div className="portrait-stage">
          <div className="portrait-glow" />
          <div className="portrait-halo" />
          <img className="portrait" src={IMG.profile} alt={`${t.name} ${t.lastName}`} />
        </div>
      </header>

      <main className="content">
        {t.sections.map((section) => (
          <section className="section" key={section.id} id={section.id}>
            <h2 className="section-title reveal">{section.title}</h2>
            <ol className="ledger">
              {section.cards.map((card, i) => {
                const Tag = card.link ? "a" : "div";
                return <li className="reveal" key={card.title} style={{ transitionDelay: `${i * 55}ms` }}>
                  <Tag className="ledger-link" {...(card.link ? { href:card.link, target:"_blank", rel:"noreferrer" } : {})}>
                    <div className="ledger-head">
                      {card.picture && <img className="ledger-logo" src={card.picture} alt="" loading="lazy" />}
                      <h3 className="ledger-title">{card.title}</h3>
                      <span className="ledger-duration">{card.duration}</span>
                    </div>
                    <p className="ledger-desc">{card.desc}</p>
                  </Tag>
                </li>;
              })}
            </ol>
          </section>
        ))}
        <section className="section" id="apps">
          <h2 className="section-title reveal">{t.appsTitle}</h2>
          <a className="app-preview reveal" href="#/apps">
            <img className="app-preview-logo" src={IMG.rhythmo} alt="" loading="lazy" />
            <span><strong>{lang === "fa" ? "ریتمو" : "Rhythmo"}</strong><small>{t.appsPlatform}</small></span>
            <span className="preview-link">{t.appAction} ↗</span>
          </a>
          <a className="app-preview layeh-preview reveal" href="#/apps">
            <span className="layeh-mark" aria-hidden="true">L</span>
            <span><strong>{t.layehName}</strong><small>{t.layehDesc}</small></span>
            <span className="preview-link">{t.appsDetails} ↗</span>
          </a>
        </section>
        <section className="section" id="prints">
          <h2 className="section-title reveal">{t.printsTitle}</h2>
          <a className="app-preview print-preview reveal" href="#/prints">
            <span className="prints-mark" aria-hidden="true">＋</span>
            <span><strong>{t.printsTitle}</strong><small>{t.printsIntro}</small></span>
            <span className="preview-link">{lang === "fa" ? "دیدن مجموعه" : "View collection"} ↗</span>
          </a>
        </section>
        <section className="section" id="skills">
          <h2 className="section-title reveal">{t.skillsTitle}</h2>
          <div className="skills-grid">
            {t.skills.map((skill, i) => <article className="skill reveal" key={skill.title} style={{ transitionDelay:`${i * 70}ms` }}>
              <h3>{skill.title}</h3><p>{skill.desc}</p>
            </article>)}
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <h2 className="reveal">{t.contactTitle} <span>{t.contactAccent}</span></h2>
        <a className="email reveal" href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
        <div className="socials reveal">
          {SOCIALS.map((social) => <a className="navlink" key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}
        </div>
        <p className="copyright">{t.copyright}</p>
      </footer>
    </div>
  );
}
