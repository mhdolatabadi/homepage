import { useEffect } from "react";

const PRINT_PRODUCTS = [];
const TEXT = {
  en: {
    navHome: "Home", navApps: "Apps", navPrints: "3D prints", switch: "فارسی",
    back: "Back to homepage", title: "3D-printed pieces",
    copyright: "© Mohammad Hossein Dolatabadi — mhdolatabadi.ir",
    intro: "Objects I print and offer for sale will be collected here. Product photos, descriptions, prices, and order links can be added as each listing is ready.",
    emptyTitle: "The collection is taking shape",
    emptyText: "The product showcase is ready. Listings will appear here when their photos and details are added.",
  },
  fa: {
    navHome: "صفحهٔ اصلی", navApps: "اپلیکیشن‌ها", navPrints: "چاپ سه‌بعدی", switch: "English",
    back: "بازگشت به صفحهٔ اصلی", title: "چاپ‌های سه‌بعدی",
    copyright: "© محمدحسین دولت‌آبادی — mhdolatabadi.ir",
    intro: "چیزهایی که با پرینتر سه‌بعدی چاپ می‌کنم و برای فروش می‌گذارم، اینجا جمع می‌شوند. برای هر کالا می‌شود عکس، توضیح، قیمت و راه سفارش گذاشت.",
    emptyTitle: "مجموعه در حال شکل‌گرفتن است",
    emptyText: "چارچوب نمایش کالا آماده است؛ هر محصول پس از اضافه‌شدن عکس و جزئیاتش اینجا می‌آید.",
  },
};

export default function PrintsPage({ lang, setLang }) {
  const t = TEXT[lang];
  const rtl = lang === "fa";
  useEffect(() => { document.title = rtl ? "چاپ سه‌بعدی — محمدحسین دولت‌آبادی" : "3D Prints — Mohammad Hossein Dolatabadi"; }, [rtl]);
  return <div className="prints-page" dir={rtl ? "rtl" : "ltr"}>
    <style>{`
      .prints-page { min-height:100vh; color:#f5f1fa; background:radial-gradient(ellipse at 50% -20%,#282134 0%,#13111a 55%); font-family:${rtl ? "'Vazirmatn',system-ui,sans-serif" : "'Inter',system-ui,sans-serif"}; }
      .prints-nav { width:min(1120px,100%); margin:auto; padding:24px clamp(22px,7vw,104px); display:flex; align-items:center; justify-content:space-between; gap:20px; }
      .prints-nav a { color:#b8b0c2; text-decoration:none; font-size:13px; }
      .prints-nav .prints-brand { color:#f5f1fa; font-size:17px; font-weight:800; }
      .prints-links { display:flex; align-items:center; flex-wrap:wrap; gap:clamp(12px,2vw,24px); }
      .prints-lang { border:1px solid rgba(240,231,255,.25); border-radius:999px; padding:8px 14px; color:#f0e7ff!important; background:rgba(255,255,255,.035); cursor:pointer; font:inherit; font-size:12px!important; }
      .prints-wrap { width:min(1040px,100%); margin:0 auto; padding:48px clamp(22px,7vw,104px) 100px; }
      .prints-back { display:inline-block; color:#b8b0c2; text-decoration:none; margin-bottom:34px; font-size:14px; }
      .prints-kicker { color:#b9a1e8; font-size:13px; letter-spacing:.14em; margin:0 0 12px; }
      .prints-wrap h1 { margin:0; font-size:clamp(2.6rem,7vw,5.2rem); line-height:1.18; }
      .prints-intro { max-width:66ch; color:#b8b0c2; font-size:clamp(1rem,1.8vw,1.15rem); line-height:1.9; margin:18px 0 44px; }
      .prints-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:18px; }
      .print-card { overflow:hidden; border:1px solid rgba(240,231,255,.12); border-radius:18px; background:rgba(255,255,255,.025); }
      .print-card img { display:block; width:100%; aspect-ratio:4/3; object-fit:cover; }
      .print-card-copy { padding:20px; }
      .print-card h2 { margin:0; font-size:18px; }
      .print-card p { color:#b8b0c2; line-height:1.8; }
      .print-price { color:#f0e7ff; font-weight:700; }
      .print-order { display:inline-block; color:#f0e7ff; text-decoration:none; padding:10px 0; border-bottom:1px solid rgba(240,231,255,.3); }
      .prints-empty { min-height:230px; padding:clamp(24px,5vw,48px); border:1px dashed rgba(240,231,255,.2); border-radius:20px; background:linear-gradient(135deg,rgba(255,255,255,.04),rgba(255,255,255,.01)); display:flex; flex-direction:column; justify-content:center; }
      .prints-empty-mark { width:42px; height:42px; display:grid; place-items:center; border:1px solid rgba(185,161,232,.4); border-radius:50%; color:#b9a1e8; font-size:23px; margin-bottom:20px; }
      .prints-empty h2 { margin:0 0 8px; font-size:20px; }
      .prints-empty p { max-width:60ch; color:#b8b0c2; line-height:1.8; margin:0; }
      .prints-footer { width:min(1040px,100%); margin:auto; padding:24px clamp(22px,7vw,104px) 40px; border-top:1px solid rgba(240,231,255,.1); color:#b8b0c2; font-size:12px; }
      @media(max-width:700px) { .prints-nav { align-items:flex-start; } .prints-links { gap:10px 14px; } }
      @media(prefers-reduced-motion:reduce) { * { scroll-behavior:auto!important; transition:none!important; animation:none!important; } }
      a:focus-visible,button:focus-visible { outline:2px solid #f0e7ff; outline-offset:4px; }
    `}</style>
    <nav className="prints-nav" aria-label={rtl ? "پیمایش اصلی" : "Main navigation"}>
      <a className="prints-brand" href="#/">MH</a>
      <div className="prints-links">
        <a href="#/">{t.navHome}</a><a href="#/apps">{t.navApps}</a><a href="#/prints">{t.navPrints}</a>
        <button className="prints-lang" onClick={() => setLang(rtl ? "en" : "fa")}>{t.switch}</button>
      </div>
    </nav>
    <main className="prints-wrap">
      <a className="prints-back" href="#/">{rtl ? "→" : "←"} {t.back}</a>
      <p className="prints-kicker">{t.navPrints}</p>
      <h1>{t.title}</h1>
      <p className="prints-intro">{t.intro}</p>
      {PRINT_PRODUCTS.length ? <div className="prints-grid">{PRINT_PRODUCTS.map((item) => <article className="print-card" key={item.title}>
        <img src={item.image} alt={item.title} />
        <div className="print-card-copy"><h2>{item.title}</h2><p>{item.description}</p><p className="print-price">{item.price}</p><a className="print-order" href={item.orderUrl}>{item.orderLabel}</a></div>
      </article>)}</div> : <section className="prints-empty">
        <span className="prints-empty-mark" aria-hidden="true">＋</span>
        <h2>{t.emptyTitle}</h2><p>{t.emptyText}</p>
      </section>}
    </main>
    <footer className="prints-footer">{t.copyright}</footer>
  </div>;
}
