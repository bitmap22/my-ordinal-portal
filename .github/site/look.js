/* The look of the Ord Portal's data sections and report pages, by bitmap22: the portal's own dark style and colours
   (Bitcoin orange, cyan, green), sharp numbers, soft shadows. © 2026 bitmap22. All rights reserved. */
'use strict';

const CSS = `
.pd{--o:#f7931a;--c:#00d4ff;--g:#3ddc84;--r:#e5484d;--a:#ffc53d;--dim:#9a9a9a;position:relative;max-width:900px;margin:22px auto 18px;padding:18px 16px 16px;text-align:left;border-radius:18px;
background:linear-gradient(180deg,rgba(20,14,6,.96),rgba(6,6,6,.97));border:1px solid rgba(247,147,26,.5);
box-shadow:0 18px 40px rgba(0,0,0,.65),0 0 0 1px rgba(0,212,255,.06) inset,0 0 34px rgba(247,147,26,.10);color:#eee;font-family:"Courier New",Courier,monospace}
.pd *{box-sizing:border-box}
.pd a{color:var(--c)}
.pd-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 12px;margin:0 0 8px}
.pd h2{margin:0;font-size:22px;color:var(--o);text-shadow:0 0 12px rgba(247,147,26,.55);letter-spacing:.5px}
.pd h3{margin:18px 0 8px;font-size:16px;color:var(--o)}
.pd-when{font-size:12px;color:#bfe9f5;padding:4px 10px;border-radius:999px;border:1px solid rgba(0,212,255,.35);background:rgba(0,212,255,.07)}
.pd-when b{color:#fff;font-weight:normal}
.pd-when i{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--g);box-shadow:0 0 8px var(--g);margin-right:6px;vertical-align:1px}
.pd-when.late i{background:var(--a);box-shadow:0 0 8px var(--a)}
.pd-lead{margin:6px 0 14px;font-size:15.5px;line-height:1.55;color:#f2f2f2}
.pd-lead b{color:#fff;font-weight:normal;text-shadow:0 0 10px rgba(255,255,255,.25)}
.pd-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 14px}
.pd-tile{position:relative;padding:11px 11px 10px;border-radius:13px;background:linear-gradient(160deg,#151515,#0a0a0a);border:1px solid #2b2b2b;
box-shadow:0 8px 18px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);overflow:hidden}
.pd-tile:before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--k,var(--o));box-shadow:0 0 12px var(--k,var(--o))}
.pd-tile span{display:block;font-size:11.5px;letter-spacing:.6px;text-transform:uppercase;color:var(--dim)}
.pd-tile strong{display:block;margin:3px 0 1px;font-size:clamp(19px,4.6vw,26px);font-weight:normal;color:#fff;text-shadow:0 0 14px color-mix(in srgb,var(--k,var(--o)) 55%,transparent);line-height:1.15;overflow-wrap:anywhere}
.pd-tile small{font-size:12px;color:var(--dim)}
.pd-tile small.up{color:var(--g)} .pd-tile small.down{color:#ff8a65} .pd-tile small.same{color:var(--dim)}
.pd-figs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.pd-fig{margin:0;padding:12px 12px 8px;border-radius:14px;background:radial-gradient(120% 90% at 0% 0%,rgba(247,147,26,.07),transparent 55%),#080808;border:1px solid #262626;
box-shadow:0 10px 24px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.04)}
.pd-fig.wide{grid-column:1/-1}
.pd-fig figcaption{font-size:14px;color:#fff;margin:0 0 8px}
.pd-fig figcaption small{display:block;margin-top:2px;font-size:12px;color:var(--dim)}
.pd-key{display:flex;flex-wrap:wrap;gap:4px 12px;margin:6px 0 2px;font-size:12px;color:#cfcfcf}
.pd-key i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px;box-shadow:0 0 6px currentColor}
.pd svg.pdc{display:block;width:100%;max-width:600px;height:auto;margin:0 auto;overflow:visible}
.pdc text{font-family:"Courier New",Courier,monospace;fill:#bdbdbd;font-size:11px}
.pdc .ax{fill:#8f8f8f} .pdc .hi{fill:#ffcf8a} .pdc .big{fill:#fff;font-size:15px} .pdc .tb{font-weight:bold} .pdc .ink{fill:#111} .pdc .lite{fill:#fff}
.pdc a{cursor:pointer} .pdc a:hover path,.pdc a:hover rect{filter:brightness(1.35)}
.pd details{margin:8px 0 2px}
.pd summary{cursor:pointer;font-size:13px;color:var(--c);list-style:none;display:inline-block;padding:4px 10px;border:1px solid rgba(0,212,255,.3);border-radius:999px}
.pd summary::-webkit-details-marker{display:none}
.pd summary:after{content:" +"} .pd details[open] summary:after{content:" \\2212"}
.pd-tw{overflow-x:auto;margin-top:8px;border-radius:10px;border:1px solid #232323}
.pd table{width:100%;border-collapse:collapse;font-size:12.5px}
.pd th,.pd td{padding:6px 8px;border-bottom:1px solid #1d1d1d;text-align:right;white-space:nowrap}
.pd th:first-child,.pd td:first-child{text-align:left}
.pd thead th{position:sticky;top:0;background:#141414;color:#ffcf8a;font-weight:normal}
.pd tbody tr:nth-child(even){background:rgba(255,255,255,.02)}
.pd td.l,.pd th.l{text-align:left;white-space:normal}
.pd code{font-size:11.5px;word-break:break-all;color:#cfe}
.pd .ok{color:var(--g)} .pd .no{color:#ff8a65} .pd .warn{color:var(--a)}
.pd-hist{margin-top:16px}
.pd-hist details{margin:6px 0 0}.pd-hist summary{color:#ffcf8a;border-color:rgba(247,147,26,.35)}
.pd-days{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0;padding:0;list-style:none}
.pd-days a{display:inline-block;padding:5px 9px;border-radius:9px;font-size:12.5px;text-decoration:none;color:#e8e8e8;border:1px solid #2e2e2e;background:#101010;box-shadow:0 3px 8px rgba(0,0,0,.5)}
.pd-days a:hover{border-color:var(--o);color:#fff}
.pd-days a.new{border-color:var(--o);color:#ffcf8a;box-shadow:0 0 12px rgba(247,147,26,.3)}
.pd-foot{margin:14px 0 0;font-size:12.5px;color:var(--dim);line-height:1.6}
.pd-fact{margin:0;padding:12px 14px;border-radius:13px;border:1px solid rgba(0,212,255,.3);background:linear-gradient(160deg,rgba(0,212,255,.07),rgba(0,0,0,.2));font-size:15px;line-height:1.55;box-shadow:0 8px 18px rgba(0,0,0,.5)}
.pd-fact span{display:block;margin-top:6px;font-size:12px;color:var(--dim)}
.pd-facts{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:7px}
.pd-facts li{padding:8px 10px;border-radius:10px;background:#0d0d0d;border:1px solid #222;font-size:13.5px;line-height:1.5}
.pd-facts time{display:block;font-size:12px;color:#ffcf8a}
@media (max-width:720px){.pd{padding:14px 11px 12px;border-radius:15px}.pd-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.pd-figs{grid-template-columns:1fr}.pd-lead{font-size:14.5px}}
`;

// The report pages' own page around the section (the same look as the portal's tool pages)
const PAGE_CSS = `
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;color:#fff;font-family:"Courier New",Courier,monospace;min-height:100vh;padding:22px 12px 90px;
background:radial-gradient(circle at 15% 12%,rgba(247,147,26,.14),transparent 28%),radial-gradient(circle at 85% 8%,rgba(0,212,255,.11),transparent 30%),#030303}
a{color:#00d4ff}
.rp{max-width:900px;margin:0 auto}
.rp h1{margin:6px 0 4px;font-size:clamp(26px,5.6vw,44px);color:#f7931a;text-shadow:0 0 14px rgba(247,147,26,.7);text-align:center}
.rp .sub{color:#00d4ff;text-align:center;margin:0 0 6px;font-size:clamp(13px,2.6vw,16px)}
.crumbs{text-align:center;font-size:12.5px;color:#9a9a9a;margin:0 0 4px}
.rp-nav{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;justify-content:center;gap:8px;padding:10px 10px calc(10px + env(safe-area-inset-bottom));
background:linear-gradient(0deg,rgba(3,3,3,.98),rgba(3,3,3,.86));border-top:1px solid rgba(247,147,26,.35);box-shadow:0 -10px 24px rgba(0,0,0,.6)}
.rp-nav a,.rp-nav span{flex:1;max-width:200px;text-align:center;padding:10px 8px;border-radius:11px;border:1px solid #f7931a;background:rgba(247,147,26,.12);color:#fff;text-decoration:none;font-size:14px}
.rp-nav span{opacity:.35;border-color:#555;background:transparent}
.rp-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
.pd a.rp-card,.rp-card{display:block;padding:14px;border-radius:15px;border:1px solid #2c2c2c;background:linear-gradient(160deg,#151515,#090909);text-decoration:none;color:#eee;box-shadow:0 10px 24px rgba(0,0,0,.6)}
.rp-card b{display:block;color:#f7931a;font-size:17px;font-weight:normal;margin-bottom:6px;text-shadow:0 0 10px rgba(247,147,26,.4)}
.rp-card span{display:block;font-size:13.5px;line-height:1.5}
.rp-card small{display:block;margin-top:8px;color:#9a9a9a;font-size:12px}
footer{max-width:900px;margin:22px auto 0;text-align:center;color:#8a8a8a;font-size:12.5px;line-height:1.6}
.rp-cards>:last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 6px)}
@media (max-width:720px){.rp-cards{grid-template-columns:1fr}.rp-cards>:last-child:nth-child(odd){width:auto;justify-self:stretch}}
`;

// Times are written in full (UTC); where the page runs code, each also says how long ago it was
const AGO = `<script>(function(){var n=Date.now();document.querySelectorAll('.pd time[data-ago]').forEach(function(t){var d=Date.parse(t.getAttribute('datetime'));if(isNaN(d))return;var m=Math.round((n-d)/6e4);if(m<0)return;t.insertAdjacentText('afterend',' ('+(m<90?m+' min':m<2880?Math.round(m/60)+' h':Math.round(m/1440)+' days')+' ago)');});})();</script>`;

module.exports = {CSS, PAGE_CSS, AGO};
