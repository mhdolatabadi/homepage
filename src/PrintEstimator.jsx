import { useEffect, useState } from "react";

const API = "/layeh/api";
const STORAGE_KEY = "homepage-print-estimate";
const COLORS = [
  { id: "white", fa: "سفید", en: "White" },
  { id: "black", fa: "مشکی", en: "Black" },
  { id: "blue", fa: "آبی", en: "Blue" },
  { id: "green", fa: "سبز", en: "Green" },
  { id: "orange", fa: "نارنجی", en: "Orange" },
];
const QUALITIES = [
  { id: "draft", fa: "اقتصادی", en: "Draft" },
  { id: "standard", fa: "استاندارد", en: "Standard" },
  { id: "fine", fa: "ظریف", en: "Fine" },
];
const MESSAGES = {
  fa: {
    title: "برآورد قیمت چاپ",
    intro: "فایل STL و مشخصات را وارد کنید. وزن و زمان چاپ از اسلایس واقعی محاسبه می‌شود.",
    file: "فایل STL، حداکثر ۲۰ مگابایت",
    material: "جنس",
    color: "رنگ",
    quality: "کیفیت چاپ",
    quantity: "تعداد",
    submit: "محاسبه‌ی قیمت",
    sending: "در حال ارسال…",
    pending: "فایل دریافت شد؛ در صف اسلایس است.",
    slicing: "مدل در حال اسلایس است.",
    review: "برآورد آماده است و منتظر بررسی کارگاه است.",
    needs_price: "برای این جنس و رنگ، قیمت تأییدشده‌ی فیلامنت موجود نیست.",
    needs_rates: "تعرفه‌های کارگاه هنوز تنظیم نشده‌اند.",
    failed: "اسلایس انجام نشد. فایل را بررسی کنید یا بعداً دوباره تلاش کنید.",
    rejected: "این درخواست توسط کارگاه رد شد.",
    approved: "قیمت نهایی تأیید شده است.",
    printing: "چاپ قطعه شروع شده است.",
    done: "قطعه آماده‌ی تحویل است.",
    status: "وضعیت",
    result: "جزئیات برآورد",
    grams: "مصرف فیلامنت",
    hours: "زمان چاپ",
    materialCost: "مواد",
    machineCost: "استهلاک دستگاه",
    labor: "آماده‌سازی",
    risk: "ذخیره‌ی ریسک",
    margin: "سود و گردکردن",
    total: "برآورد کل",
    market: "قیمت بازار",
    stale: "قیمت مواد قدیمی است؛ کارگاه باید آن را دوباره بررسی کند.",
    pendingNote: "این مبلغ برآورد اولیه است و پیش از ساخت، کارگاه آن را بررسی می‌کند.",
    newEstimate: "محاسبه‌ی فایل دیگر",
    error: "ارتباط با سرویس قیمت‌گذاری برقرار نشد. کمی بعد دوباره تلاش کنید.",
    fileError: "فقط فایل STL تا ۲۰ مگابایت پذیرفته می‌شود.",
  },
  en: {
    title: "Print price estimate",
    intro: "Choose an STL and print options. Material use and time come from an actual slicer run.",
    file: "STL file, up to 20 MB",
    material: "Material",
    color: "Color",
    quality: "Print quality",
    quantity: "Quantity",
    submit: "Estimate price",
    sending: "Submitting…",
    pending: "File received and queued for slicing.",
    slicing: "The model is being sliced.",
    review: "Estimate is ready and waiting for workshop review.",
    needs_price: "No approved filament price is available for this material and color.",
    needs_rates: "Workshop rates have not been configured yet.",
    failed: "Slicing failed. Check the file or try again later.",
    rejected: "The workshop declined this request.",
    approved: "The final price has been approved.",
    printing: "Printing has started.",
    done: "The piece is ready for pickup.",
    status: "Status",
    result: "Estimate details",
    grams: "Filament used",
    hours: "Print time",
    materialCost: "Material",
    machineCost: "Printer depreciation",
    labor: "Preparation",
    risk: "Risk reserve",
    margin: "Margin and rounding",
    total: "Estimated total",
    market: "Market price",
    stale: "The filament price is old and needs another workshop review.",
    pendingNote: "This is an initial estimate. The workshop reviews it before production.",
    newEstimate: "Estimate another file",
    error: "Could not reach the pricing service. Please try again shortly.",
    fileError: "Choose an STL file no larger than 20 MB.",
  },
};

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, options);
  if (!response.ok) {
    let message = "";
    try { message = (await response.json()).message || ""; } catch { /* use fallback */ }
    throw new Error(message || "request_failed");
  }
  return response.json();
}

function readTicket() {
  try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null"); }
  catch { return null; }
}

const money = (value) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(value || 0);
const hours = (seconds) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format((seconds || 0) / 3600);

export default function PrintEstimator({ lang }) {
  const rtl = lang === "fa";
  const t = MESSAGES[lang];
  const [file, setFile] = useState(null);
  const [material, setMaterial] = useState("PLA");
  const [color, setColor] = useState("white");
  const [quality, setQuality] = useState("standard");
  const [quantity, setQuantity] = useState(1);
  const [ticket, setTicket] = useState(readTicket);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ticket) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
    else sessionStorage.removeItem(STORAGE_KEY);
  }, [ticket]);

  useEffect(() => {
    if (!ticket?.id || !ticket?.token || ["needs_price", "needs_rates", "failed", "rejected", "approved", "printing", "done"].includes(ticket.status)) return undefined;
    let stopped = false;
    let timer;
    const poll = async () => {
      try {
        const order = await request(`/orders/${ticket.id}`, { headers: { "X-Order-Token": ticket.token } });
        if (!stopped) setTicket((current) => current?.id === order.id ? { ...order, token: current.token } : current);
      } catch { /* keep the last status and allow the user to retry */ }
      if (!stopped) timer = window.setTimeout(poll, 6000);
    };
    timer = window.setTimeout(poll, 6000);
    return () => { stopped = true; window.clearTimeout(timer); };
  }, [ticket?.id, ticket?.status, ticket?.token]);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!file || !file.name.toLowerCase().endsWith(".stl") || file.size > 20 * 1024 * 1024) {
      setError(t.fileError);
      return;
    }
    setBusy(true);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("material", material);
      body.append("color", color);
      body.append("quality", quality);
      body.append("quantity", String(quantity));
      const result = await request("/orders", { method: "POST", body });
      setTicket({ ...result.order, token: result.token });
      setFile(null);
    } catch {
      setError(t.error);
    } finally {
      setBusy(false);
    }
  }

  const status = ticket?.status;
  const quote = ticket?.quote;
  return <section className="estimate-module" aria-labelledby="estimate-title">
    <style>{`
      .estimate-module { margin:36px 0 48px; padding:clamp(20px,4vw,34px); border:1px solid rgba(240,231,255,.12); border-radius:18px; background:rgba(255,255,255,.025); }
      .estimate-module h2 { margin:0; font-size:clamp(1.2rem,2vw,1.55rem); }
      .estimate-intro { max-width:66ch; margin:9px 0 23px; color:#b8b0c2; line-height:1.8; }
      .estimate-form { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:14px; align-items:end; }
      .estimate-field { display:grid; gap:7px; min-width:0; color:#d5cede; font-size:13px; }
      .estimate-file-field { grid-column:1 / -1; }
      .estimate-field input,.estimate-field select { width:100%; min-height:46px; padding:10px 12px; border:1px solid rgba(240,231,255,.16); border-radius:10px; color:#f5f1fa; background:#1c1924; font:inherit; }
      .estimate-field input[type=file] { min-height:52px; padding:12px; }
      .estimate-field input:focus-visible,.estimate-field select:focus-visible { outline:2px solid #f0e7ff; outline-offset:2px; }
      .estimate-submit { min-height:46px; padding:0 16px; border:0; border-radius:10px; background:#f0e7ff; color:#211a2b; font:inherit; font-weight:700; white-space:nowrap; cursor:pointer; }
      .estimate-submit:disabled { opacity:.65; cursor:wait; }
      .estimate-note,.estimate-error,.estimate-status { margin:16px 0 0; line-height:1.8; color:#b8b0c2; }
      .estimate-error { color:#ffb6b6; }
      .estimate-result { margin-top:22px; padding-top:20px; border-top:1px solid rgba(240,231,255,.1); }
      .estimate-result-head { display:flex; justify-content:space-between; gap:14px; align-items:center; margin-bottom:14px; }
      .estimate-result-head strong { color:#b9a1e8; }
      .estimate-total { display:flex; justify-content:space-between; gap:12px; margin-top:14px; padding-top:14px; border-top:1px solid rgba(240,231,255,.12); font-size:1.12rem; font-weight:700; }
      .estimate-rows { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px 20px; color:#b8b0c2; font-size:13px; }
      .estimate-row { display:flex; justify-content:space-between; gap:12px; }
      .estimate-row span:last-child,.estimate-total span:last-child { color:#f5f1fa; white-space:nowrap; }
      .estimate-market { margin:14px 0 0; font-size:12px; color:#b8b0c2; }
      .estimate-market a { color:#f0e7ff; }
      .estimate-reset { margin-top:18px; padding:9px 0; border:0; border-bottom:1px solid rgba(240,231,255,.28); color:#f0e7ff; background:transparent; font:inherit; cursor:pointer; }
      @media(max-width:900px) { .estimate-form { grid-template-columns:repeat(2,minmax(0,1fr)); } .estimate-submit { grid-column:span 2; } }
      @media(max-width:440px) { .estimate-form,.estimate-rows { grid-template-columns:1fr; } .estimate-file-field,.estimate-submit { grid-column:auto; } .estimate-result-head { align-items:flex-start; flex-direction:column; } }
      @media(prefers-reduced-motion:reduce) { .estimate-module *, .estimate-module *::before,.estimate-module *::after { scroll-behavior:auto!important; animation:none!important; transition:none!important; } }
    `}</style>
    <h2 id="estimate-title">{t.title}</h2>
    <p className="estimate-intro">{t.intro}</p>
    {!ticket ? <form className="estimate-form" onSubmit={submit}>
      <label className="estimate-field estimate-file-field">{t.file}<input type="file" accept=".stl,model/stl" onChange={(event) => setFile(event.target.files?.[0] || null)} /></label>
      <label className="estimate-field">{t.material}<select value={material} onChange={(event) => setMaterial(event.target.value)}><option value="PLA">PLA</option><option value="PLA+">PLA+</option></select></label>
      <label className="estimate-field">{t.color}<select value={color} onChange={(event) => setColor(event.target.value)}>{COLORS.map((item) => <option key={item.id} value={item.id}>{rtl ? item.fa : item.en}</option>)}</select></label>
      <label className="estimate-field">{t.quality}<select value={quality} onChange={(event) => setQuality(event.target.value)}>{QUALITIES.map((item) => <option key={item.id} value={item.id}>{rtl ? item.fa : item.en}</option>)}</select></label>
      <label className="estimate-field">{t.quantity}<input type="number" min="1" max="100" step="1" value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(100, Number(event.target.value) || 1)))} /></label>
      <button className="estimate-submit" disabled={busy || !file}>{busy ? t.sending : t.submit}</button>
    </form> : <div className="estimate-result">
      <div className="estimate-result-head"><strong>{t.status}</strong><span className="estimate-status">{t[status] || t.pending}</span></div>
      {quote && <>
        <h3>{t.result}</h3>
        <div className="estimate-rows">
          <div className="estimate-row"><span>{t.grams}</span><span>{money(quote.grams)} {rtl ? "گرم" : "g"}</span></div>
          <div className="estimate-row"><span>{t.hours}</span><span>{hours(quote.seconds)} {rtl ? "ساعت" : "hours"}</span></div>
          <div className="estimate-row"><span>{t.materialCost}</span><span>{money(quote.material)} {rtl ? "تومان" : "toman"}</span></div>
          <div className="estimate-row"><span>{t.machineCost}</span><span>{money(quote.machine)} {rtl ? "تومان" : "toman"}</span></div>
          <div className="estimate-row"><span>{t.labor}</span><span>{money(quote.labor)} {rtl ? "تومان" : "toman"}</span></div>
          <div className="estimate-row"><span>{t.risk}</span><span>{money(quote.risk)} {rtl ? "تومان" : "toman"}</span></div>
          <div className="estimate-row"><span>{t.margin}</span><span>{money(quote.margin)} {rtl ? "تومان" : "toman"}</span></div>
        </div>
        <div className="estimate-total"><span>{t.total}</span><span>{money(quote.total)} {rtl ? "تومان" : "toman"}</span></div>
        <p className="estimate-note">{t.pendingNote}</p>
        {quote.price?.brand && <p className="estimate-market">{t.market}: {quote.price.url ? <a href={quote.price.url} target="_blank" rel="noreferrer">{quote.price.brand}</a> : quote.price.brand}</p>}
        {quote.stale && <p className="estimate-error">{t.stale}</p>}
      </>}
      <button className="estimate-reset" onClick={() => { setTicket(null); setError(""); }}> {t.newEstimate} </button>
    </div>}
    {error && <p className="estimate-error" role="alert">{error}</p>}
  </section>;
}
