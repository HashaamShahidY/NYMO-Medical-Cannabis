// Builds the NYMO Medical Cannabis site into ./dist
// Run: node sites/cannabis/build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { icon } from "../../core/icons.mjs";
import { SITE, SUITE, ASSURANCE, NAV, NAV_LINKS, FAQS, WORKFLOW, FEATURES, AUDIENCES, SECURITY, TRUST, PRODUCTS, INTEGRATIONS, IMPLEMENTATION, INNER, ALL_PAGES } from "./content.mjs";
import { rxDemo, hub, mdt, repeats, cd, portal, brand, ai, gp, MOCKS } from "./mocks.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "dist");
const CORE = join(HERE, "..", "..", "core");
const V = Date.now().toString(36);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => s.replace(/<[^>]+>/g, "");
const arrow = icon("arrow");

/* ---------------- logo ---------------- */
const logo = (white = false) => `<a class="logo" href="/" aria-label="${SITE.name} home">
  <svg class="logo-mark" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="9" fill="${white ? "#fff" : "var(--primary)"}"/><path d="M10.5 24V10.5L23.5 24V10.5" fill="none" stroke="${white ? "var(--navy-deep)" : "#fff"}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23.5" cy="10.5" r="3.2" fill="var(--accent)"/></svg>
  <span class="logo-word"><b>NYMO</b><span>Medical Cannabis</span></span></a>`;

/* ---------------- header ---------------- */
function header(path, { demoPage = false } = {}) {
  const groups = NAV.map((g) => {
    const active = g.items.some((i) => i[1] === path);
    return `<div data-menu>
      <button type="button" class="navbtn" aria-expanded="false" aria-controls="mm-${g.id}"${active ? ' aria-current="page"' : ""}>${g.label}${icon("chev")}</button>
      <div class="mega" id="mm-${g.id}"><div class="wrap"><div class="mega-card">
        <div class="mega-col"><h4>${g.label}</h4>${g.items.map((i) => `<a class="mi" href="${i[1]}"${i[1] === path ? ' aria-current="page"' : ""}><span><b>${i[0]}</b><small>${i[2]}</small></span></a>`).join("")}</div>
        <div class="mega-promo"><b>${g.promo.title}</b><p>${g.promo.text}</p><a class="btn btn-white btn-sm" href="${g.promo.href}">${g.promo.cta}${arrow}</a></div>
      </div></div></div>
    </div>`;
  }).join("");
  const links = NAV_LINKS.map((l) => `<a class="navbtn" href="${l[1]}"${l[1] === path ? ' aria-current="page"' : ""}>${l[0]}</a>`).join("");
  const right = demoPage
    ? `<a class="hdr-phone" href="tel:${SITE.tel}" data-loc="header" aria-label="Call us on ${SITE.phone}">${icon("phone")}<span class="hp-num">${SITE.phone}</span><span class="hp-short">Call us</span></a>`
    : `<a class="btn btn-primary btn-sm" href="/book-a-demo/">Book a Demo${arrow}</a>`;
  const drawer = `<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer-top">${logo()}<button type="button" class="burger drawer-close" aria-label="Close menu" style="display:inline-flex">${icon("x")}</button></div>
    <div class="drawer-body">
      ${NAV.map((g) => `<div class="d-acc"><button type="button" data-disclosure aria-expanded="false" aria-controls="dm-${g.id}">${g.label}${icon("chev")}</button>
        <div class="d-panel" id="dm-${g.id}" hidden>${g.items.map((i) => `<a href="${i[1]}">${i[0]}<small>${i[2]}</small></a>`).join("")}</div></div>`).join("")}
      ${NAV_LINKS.map((l) => `<a class="d-link" href="${l[1]}">${l[0]}</a>`).join("")}
      <div class="drawer-foot">
        <a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a>
        <a class="btn btn-outline" href="tel:${SITE.tel}" data-loc="menu">${icon("phone")}Call ${SITE.phone}</a>
        <a class="btn btn-outline" href="${SITE.login}">Log in</a>
      </div>
    </div></div>`;
  return `<a class="skip" href="#main">Skip to main content</a>
<div class="site-top">
  <div class="topbar"><div class="wrap"><span>Talk to our UK team</span><a href="tel:${SITE.tel}" data-loc="topbar">${icon("phone")}${SITE.phone}</a></div></div>
  <header class="hdr"><div class="wrap hdr-in">
    ${logo()}
    <nav class="nav" aria-label="Main">${groups}${links}</nav>
    <div class="hdr-right">
      <a class="hdr-login" href="${SITE.login}">Log in</a>
      ${right}
      <button type="button" class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon("menu")}</button>
    </div>
  </div></header>
</div>${drawer}`;
}

/* ---------------- footer ---------------- */
function footer() {
  const col = (id, title, items) => `<div class="ftr-col"><h2><button type="button" data-disclosure aria-expanded="false" aria-controls="fc-${id}">${title}${icon("chev")}</button></h2><ul id="fc-${id}">${items.map((i) => `<li><a href="${i[1]}">${i[0]}</a></li>`).join("")}</ul></div>`;
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr-cols">
      <div class="ftr-brand">${logo(true)}<p>${SITE.strap}</p>
        <div class="contact"><a href="tel:${SITE.tel}" data-loc="footer">${icon("phone")}${SITE.phone}</a>${SITE.email ? `<a href="mailto:${SITE.email}">${icon("mail")}${SITE.email}</a>` : ""}</div>
        <a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a></div>
      ${col("clinic", "Clinic", NAV[0].items)}
      ${col("rx", "Prescribing and Pharmacy", NAV[1].items.map((i) => [i[0], i[1]]))}
      ${col("co", "Company", [["Patient portal", "/patient-portal/"], ["White-label platforms", "/white-label-clinic-platform/"], ["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"], ["Book a demo", "/book-a-demo/"]])}
      ${col("suite", "NYMO Health Suite", SUITE)}
    </div>
    <div class="assure"><span>Assurance</span>${ASSURANCE.map((a) => `<a href="/security-compliance-integrations/">${icon("shield")}${a}</a>`).join("")}</div>
    <div class="notice"><p>${SITE.notice}</p></div>
    <div class="legal"><p>&copy; ${SITE.year} ${SITE.company}. All rights reserved. <!-- Registered company number and office address: to be supplied by NYMO --></p>
      <ul><li><a href="/privacy-policy/">Privacy policy</a></li><li><a href="/cookie-policy/">Cookie policy</a></li><li><button type="button" data-cookie-settings>Cookie settings</button></li><li><a href="/terms/">Terms</a></li><li><a href="/accessibility/">Accessibility</a></li></ul></div>
  </div>
</footer>
<div class="cookie" id="cookie" role="region" aria-label="Cookie choices">
  <b>Cookies on this site</b>
  <p>We use essential cookies to make this site work. With your permission we also use analytics cookies to see how the site is used. <a href="/cookie-policy/">Cookie policy</a></p>
  <div class="btn-row"><button type="button" class="btn btn-primary btn-sm" data-consent="all">Accept analytics</button><button type="button" class="btn btn-outline btn-sm" data-consent="essential">Essential only</button></div>
</div>`;
}

/* ---------------- page shell ---------------- */
function page({ path, title, meta, body, schema = [], demoPage = false, noindex = false }) {
  const url = SITE.origin + path;
  const org = { "@type": "Organization", "@id": SITE.origin + "/#org", name: SITE.company, brand: SITE.name, url: SITE.origin, telephone: "+44 330 088 7169", logo: SITE.origin + "/assets/logo.svg" };
  const ld = { "@context": "https://schema.org", "@graph": [org, ...schema] };
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(meta)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="en_GB">
<meta name="theme-color" content="#17324D">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/theme.css?v=${V}">
<link rel="stylesheet" href="/assets/nymo-core.css?v=${V}">
<link rel="stylesheet" href="/assets/nymo-premium.css?v=${V}">
<link rel="stylesheet" href="/assets/site.css?v=${V}">
<script>document.documentElement.classList.add("js")</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${header(path, { demoPage })}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
<script src="/assets/nymo-core.js?v=${V}" defer></script>
<script src="/assets/site.js?v=${V}" defer></script>
</body>
</html>`;
}

/* ---------------- shared sections ---------------- */
const eyebrow = (t) => `<p class="eyebrow">${t}</p>`;
const secHead = (eb, h2, lead, center = false) => `<div class="sec-head${center ? " center" : ""} reveal">${center ? "" : "<div>"}${eb ? eyebrow(eb) : ""}<h2>${h2}</h2>${center ? (lead ? `<p class="lead">${lead}</p>` : "") : `</div>${lead ? `<p class="lead">${lead}</p>` : ""}`}</div>`;
const cardLink = (c, i) => `<article class="card card-link reveal" style="--d:${i}"><span class="ic">${icon(c.icon)}</span><h3><a href="${c.l[1]}">${c.t}</a></h3><p>${c.p}</p><span class="link-arrow" aria-hidden="true">${c.l[0]}${arrow}</span></article>`;
const featureCard = (c, i) => `<article class="card reveal" style="--d:${i}"><span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="ic">${icon(c.icon)}</span><h3>${c.t}</h3><p>${c.p}</p><a class="link-arrow" href="${c.l[1]}">${c.l[0]}<span class="sr"> (${c.t})</span>${arrow}</a></article>`;

const trustGrid = () => `<div class="trust">${TRUST.map((t, i) => `<a class="reveal" style="--d:${i}" href="/security-compliance-integrations/"><span class="ic">${icon(t.icon)}</span><span>${t.t}<small>${t.s}</small></span></a>`).join("")}</div>`;
const trustStrip = () => `<section class="sec-tight" aria-label="Assurance"><div class="wrap">${trustGrid()}</div></section>`;
// 3D stage: screen floats in perspective, follows the pointer, casts a soft floor shadow
const stage = (html, ry = -4, rx = 2, max = 2) => `<div class="stage3d" data-tilt="${max}" data-rx="${rx}" data-ry="${ry}"><div class="tilt" style="--rx:${rx}deg;--ry:${ry}deg">${html}</div><div class="stage-floor" aria-hidden="true"></div></div>`;
const TICKER = ["Online patient onboarding", "GP records and summaries", "MDT case management", "Electronic private prescribing", "Repeat prescribing and monitoring", "Pharmacy dispensing", "Controlled drug records", "Patient portal", "White-label clinic platform", "AI documentation with clinician approval"];
const tickList = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ""}>${TICKER.map((t) => `<li>${icon("check")}${t}</li>`).join("")}</ul>`;
const ticker = () => `<div class="ticker" data-ticker><div class="ticker-view"><div class="ticker-track">${tickList(false)}${tickList(true)}</div></div><button type="button" class="ticker-toggle" data-ticker-toggle aria-pressed="false" aria-label="Pause the feature list"><svg class="i-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="i-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></button></div>`;
const globe = (labels = "Clinic,Prescriber,Pharmacy,Patient", extra = "") => `<canvas class="globe" data-globe data-labels="${labels}" ${extra} aria-hidden="true"></canvas>`;
const orbs = () => `<div class="orb a" data-parallax=".12" style="left:-160px;top:30%" aria-hidden="true"></div><div class="orb b" data-parallax=".22" style="right:8%;top:-60px" aria-hidden="true"></div>`;

const WF_GROUPS = [["Onboarding", [0, 1]], ["Assessment", [2, 3]], ["Prescribing", [4]], ["Dispensing", [5]], ["Ongoing care", [6]]];
const wavePts = (n) => Array.from({ length: n }, (_, i) => [6 + i * (88 / (n - 1)), i % 2 ? 62 : 24]);
const wavePath = (pts) => pts.map(([x, y], i) => {
  const X = x * 10, Y = y * 2.5;
  if (!i) return `M${X} ${Y}`;
  const [px, py] = pts[i - 1], PX = px * 10, PY = py * 2.5, dx = (X - PX) / 2;
  return `C${PX + dx} ${PY} ${X - dx} ${Y} ${X} ${Y}`;
}).join(" ");
const stepper = (start = 0, withCta = true, pale = false) => {
  const pts = wavePts(WORKFLOW.length), d = wavePath(pts);
  return `<section class="sec${pale ? " sec-pale" : ""}" aria-labelledby="wf-h"><div class="wrap">
  <div class="panel on-dark reveal" data-stepper>
    ${globe("Clinic,Prescriber,Pharmacy,Patient", 'data-scale=".42" data-cx=".86" data-cy=".1" data-show-labels="false" data-points="180" style="inset:0;width:100%;height:100%;opacity:.55"')}
    <div class="sec-head" style="margin-bottom:0;position:relative;z-index:2"><div>${eyebrow("One connected workflow")}<h2 id="wf-h">From first enquiry to <em>ongoing review</em></h2></div><p class="lead">Select a stage or step to see who does what. Every step happens in the same connected platform.</p></div>
    <div class="wf-groups" role="group" aria-label="Workflow stages" style="--g:${WF_GROUPS.length}">${WF_GROUPS.map(([g, st]) => `<button type="button" data-steps="${st.join(",")}" aria-pressed="${st.includes(start)}">${g}</button>`).join("")}</div>
    <div class="stepper wave" style="--n:${WORKFLOW.length};position:relative;z-index:2">
      <svg class="wave-svg" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wfGrad" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="var(--on-dark)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs><path class="wave-base" d="${d}"/><path class="wave-on" d="${d}" pathLength="100"/></svg>
      <ol role="tablist" aria-label="Workflow steps">
        ${WORKFLOW.map((w, i) => `<li role="presentation" style="--x:${pts[i][0]}%;--y:${pts[i][1]}%"><button type="button" role="tab" id="wf-${i}" aria-controls="wf-panel" aria-selected="${i === start}" tabindex="${i === start ? 0 : -1}" data-title="${w[0]}" data-text="${esc(w[1])}" data-who="${w[2]}"><span class="dot">${String(i + 1).padStart(2, "0")}</span>${w[0]}</button></li>`).join("")}
      </ol>
    </div>
    <div class="step-detail" id="wf-panel" role="tabpanel" aria-live="polite" style="position:relative;z-index:2"><span class="n">0${start + 1}</span><div><b>${WORKFLOW[start][0]}</b><p>${WORKFLOW[start][1]}</p></div><span class="pill who">${WORKFLOW[start][2]}</span></div>
    ${withCta ? `<div class="btn-row" style="margin-top:32px;position:relative;z-index:2"><a class="btn btn-white" href="/book-a-demo/">Book a Demo${arrow}</a></div>` : ""}
  </div>
</div></section>`;
};

const faqBlock = (idx, h2 = "Questions clinics and pharmacies ask us", first = true) => `<section class="sec" aria-labelledby="faq-h"><div class="wrap">
  ${secHead("FAQs", `<span id="faq-h">${h2}</span>`, "", true)}
  <div class="faq reveal">${idx.map((n, i) => {
    const open = first && i === 0;
    return `<div class="faq-item${open ? " open" : ""}"><h3><button type="button" aria-expanded="${open}" aria-controls="faq-${n}" id="faq-b-${n}">${FAQS[n][0]}<span class="pm" aria-hidden="true">${icon("plus")}</span></button></h3>
      <div class="ans" id="faq-${n}" role="region" aria-labelledby="faq-b-${n}" aria-hidden="${!open}"><div><p>${open ? FAQS[n][1] : FAQS[n][1].replace(/<a /g, '<a tabindex="-1" ')}</p></div></div></div>`;
  }).join("")}</div>
</div></section>`;
const faqSchema = (idx) => ({ "@type": "FAQPage", mainEntity: idx.map((n) => ({ "@type": "Question", name: FAQS[n][0], acceptedAnswer: { "@type": "Answer", text: strip(FAQS[n][1]) } })) });

const ctaBand = (h2 = "See how your clinic and pharmacy could <em>work together</em>", p = "Show us how your service runs today. We will walk through onboarding, MDT review, prescribing and dispensing in NYMO.") => `<section class="cta-band on-dark" aria-labelledby="cta-h">
  <canvas class="net" data-network data-density=".4" aria-hidden="true"></canvas>
  <div class="wrap"><div class="reveal"><h2 id="cta-h">${h2}</h2><p class="lead">${p}</p></div>
    <div class="btn-row reveal" style="--d:1"><a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a><a class="btn btn-ghost" href="/book-a-demo/" data-intent="quote">Request a Quote</a>
      <p class="call">or call <a href="tel:${SITE.tel}" data-loc="cta">${SITE.phone}</a></p></div></div>
</section>`;

const securityBlocks = () => `<div class="g4">${SECURITY.map((s, i) => `<article class="card reveal" style="--d:${i}"><span class="ic">${icon(s.icon)}</span><h3>${s.t}</h3><p>${s.p}</p></article>`).join("")}</div>`;
const productsBlock = () => `<div class="prod-grid">${PRODUCTS.map((p, i) => `<div class="tile reveal${p[3] ? " main" : ""}" style="--d:${i}"><span class="badge" aria-hidden="true">${p[2]}</span><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <div class="logos reveal" aria-label="Works with"><span>Works with</span>${INTEGRATIONS.map((x) => `<b>${x}</b>`).join("")}</div>`;

/* ================= HOMEPAGE ================= */
function home() {
  const faqIdx = FAQS.map((_, i) => i);
  const body = `
<section class="hero on-dark" aria-labelledby="h1">
  <canvas class="net" data-network data-density=".45" aria-hidden="true"></canvas>${orbs()}
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow-pill rise">Medical cannabis clinic and pharmacy software</span>
      <h1 id="h1" class="rise r2">Connected software for <em>medical cannabis clinics and pharmacies</em></h1>
      <p class="lead rise r3">Bring patient onboarding, GP records, MDT review, specialist prescribing and pharmacy dispensing into one connected platform.</p>
      <div class="btn-row rise r4"><a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a><a class="btn btn-ghost" href="/clinic-management-software/">Explore the Platform</a></div>
      <p class="small rise r4">For healthcare organisations, prescribers and pharmacies in the UK.</p>
    </div>
    <div class="hero-visual rise r3">
      ${globe("Clinic,Prescriber,Pharmacy,Patient", 'data-scale=".37" data-cx=".56" data-cy=".46"')}
      <div class="stage3d" data-tilt="3" data-rx="3" data-ry="-7"><div class="tilt" style="--rx:3deg;--ry:-7deg">${rxDemo(true, true)}</div><div class="stage-floor" aria-hidden="true"></div></div>
      <div class="chip3d c1" aria-hidden="true"><span class="ic">${icon("history")}</span><span>Audit trail<small>Every change recorded</small></span></div>
      <div class="chip3d c2" aria-hidden="true"><span class="ic">${icon("server")}</span><span>UK data hosting<small>Handled under UK GDPR</small></span></div>
      <span class="globe-hint" aria-hidden="true">Move or tap the network</span>
    </div>
  </div>
  ${ticker()}
</section>
${trustStrip()}

<section class="sec sec-pale" aria-labelledby="conn-h"><div class="wrap split">
  <div class="prose reveal">${eyebrow("One connected platform")}<h2 id="conn-h">Your clinic and pharmacy, working from the same information</h2>
    <p class="lead" style="margin-top:18px">In many services, the clinic has one system, the pharmacy has another and the patient rings both to ask where their prescription is. Staff retype details, chase updates and answer the same question twice.</p>
    <p class="lead">NYMO connects clinic records, prescribing and dispensing. Each team sees the information it needs, and everyone can follow a prescription from decision to delivery.</p>
    <a class="link-arrow" href="/clinic-management-software/">See the clinic platform${arrow}</a></div>
  <div class="reveal" style="--d:1">${stage(hub(), -3, 2, 2)}</div>
</div></section>

<section class="sec" aria-labelledby="who-h"><div class="wrap">
  ${secHead("Who we support", `<span id="who-h">Built for every part of a medical cannabis service</span>`, "From the first registration to the pharmacy shelf, each team works in the same connected system.")}
  <div class="g4">${AUDIENCES.map(cardLink).join("")}</div>
</div></section>

${stepper(0, true)}

<section class="sec sec-pale" aria-labelledby="feat-h"><div class="wrap">
  ${secHead("Platform features", `<span id="feat-h">The daily work of your service, in one place</span>`, "Onboarding, records, appointments, prescribing, stock and payments, without separate systems or spreadsheets.")}
  <div class="g3">${FEATURES.map(featureCard).join("")}</div>
</div></section>

<section class="sec sec-dark on-dark" aria-labelledby="spec-h">${orbs()}<div class="wrap">
  ${secHead("Specialist capabilities", `<span id="spec-h">Made for the checks this <em>sector depends on</em></span>`, "Every screen below uses made-up patients. Click inside to try it.")}
  <div class="split"><div class="prose reveal"><h3>MDT decisions you can find again</h3><p class="lead">Build a case list, share the clinical evidence and record who was involved, what was decided and why. The decision stays on the patient's record.</p><a class="link-arrow" href="/mdt-management/">Explore MDT management${arrow}</a></div><div class="reveal" style="--d:1">${stage(mdt())}</div></div>
  <div class="split rev"><div class="prose reveal"><h3>Repeat requests linked to clinical review</h3><p class="lead">See which patients are due a review before their next prescription. Follow-up forms give the prescriber up-to-date information to make a decision.</p><a class="link-arrow" href="/repeat-prescribing-monitoring/">Explore repeat prescribing and monitoring${arrow}</a></div><div class="reveal" style="--d:1">${stage(repeats(), 4)}</div></div>
  <div class="split"><div class="prose reveal"><h3>Controlled drug dispensing with clear records</h3><p class="lead">NYMO PMR helps pharmacies record controlled drug dispensing, follow batches and expiry dates, and raise purchase orders from the same system.</p><a class="link-arrow" href="/dispensing-inventory/">Explore dispensing and inventory${arrow}</a></div><div class="reveal" style="--d:1">${stage(cd())}</div></div>
</div></section>

<section class="sec sec-pale" aria-labelledby="portal-h"><div class="wrap split">
  <div class="reveal">${portal()}</div>
  <div class="prose reveal" style="--d:1">${eyebrow("Patient portal")}<h2 id="portal-h">Fewer \u201cwhere is my prescription?\u201d calls</h2>
    <p class="lead" style="margin-top:18px">Patients want to know what is happening and what they need to do next. The NYMO Patient Portal gives them one secure place to check.</p>
    <ul class="ticks">${["Complete forms and consent", "Book and join appointments", "Request a repeat prescription", "Follow prescription progress", "Receive messages and documents"].map((x) => `<li>${x}</li>`).join("")}</ul>
    <a class="link-arrow" href="/patient-portal/">See the patient portal${arrow}</a></div>
</div></section>

<section class="sec" aria-labelledby="wl-h"><div class="wrap"><div class="split wl-panel" style="border-radius:var(--radius-panel);padding:56px">
  <div class="prose reveal">${eyebrow("White-label clinic platform")}<h2 id="wl-h">Launch your clinic under your own brand</h2>
    <p class="lead" style="margin-top:18px">Give patients a website, online registration and portal that carry your name, with NYMO working behind the scenes. Your brand stays in front, and your team works from one connected system.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team${arrow}</a><a class="link-arrow" href="/white-label-clinic-platform/">Explore white-label platforms${arrow}</a></div></div>
  <div class="reveal" style="--d:1">${brand()}</div>
</div></div></section>

<section class="sec sec-pale" aria-labelledby="ai-h"><div class="wrap split">
  <div class="prose reveal">${eyebrow("AI documentation")}<h2 id="ai-h">Spend less time writing notes and GP letters</h2>
    <p class="lead" style="margin-top:18px">NYMO Smart AI helps turn consultations into structured draft notes and letters. Your clinician checks, edits and approves every document.</p>
    <p class="callout">The AI does not assess eligibility or make prescribing decisions. Those stay with your clinicians.</p>
    <a class="link-arrow" href="/ai-clinical-documentation/">How NYMO Smart AI works${arrow}</a></div>
  <div class="reveal" style="--d:1">${stage(ai())}</div>
</div></section>

<section class="sec sec-dark on-dark" aria-labelledby="prod-h">${orbs()}<div class="wrap">
  ${secHead("Connected NYMO products", `<span id="prod-h">Start with your clinic or pharmacy, <em>then connect the rest</em></span>`, "Each product works on its own. Together they share one record.")}
  ${productsBlock()}
</div></section>

<section class="sec sec-pale" aria-labelledby="sec-h"><div class="wrap">
  ${secHead("Security and governance", `<span id="sec-h">Records that stand up to scrutiny</span>`, "")}
  ${securityBlocks()}
  <p class="reveal" style="margin-top:28px"><a class="link-arrow" href="/security-compliance-integrations/">Read about security and compliance${arrow}</a></p>
</div></section>

<section class="sec" aria-labelledby="impl-h"><div class="wrap">
  ${secHead("Implementation", `<span id="impl-h">Get set up with help from a UK team</span>`, "")}
  <ol class="steps4">${IMPLEMENTATION.map((s, i) => `<li class="reveal" style="--d:${i}"><b>${s[0]}</b><p>${s[1]}</p></li>`).join("")}</ol>
  <div class="btn-row reveal" style="margin-top:32px"><a class="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team${arrow}</a></div>
</div></section>

${faqBlock(faqIdx)}
${ctaBand()}`;
  return page({
    path: "/", title: "Medical Cannabis Clinic Software UK | NYMO Medical Cannabis",
    meta: "Connected software for UK medical cannabis clinics, prescribers and pharmacies. Manage onboarding, GP records, MDT review, prescribing and dispensing.",
    body,
    schema: [
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ],
  });
}

/* ================= INNER PAGES (shared parts) ================= */
const PAGE_BY_SLUG = Object.fromEntries(INNER.map((p) => [p.slug, p]));
const crumbSchema = (path, name) => ({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.origin + "/" }, { "@type": "ListItem", position: 2, name, item: SITE.origin + path }] });
const pageHero = (p, lead, extra = "") => `<section class="phero on-dark" aria-labelledby="h1">
  <canvas class="net" data-network data-density=".45" aria-hidden="true"></canvas>${orbs()}
  <div class="wrap"><div class="phero-copy">
    <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li>${p.group ? `<li>${p.group}</li>` : ""}<li aria-current="page">${p.h1}</li></ol></nav>
    <h1 id="h1" class="rise">${p.h1}</h1><p class="lead rise r2">${lead}</p>
    ${extra || `<div class="btn-row rise r3"><a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a><a class="btn btn-ghost" href="/book-a-demo/" data-intent="speak">Speak to Our Team</a></div>`}
  </div><div class="globe-box rise r3">${globe(p.labels || "Clinic,Prescriber,Pharmacy,Patient", 'data-scale=".38"')}</div>
  </div></section>`;
const NAV_DESC = Object.fromEntries(NAV.flatMap((g) => g.items.map((i) => [i[1], i]))); NAV_DESC["/security-compliance-integrations/"] = ["Security", "/security-compliance-integrations/", "Assurance, data protection, access controls and connected systems"]; NAV_DESC["/pricing/"] = ["Pricing", "/pricing/", "Plans for clinics, pharmacies and combined services"];
const related = (slugs) => `<section class="sec sec-pale" aria-labelledby="rel-h"><div class="wrap">
  ${secHead("Related", `<span id="rel-h">Explore more of the platform</span>`, "")}
  <div class="g3">${slugs.map((s, i) => { const n = NAV_DESC[s]; return `<article class="card card-link reveal" style="--d:${i}"><h3><a href="${n[1]}">${n[0]}</a></h3><p>${n[2]}.</p><span class="link-arrow" aria-hidden="true">Read more${arrow}</span></article>`; }).join("")}</div>
</div></section>`;

function inner(p) {
  const s = p.section;
  let mockHtml = p.mock && MOCKS[p.mock] ? MOCKS[p.mock]() : "";
  let main;
  if (p.mock === "security") {
    main = `<section class="sec" aria-labelledby="s-h"><div class="wrap">${secHead("Security and governance", `<span id="s-h">${s.h2}</span>`, s.p[0])}${securityBlocks()}</div></section>
${trustStrip()}
<section class="sec sec-pale" aria-labelledby="int-h"><div class="wrap">${secHead("Integrations", `<span id="int-h">Start with your clinic or pharmacy, then connect the rest</span>`, "")}${productsBlock()}</div></section>`;
  } else {
    main = `<section class="sec" aria-labelledby="s-h"><div class="wrap split">
  <div class="prose reveal">${eyebrow(p.group || "Overview")}<h2 id="s-h">${s.h2}</h2>${s.p.map((x, i) => `<p class="lead"${i === 0 ? ' style="margin-top:18px"' : ""}>${x}</p>`).join("")}
    ${s.ticks ? `<ul class="ticks">${s.ticks.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${s.callout ? `<p class="callout">${s.callout}</p>` : ""}
    <div class="btn-row"><a class="btn btn-primary" href="/book-a-demo/">Book a Demo${arrow}</a></div></div>
  <div class="reveal" style="--d:1">${p.mock === "portal" || p.mock === "brand" ? mockHtml : stage(mockHtml)}</div>
</div></section>`;
  }
  const feats = p.features.length ? `<section class="sec sec-pale" aria-labelledby="f-h"><div class="wrap">${secHead("Features", `<span id="f-h">The daily work of your service, in one place</span>`, "")}<div class="g3">${p.features.map((i, k) => featureCard(FEATURES[i], k)).join("")}</div></div></section>` : "";
  const body = `${pageHero(p, p.lead)}
${main}
${stepper(p.step, false, !p.features.length)}
${feats}
${related(p.related)}
${faqBlock(p.faqs, "Common questions")}
${ctaBand()}`;
  return page({ path: p.slug, title: p.title, meta: p.meta, body, schema: [crumbSchema(p.slug, p.h1), faqSchema(p.faqs)] });
}

/* ================= PRICING ================= */
function pricing() {
  const p = { slug: "/pricing/", h1: "Pricing for clinics, pharmacies and combined services", group: null };
  const plans = [
    ["Clinic", "For medical cannabis clinics and online clinics.", ["NYMO Clinic and NYMO Rx", "Onboarding, GP records and MDT", "Appointments, video and payments", "Patient portal"]],
    ["Pharmacy", "For dispensing pharmacies.", ["NYMO PMR", "Prescriptions and status updates", "Stock by batch and expiry", "Controlled drug records"]],
    ["Clinic and pharmacy", "For services that run both, or work with a partner pharmacy.", ["NYMO Clinic, NYMO Rx and NYMO PMR", "One shared patient record", "Status visible to clinic, pharmacy and patient", "Combined reporting"]],
  ];
  const mods = [["NYMO Smart AI", "Draft notes and letters for clinician approval"], ["White-label website and portal", "Your brand on the website, onboarding and portal"], ["NYMO Pay", "Payments for appointments and prescriptions"], ["Data migration", "Help importing your existing records"]];
  const body = `${pageHero(p, "The price depends on whether you need clinic software, pharmacy software or both, and on the size of your team. Build your setup below and we will send a quote.", `<div class="btn-row rise r3"><a class="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote${arrow}</a><a class="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>`)}
<section class="sec" aria-labelledby="plans-h"><div class="wrap">
  ${secHead("Plans", `<span id="plans-h">Three ways to start</span>`, "Every plan includes UK hosting, role-based access, an audit trail and UK-based support.")}
  <div class="g3 plan-cards">${plans.map((x, i) => `<article class="card reveal" style="--d:${i}"><h3>${x[0]}</h3><p>${x[1]}</p><ul>${x[2].map((l) => `<li>${icon("check")}${l}</li>`).join("")}</ul><a class="btn btn-outline" style="margin-top:auto" href="/book-a-demo/?package=${encodeURIComponent(x[0])}" data-intent="quote">Request a quote<span class="sr"> for ${x[0]}</span></a></article>`).join("")}</div>
</div></section>
<section class="sec sec-pale" aria-labelledby="qb-h"><div class="wrap">
  ${secHead("Quote builder", `<span id="qb-h">Build your setup</span>`, "Choose what you need. We will confirm the price in your quote.")}
  <form class="qb" data-quote onsubmit="return false">
    <div class="qb-card">
      <fieldset><legend class="qb-step"><i>1</i>What kind of service do you run?</legend>
        <div class="svc-grid">${[["Clinic", "Clinic software and prescribing"], ["Pharmacy", "Dispensing, stock and CD records"], ["Clinic and pharmacy", "Both, on one shared record"]].map((s, i) => `<label class="svc" data-svc-card><input type="radio" name="svc" value="${s[0]}"${i === 2 ? " checked" : ""}><b>${s[0]}</b><small>${s[1]}</small></label>`).join("")}</div></fieldset>
      <fieldset><legend class="qb-step"><i>2</i>How many people will use NYMO?</legend>
        <div class="range"><label class="sr" for="qsize">Number of users</label><input id="qsize" type="range" min="1" max="30" value="5" data-q-size><output for="qsize" data-q-size-out>5 users</output></div></fieldset>
      <fieldset style="margin-bottom:0"><legend class="qb-step"><i>3</i>Add what you need</legend>
        <div class="mods">${mods.map((m) => `<label class="mod"><input type="checkbox" name="mod" value="${m[0]}"><span><b>${m[0]}</b><small>${m[1]}</small></span></label>`).join("")}</div></fieldset>
    </div>
    <aside class="qb-sum on-dark" aria-labelledby="sum-h"><p class="eyebrow">Your setup</p><h2 id="sum-h">Quote summary</h2><div data-q-summary aria-live="polite"></div>
      <a class="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link>Request a quote for this setup${arrow}</a>
      <p class="fine">Prices exclude VAT. Your price is confirmed in your quote.</p></aside>
  </form>
</div></section>
${faqBlock([9, 3, 4, 7], "Pricing questions")}
${ctaBand()}`;
  return page({ path: p.slug, title: "Pricing | NYMO Medical Cannabis", meta: "Plans for medical cannabis clinics, pharmacies and combined services. Build your setup and request a quote from NYMO's UK team.", body, schema: [crumbSchema("/pricing/", "Pricing"), faqSchema([9, 3, 4, 7])] });
}

/* ================= BOOK A DEMO ================= */
function bookDemo() {
  const f = (id, label, type, ac, ph, extra = "") => `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" required aria-describedby="${id}-err" placeholder="${ph}" ${extra}><p class="err" id="${id}-err">${icon("alert", "inl")}<span></span></p></div>`;
  const body = `<section class="phero demo on-dark" aria-labelledby="h1"><canvas class="net" data-network data-density=".4" aria-hidden="true"></canvas>${orbs()}<div class="wrap">
  <div class="phero-copy">
    <nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">Book a demo</li></ol></nav>
    <h1 id="h1" class="rise">See your clinic and pharmacy <em>working on NYMO</em></h1>
    <p class="lead rise r2">Show us how your service runs today. We will walk through onboarding, MDT review, prescribing and dispensing in NYMO.</p>
    <ul class="tick-chips rise r3">${["Tailored to your service", "Clinic, pharmacy or both", "Made-up patient data only", "UK-based team"].map((t) => `<li>${icon("check")}${t}</li>`).join("")}</ul>
    <ol class="next-steps rise r3">
      <li><span><b>Send your details</b>Four fields, nothing else needed.</span></li>
      <li><span><b>We call you</b>A member of our UK team calls to find a time that suits you.</span></li>
      <li><span><b>Your demo</b>We show the parts that matter to your clinic, prescribers or pharmacy.</span></li>
    </ol>
    <div class="call-box rise r4"><span class="ic">${icon("phone")}</span><div><small>Prefer to talk now?</small><a href="tel:${SITE.tel}" data-loc="demo-page">${SITE.phone}</a></div></div>
  </div>
  <div class="form-card rise r2">
    <h2 data-intent-text='{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}'>Book a demo</h2>
    <p class="form-warn" role="note">${icon("alert")}For healthcare organisations only. We cannot arrange prescriptions.</p>
    <form data-demo-form novalidate data-endpoint="">
      <div class="err-summary" tabindex="-1" role="alert"><b>There is a problem</b><ul></ul></div>
      ${f("name", "Full name", "text", "name", "Dr Alex Morgan")}
      ${f("business", "Business name", "text", "organization", "Harbourside Clinic")}
      ${f("phone", "Telephone number", "tel", "tel", "07700 900123", 'inputmode="tel"')}
      ${f("email", "Email address", "email", "email", "alex@yourclinic.co.uk")}
      <input type="hidden" name="website"><input type="hidden" name="source_page"><input type="hidden" name="source_button"><input type="hidden" name="intent"><input type="hidden" name="campaign"><input type="hidden" name="package">
      <div class="form-foot"><button type="submit" class="btn btn-primary"><span>Send my details</span>${icon("arrow")}</button>
        <p class="privacy-note">${icon("lock")}<span>We only use your details to contact you about NYMO. See our <a href="/privacy-policy/">privacy policy</a>.</span></p></div>
    </form>
  </div>
</div></section>
${faqBlock([1, 9, 0], "Before you book")}`;
  return page({ path: "/book-a-demo/", title: "Book a Demo | NYMO Medical Cannabis", meta: "Book a demo of NYMO's connected software for medical cannabis clinics, prescribers and pharmacies. Call 0330 088 7169 or send your details.", body, demoPage: true, schema: [crumbSchema("/book-a-demo/", "Book a demo"), faqSchema([1, 9, 0])] });
}

/* ================= UTILITY PAGES ================= */
function utility(path, h1, title, intro, sections, { noindex = false } = {}) {
  const body = `<section class="phero compact on-dark"><div class="wrap"><nav aria-label="Breadcrumb"><ol class="crumbs"><li><a href="/">Home</a></li><li aria-current="page">${h1}</li></ol></nav><h1 id="h1">${h1}</h1><p class="lead">${intro}</p></div></section>
<section class="sec"><div class="wrap legal-body">${sections}</div></section>`;
  return page({ path, title, meta: intro, body, noindex, schema: noindex ? [] : [crumbSchema(path, h1)] });
}
const TBC = (what) => `<p class="todo">${what} to be supplied by ${SITE.company} before launch.</p>`;

/* ================= WRITE ================= */
rmSync(OUT, { recursive: true, force: true });
const write = (p, html) => { const f = join(OUT, p, p.endsWith(".html") ? "" : "index.html"); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); };

write("/", home());
INNER.forEach((p) => write(p.slug, inner(p)));
write("/pricing/", pricing());
write("/book-a-demo/", bookDemo());
write("/thank-you/", utility("/thank-you/", "Thank you, we have your details", "Thank you | NYMO Medical Cannabis",
  "A member of our UK team will call you to arrange a time.",
  `<h2>What happens next</h2><p>We will call you on the number you gave us. <!-- Call-back timing to be confirmed by NYMO sales --> If you would rather talk now, call <a href="tel:${SITE.tel}" data-loc="thank-you">${SITE.phone}</a>.</p><p>${SITE.notice}</p><p><a class="btn btn-primary" href="/">Back to the homepage${arrow}</a></p>`, { noindex: true }));
write("/privacy-policy/", utility("/privacy-policy/", "Privacy policy", "Privacy policy | NYMO Medical Cannabis", "How Nymo Health Ltd collects and uses personal information on this website.",
  `${TBC("The approved privacy policy")}<h2>Enquiries from this website</h2><p>When you send the demo or quote form we collect your name, business name, telephone number and email address, plus the page and button you used. We use them only to contact you about NYMO.</p><h2>Patient information</h2><p>This website does not ask for health information. ${SITE.notice}</p>`));
write("/cookie-policy/", utility("/cookie-policy/", "Cookie policy", "Cookie policy | NYMO Medical Cannabis", "The cookies this website uses and how to change your choice.",
  `<h2>Essential</h2><p>We store your cookie choice so we do not ask again.</p><h2>Analytics</h2><p>Only with your permission, we measure page visits, demo and quote requests, phone clicks and form errors to improve the site.</p><p><button type="button" class="btn btn-outline" data-cookie-settings>Change cookie settings</button></p>${TBC("The full list of cookies")}`));
write("/terms/", utility("/terms/", "Terms of use", "Terms | NYMO Medical Cannabis", "The terms that apply to using this website.", `${TBC("The approved website terms")}<p>${SITE.notice}</p>`));
write("/accessibility/", utility("/accessibility/", "Accessibility statement", "Accessibility | NYMO Medical Cannabis", "We want everyone to be able to use this website.",
  `<h2>Our standard</h2><p>This website is built to meet WCAG 2.2 level AA. You can use it with a keyboard alone, every form field has a label, focus is always visible and animation stops if your device asks for reduced motion.</p><h2>Tell us about a problem</h2><p>If something does not work for you, call <a href="tel:${SITE.tel}">${SITE.phone}</a> and we will help.</p>${TBC("The dated compliance statement")}`));
write("404.html", page({ path: "/404/", title: "Page not found | NYMO Medical Cannabis", meta: "Page not found", noindex: true,
  body: `<section class="phero compact on-dark"><canvas class="net" data-network aria-hidden="true"></canvas><div class="wrap"><h1 id="h1">We cannot find that page</h1><p class="lead">It may have moved. Try one of these instead.</p><div class="btn-row"><a class="btn btn-primary" href="/">Homepage${arrow}</a><a class="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div></div></section>${related(["/clinic-management-software/", "/prescribing-software/", "/dispensing-inventory/"])}` }));

// XML sitemap (thank-you excluded) + robots
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ALL_PAGES.map((p) => `  <url><loc>${SITE.origin}${p[0]}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /thank-you/\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);

// assets
mkdirSync(join(OUT, "assets"), { recursive: true });
copyFileSync(join(CORE, "nymo-core.css"), join(OUT, "assets/nymo-core.css"));
copyFileSync(join(CORE, "nymo-premium.css"), join(OUT, "assets/nymo-premium.css"));
copyFileSync(join(CORE, "nymo-core.js"), join(OUT, "assets/nymo-core.js"));
["theme.css", "site.css", "site.js"].forEach((f) => copyFileSync(join(HERE, f), join(OUT, "assets", f)));
writeFileSync(join(OUT, "assets/logo.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><rect width="34" height="34" rx="9" fill="#0F6B68"/><path d="M10.5 24V10.5L23.5 24V10.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23.5" cy="10.5" r="3.2" fill="#F2B84B"/></svg>`);

console.log(`Built ${2 + INNER.length + 7} pages into ${OUT}`);
