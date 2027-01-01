import { useEffect } from "react";
import PrintEstimator from "./PrintEstimator";

const TEXT = {
  en: {
    navHome: "Home", navApps: "Apps", navPrints: "3D prints", switch: "فارسی",
    back: "Back to homepage", title: "3D printing",
    copyright: "© Mohammad Hossein Dolatabadi — mhdolatabadi.ir",
    intro: "Request a print estimate and browse pieces I make. Product listings will be added as they are ready.",
    collectionTitle: "Printed pieces",
    collectionText: "Photos, details, and order links for available pieces will appear here.",
  },
  fa: {
    navHome: "صفحهٔ اصلی", navApps: "اپلیکیشن‌ها", navPrints: "چاپ سه‌بعدی", switch: "English",
    back: "بازگشت به صفحهٔ اصلی", title: "چاپ سه‌بعدی",
    copyright: "© محمدحسین دولت‌آبادی — mhdolatabadi.ir",
    intro: "برای چاپ یک قطعه برآورد قیمت بگیرید و نمونه‌هایی را که برای فروش آماده می‌کنم ببینید.",
    collectionTitle: "نمونه‌های چاپ‌شده",
    collectionText: "عکس، مشخصات و راه سفارش هر قطعه پس از آماده‌شدن اینجا قرار می‌گیرد.",
  },
};

export default function PrintsPage({ lang, setLang }) {
  const t = TEXT[lang];
  const rtl = lang === "fa";
  useEffect(() => { document.title = rtl ? "چاپ سه‌بعدی — محمدحسین دولت‌آبادی" : "3D Printing — Mohammad Hossein Dolatabadi"; }, [rtl]);
  return <div className="prints-page" dir={rtl ? "rtl" : "ltr"}>
    <style>{`
      .prints-page,.prints-page * { box-sizing:border-box; }
      .prints-page { min-height:100vh; color:#f5f1fa; background:radial-gradient(ellipse at 50% -20%,#282134 0%,#13111a 55%); font-family:${rtl ? "'Vazirmatn',system-ui,sans-serif" : "'Inter',system-ui,sans-serif"}; }
      .prints-nav { width:min(1120px,100%); margin:auto; padding:24px clamp(22px,7vw,104px); display:flex; align-items:center; justify-content:space-between; gap:20px; }
      .prints-nav a { color:#b8b0c2; text-decoration:none; font-size:13px; }
      .prints-brand { color:#f5f1fa!important; font-size:17px!important; font-weight:800; }
      .prints-links { display:flex; align-items:center; flex-wrap:wrap; gap:clamp(12px,2vw,24px); }
      .prints-lang { border:1px solid rgba(240,231,255,.25); border-radius:999px; padding:8px 14px; color:#f0e7ff; background:rgba(255,255,255,.035); cursor:pointer; font:inherit; font-size:12px; }
      .prints-wrap { width:min(1040px,100%); margin:0 auto; padding:48px clamp(22px,7vw,104px) 76px; }
      .prints-back { display:inline-block; color:#b8b0c2; text-decoration:none; margin-bottom:30px; font-size:14px; }
      .prints-kicker { color:#b9a1e8; font-size:13px; margin:0 0 12px; }
      .prints-wrap h1 { margin:0; font-size:clamp(2.6rem,7vw,5rem); line-height:1.18; }
      .prints-intro { max-width:66ch; color:#b8b0c2; font-size:clamp(1rem,1.8vw,1.12rem); line-height:1.9; margin:16px 0 0; }
      .prints-collection { margin-top:38px; border-top:1px solid rgba(240,231,255,.1); padding:18px 0 8px; }
      .prints-collection h2 { margin:0 0 6px; font-size:18px; }
      .prints-collection p { margin:0; max-width:62ch; color:#b8b0c2; line-height:1.8; }
      .prints-footer { width:min(1040px,100%); margin:auto; padding:24px clamp(22px,7vw,104px) 40px; border-top:1px solid rgba(240,231,255,.1); color:#b8b0c2; font-size:12px; }
      @media(max-width:700px) { .prints-nav { align-items:flex-start; } .prints-links { gap:10px 14px; } }
      a:focus-visible,button:focus-visible { outline:2px solid #f0e7ff; outline-offset:4px; }
    `}</style>
    <nav className="prints-nav" aria-label={rtl ? "پیمایش اصلی" : "Main navigation"}>
      <a className="prints-brand" href="#/">MH</a>
      <div className="prints-links">
        <a href="#/">{t.navHome}</a><a href="#/apps">{t.navApps}</a><a href="#/prints" aria-current="page">{t.navPrints}</a>
        <button className="prints-lang" onClick={() => setLang(rtl ? "en" : "fa")}>{t.switch}</button>
      </div>
    </nav>
    <main className="prints-wrap">
      <a className="prints-back" href="#/">{rtl ? "→" : "←"} {t.back}</a>
      <p className="prints-kicker">{t.navPrints}</p>
      <h1>{t.title}</h1>
      <p className="prints-intro">{t.intro}</p>
      <PrintEstimator lang={lang} />
      <section className="prints-collection">
        <h2>{t.collectionTitle}</h2>
        <p>{t.collectionText}</p>
      </section>
    </main>
    <footer className="prints-footer">{t.copyright}</footer>
  </div>;
}
