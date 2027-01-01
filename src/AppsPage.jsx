import { useEffect } from "react";

const ART = `${process.env.PUBLIC_URL || ""}/rhythmo-feature.png`;
const TEXT = {
  en: {
    navHome: "Home", navApps: "Apps", navPrints: "3D prints", switch: "فارسی",
    back: "Back to homepage", pageTitle: "Apps I've built", title: "Rhythmo", platform: "Android · Web",
    copyright: "© Mohammad Hossein Dolatabadi — mhdolatabadi.ir",
    intro: "A private cloud music player for your personal library. Keep your files at original quality and listen across Android and the web.",
    action: "Open Rhythmo", featuresTitle: "Made for your own music",
    layehTitle: "Layeh", layehStatus: "MVP · in development",
    layehDesc: "A web MVP for quoting FDM 3D-print jobs from STL files using real slicer output.",
    features: ["Your music, kept at original quality", "Listen on Android and the web", "Background playback and shareable playlists"],
  },
  fa: {
    navHome: "صفحهٔ اصلی", navApps: "اپلیکیشن‌ها", navPrints: "چاپ سه‌بعدی", switch: "English",
    back: "بازگشت به صفحهٔ اصلی", pageTitle: "اپلیکیشن‌هایی که ساخته‌ام", title: "ریتمو", platform: "اندروید · وب",
    copyright: "© محمدحسین دولت‌آبادی — mhdolatabadi.ir",
    intro: "پخش‌کنندهٔ موسیقی ابری شخصی؛ کتابخانه‌ات را با کیفیت اصلی نگه دار و از اندروید یا وب به آن گوش کن.",
    action: "رفتن به ریتمو", featuresTitle: "برای موسیقی‌های خودت",
    layehTitle: "لایه", layehStatus: "نسخهٔ MVP · در حال توسعه",
    layehDesc: "پروژهٔ سفارش و قیمت‌گذاری پرینت FDM که برای برآورد، از خروجی اسلایسر واقعی فایل STL استفاده می‌کند.",
    features: ["نگهداری موسیقی با کیفیت اصلی", "گوش‌دادن در اندروید و وب", "پخش در پس‌زمینه و فهرست پخش اشتراکی"],
  },
};

export default function AppsPage({ lang, setLang }) {
  const t = TEXT[lang];
  const rtl = lang === "fa";
  useEffect(() => { document.title = rtl ? "اپلیکیشن‌ها — محمدحسین دولت‌آبادی" : "Applications — Mohammad Hossein Dolatabadi"; }, [rtl]);
  return <div className="detail-page" dir={rtl ? "rtl" : "ltr"}>
    <style>{`
      .detail-page { min-height:100vh; color:#f5f1fa; background:radial-gradient(ellipse at 50% -20%,#282134 0%,#13111a 55%); font-family:${rtl ? "'Vazirmatn',system-ui,sans-serif" : "'Inter',system-ui,sans-serif"}; }
      .detail-nav { width:min(1120px,100%); margin:auto; padding:24px clamp(22px,7vw,104px); display:flex; align-items:center; justify-content:space-between; gap:20px; }
      .detail-nav a { color:#b8b0c2; text-decoration:none; font-size:13px; }
      .detail-nav .detail-brand { color:#f5f1fa; font-weight:800; font-size:17px; }
      .detail-links { display:flex; align-items:center; flex-wrap:wrap; gap:clamp(12px,2vw,24px); }
      .detail-lang { border:1px solid rgba(240,231,255,.25); border-radius:999px; padding:8px 14px; color:#f0e7ff!important; background:rgba(255,255,255,.035); cursor:pointer; font:inherit; font-size:12px!important; }
      .detail-nav a:hover { color:#f5f1fa; }
      .detail-wrap { width:min(1040px,100%); margin:0 auto; padding:48px clamp(22px,7vw,104px) 100px; }
      .detail-back { display:inline-block; color:#b8b0c2; text-decoration:none; margin-bottom:34px; font-size:14px; }
      .detail-heading { color:#b9a1e8; font-size:13px; letter-spacing:.14em; margin:0 0 12px; }
      .detail-wrap h1 { margin:0; font-size:clamp(2.6rem,7vw,5.4rem); line-height:1.1; }
      .detail-wrap h2 { margin:0 0 14px; font-size:clamp(1.5rem,3vw,2.2rem); }
      .rhythmo-platform { color:#b9a1e8; font-size:13px; margin:12px 0 0; }
      .rhythmo-card { margin-top:38px; overflow:hidden; border:1px solid rgba(240,231,255,.12); border-radius:22px; background:rgba(255,255,255,.025); }
      .rhythmo-art { display:block; width:100%; aspect-ratio:1024/500; object-fit:cover; }
      .rhythmo-copy { padding:clamp(22px,4vw,46px); }
      .rhythmo-copy p { color:#b8b0c2; font-size:clamp(1rem,1.8vw,1.15rem); line-height:1.9; max-width:62ch; margin:0; }
      .rhythmo-cta { display:inline-flex; margin-top:24px; padding:14px 22px; border-radius:999px; background:#f0e7ff; color:#211a2b; text-decoration:none; font-weight:600; }
      .feature-list { margin-top:58px; }
      .feature-list h2 { font-size:18px; margin:0 0 18px; }
      .feature-list ul { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; list-style:none; margin:0; padding:0; }
      .feature-list li { padding:18px; border:1px solid rgba(240,231,255,.1); border-radius:14px; color:#d5cede; line-height:1.7; background:rgba(255,255,255,.025); }
      .other-project { margin-top:62px; padding:clamp(22px,4vw,38px); border:1px solid rgba(240,231,255,.1); border-radius:20px; background:linear-gradient(135deg,rgba(255,255,255,.04),rgba(255,255,255,.012)); }
      .project-status { display:inline-block; color:#b9a1e8; font-size:12px; letter-spacing:.08em; margin:0 0 13px; }
      .other-project p:last-child { max-width:62ch; color:#b8b0c2; line-height:1.85; margin:0; }
      .detail-footer { width:min(1040px,100%); margin:auto; padding:24px clamp(22px,7vw,104px) 40px; border-top:1px solid rgba(240,231,255,.1); color:#b8b0c2; font-size:12px; }
      @media(max-width:700px) { .detail-nav { align-items:flex-start; } .detail-links { gap:10px 14px; } .feature-list ul { grid-template-columns:1fr; } }
      @media(prefers-reduced-motion:reduce) { * { scroll-behavior:auto!important; transition:none!important; animation:none!important; } }
      a:focus-visible,button:focus-visible { outline:2px solid #f0e7ff; outline-offset:4px; }
    `}</style>
    <nav className="detail-nav" aria-label={rtl ? "پیمایش اصلی" : "Main navigation"}>
      <a className="detail-brand" href="#/">MH</a>
      <div className="detail-links">
        <a href="#/">{t.navHome}</a><a href="#/apps">{t.navApps}</a><a href="#/prints">{t.navPrints}</a>
        <button className="detail-lang" onClick={() => setLang(rtl ? "en" : "fa")}>{t.switch}</button>
      </div>
    </nav>
    <main className="detail-wrap">
      <a className="detail-back" href="#/">{rtl ? "→" : "←"} {t.back}</a>
      <p className="detail-heading">{t.navApps}</p>
      <h1>{t.pageTitle}</h1>
      <p className="rhythmo-platform">{t.title} · {t.platform}</p>
      <article className="rhythmo-card">
        <img className="rhythmo-art" src={ART} alt={rtl ? "گرافیک معرفی اپلیکیشن ریتمو" : "Rhythmo app feature graphic"} />
        <div className="rhythmo-copy">
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
          <a className="rhythmo-cta" href="https://rhythmo.ir" target="_blank" rel="noreferrer">{t.action} ↗</a>
        </div>
      </article>
      <section className="feature-list">
        <h2>{t.featuresTitle}</h2>
        <ul>{t.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      </section>
      <section className="other-project">
        <p className="project-status">{t.layehStatus}</p>
        <h2>{t.layehTitle}</h2>
        <p>{t.layehDesc}</p>
      </section>
    </main>
    <footer className="detail-footer">{t.copyright}</footer>
  </div>;
}
