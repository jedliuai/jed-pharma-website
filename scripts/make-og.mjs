// 生成社交分享图 public/og/og-en.png、og-es.png 与 og-zh.png（1200×630）。
// 用法：node scripts/make-og.mjs   需要本机装有 Chrome 或 Edge。
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome"
];
const browser = browsers.find(existsSync);
if (!browser) throw new Error("Chrome / Edge not found");

const pub = (p) => pathToFileURL(resolve("public", p)).href;
const copy = {
  en: { kicker: "Jed Liu — Pharmaceutical export", title: "Finished pharmaceutical<br>products &amp; APIs from<br>China to Latin America<br>&amp; Central Asia.", foot: "Quotes · Registration documents · Production · Shipping" },
  es: { kicker: "Jed Liu — Exportación farmacéutica", title: "Productos farmacéuticos<br>terminados e IFA de China<br>a América Latina<br>y Asia Central.", foot: "Cotizaciones · Registro sanitario · Producción · Embarques" },
  zh: { kicker: "Jed Liu · 医药外贸", title: "把国内工厂的药，<br>送到拉美和中亚。", foot: "报价 · 注册资料 · 生产跟进 · 发运单证" }
};

const dir = mkdtempSync(join(tmpdir(), "og-"));
for (const [lang, c] of Object.entries(copy)) {
  const html = `<!doctype html><html lang="${lang === "zh" ? "zh-CN" : lang}"><meta charset="utf-8"><style>
  @font-face{font-family:N;src:url(${pub("fonts/Newsreader-Variable.woff2")}) format("woff2");font-weight:350 600}
  @font-face{font-family:P;src:url(${pub("fonts/IBMPlexSans-Variable.woff2")}) format("woff2");font-weight:100 700}
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;background:#f4f1ea;color:#0e1b2e;font-family:P,"Microsoft YaHei","PingFang SC",sans-serif;display:grid;grid-template-columns:1fr 360px;overflow:hidden}
  .l{padding:64px 0 56px 72px;display:flex;flex-direction:column}
  .logo{height:44px;width:auto;align-self:flex-start}
  .k{margin-top:56px;font-size:22px;font-weight:500;display:flex;align-items:center;gap:12px}
  .k i{width:10px;height:10px;border-radius:50%;background:#2659dc;display:block}
  h1{margin-top:22px;font-family:N,"Noto Serif SC","Songti SC","Microsoft YaHei",serif;font-weight:${lang === "zh" ? 700 : 400};font-size:${lang === "zh" ? 68 : 62}px;line-height:${lang === "zh" ? 1.3 : 1.05};letter-spacing:${lang === "zh" ? "0" : "-0.02em"};max-width:${lang === "zh" ? "11em" : "none"};font-variation-settings:"opsz" 72}
  .f{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;padding-right:48px;font-size:19px;color:#687185}
  .f b{color:#0e1b2e;font-weight:500}
  .r{position:relative;margin:40px 40px 40px 0;border-radius:8px;overflow:hidden;background:#0c1729}
  .r img{width:100%;height:100%;object-fit:cover;object-position:52% 30%}
  </style><body><div class="l"><img class="logo" src="${pub("brand/jed-logo-transparent.png")}">
  <p class="k"><i></i>${c.kicker}</p><h1>${c.title}</h1>
  <div class="f"><span>${c.foot}</span><b>jedliupharma.com</b></div></div>
  <div class="r"><img src="${pub("brand/jed-portrait.webp")}"></div></body></html>`;
  const file = join(dir, `og-${lang}.html`);
  writeFileSync(file, html);
  const out = resolve("public/og", `og-${lang}.png`);
  execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${out}`, pathToFileURL(file).href], { stdio: "ignore" });
  console.log("wrote", out);
}
