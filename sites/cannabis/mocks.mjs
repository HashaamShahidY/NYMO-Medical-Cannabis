// Interactive product screens, built in HTML with made-up patients.
// Product names and strengths are never shown: they are replaced with a hatched bar.
import { icon } from "../../core/icons.mjs";

const redact = (w = 90) => `<span class="redact" style="width:${w}px" aria-label="Hidden"></span>`;
const bar = (app, meta, pmr = false) => `<div class="scr-bar"><span class="app${pmr ? " pmr" : ""}"><i aria-hidden="true">${pmr ? "P" : "N"}</i>${app}</span><span class="meta">${meta}</span></div>`;

export const rxDemo = (onDark = true, stacked = false) => `
<div class="rx-demo${onDark ? " on-dark" : ""}${stacked ? " stacked" : ""}" data-rx-demo>
  <div class="rx-top"><span class="live-pill">Live demo: move the prescription</span><span class="rx-hint">Same made-up prescription, two connected systems</span></div>
  <div class="rx-grid">
    <div class="screen rx-clinic">
      ${bar("NYMO Clinic", "Harbourside Clinic")}
      <div class="scr-body">
        <div class="rx-head"><div><div class="scr-title">Leah Morgan</div><div class="scr-sub">NX-20418 · Dr S. Hale</div></div><span class="pill pill-info" data-clinic-status>Approved by prescriber</span></div>
        <dl class="kv"><dt>Item</dt><dd>${redact(92)} <span class="redact-note">hidden</span></dd><dt>MDT</dt><dd>Decision recorded</dd></dl>
        <ol class="tl" data-tl="clinic">
          <li>Approved by prescriber<small></small></li>
          <li>Sent to pharmacy<small>Pending</small></li>
          <li>Clinical check<small>Pending</small></li>
          <li>Dispensed<small>Pending</small></li>
          <li>Dispatched<small>Pending</small></li>
        </ol>
        <button type="button" class="mini-btn" data-act="clinic">${icon("arrow")}<span>Send to pharmacy</span></button>
      </div>
    </div>
    <div class="rx-link" aria-hidden="true"><i></i></div>
    <div class="screen rx-pmr">
      ${bar("NYMO PMR", "Northgate Pharmacy", true)}
      <div class="scr-body">
        <div class="scr-title">Incoming prescriptions</div>
        <table class="tbl" style="margin-top:8px">
          <thead><tr><th scope="col">Ref</th><th scope="col">Patient</th><th scope="col">Status</th></tr></thead>
          <tbody>
            <tr data-pmr-row class="rx-row"><td>NX-20418</td><td>L. Morgan</td><td><span class="pill pill-grey" data-pmr-status>Not received</span></td></tr>
            <tr><td>NX-20411</td><td>D. Price</td><td><span class="pill pill-ok">Dispatched</span></td></tr>
            <tr><td>NX-20407</td><td>P. Nair</td><td><span class="pill pill-info">Clinical check</span></td></tr>
          </tbody>
        </table>
        <button type="button" class="mini-btn" data-act="pmr" disabled>${icon("check")}<span>Waiting for clinic</span></button>
      </div>
    </div>
  </div>
  <p class="sr" aria-live="polite" data-live></p>
</div>`;

export const hub = () => `
<div class="hub" data-hub>
  <svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <line data-k="clinic" x1="50" y1="50" x2="50" y2="13"/><line data-k="prescriber" x1="50" y1="50" x2="87" y2="50"/>
    <line data-k="pharmacy" x1="50" y1="50" x2="50" y2="87"/><line data-k="patient" x1="50" y1="50" x2="13" y2="50"/>
  </svg>
  <div class="hub-core">Shared patient record<small>NYMO Clinic · Rx · PMR</small></div>
  <button type="button" class="hub-node" style="left:50%;top:13%" data-k="clinic" data-label="Clinic" data-sees="onboarding, appointments, GP history and the MDT case list."><span class="ic">${icon("clinic")}</span>Clinic</button>
  <button type="button" class="hub-node" style="left:84%;top:50%" data-k="prescriber" data-label="Prescriber" data-sees="the history, evidence and MDT decision before prescribing."><span class="ic">${icon("user")}</span>Prescriber</button>
  <button type="button" class="hub-node" style="left:50%;top:87%" data-k="pharmacy" data-label="Pharmacy" data-sees="the prescription, its status, stock, batches and controlled drug records."><span class="ic">${icon("pharmacy")}</span>Pharmacy</button>
  <button type="button" class="hub-node" style="left:16%;top:50%" data-k="patient" data-label="Patient" data-sees="their forms, appointments, repeat requests and prescription progress."><span class="ic">${icon("mobile")}</span>Patient</button>
</div>
<p class="hub-cap" aria-live="polite"></p>`;

export const mdt = () => `
<div class="screen" data-mdt>
  ${bar("NYMO Clinic · MDT", "Case review · Thursday")}
  <div class="scr-body mdt-grid">
    <div>
      <div class="scr-title">Case list</div>
      <table class="tbl" style="margin-top:6px">
        <thead><tr><th scope="col">Patient</th><th scope="col">Evidence</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr data-row tabindex="0" data-name="Leah Morgan"><td>Leah Morgan</td><td>3 of 3</td><td><span class="pill pill-warn">To review</span></td></tr>
          <tr data-row tabindex="0" data-name="Daniel Price"><td>Daniel Price</td><td>3 of 3</td><td><span class="pill pill-warn">To review</span></td></tr>
          <tr data-row tabindex="0" data-name="Priya Nair"><td>Priya Nair</td><td>2 of 3</td><td><span class="pill pill-warn">To review</span></td></tr>
        </tbody>
      </table>
    </div>
    <div class="mdt-side">
      <div class="scr-title" data-mdt-name>Leah Morgan</div>
      <ul class="evid"><li>${icon("check")}GP summary</li><li>${icon("check")}Specialist assessment</li><li>${icon("check")}Pharmacist review</li></ul>
      <div class="scr-sub" style="margin:10px 0 6px">Outcome</div>
      <div class="seg" role="group" aria-label="MDT outcome">
        <button type="button" data-decision aria-pressed="false" data-reason="Evidence reviewed. Prescriber to proceed with the agreed plan.">Supported</button>
        <button type="button" data-decision aria-pressed="false" data-reason="Further GP history requested before the next review.">More information</button>
      </div>
      <button type="button" class="mini-btn" data-mdt-record disabled style="margin-top:10px">${icon("record")}<span>Record decision</span></button>
      <div class="mdt-out" data-mdt-out aria-live="polite"></div>
    </div>
  </div>
</div>`;

export const repeats = () => `
<div class="screen" data-repeats>
  ${bar("NYMO Rx · Repeat requests", "Harbourside Clinic")}
  <div class="scr-body">
    <div class="rx-head"><div class="scr-title">Requests this week</div>
      <div class="seg" role="group" aria-label="Filter requests"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="due" aria-pressed="false">Due review</button><button type="button" data-f="ready" aria-pressed="false">Ready</button></div></div>
    <table class="tbl" style="margin-top:8px">
      <thead><tr><th scope="col">Patient</th><th scope="col">Next review</th><th scope="col">Status</th><th scope="col"><span class="sr">Action</span></th></tr></thead>
      <tbody>
        <tr data-s="due"><td>Daniel Price</td><td>Overdue · 2 Dec</td><td><span class="pill pill-warn">Review due</span></td><td><button type="button" class="mini-btn ghost" data-send-form>Send form</button></td></tr>
        <tr data-s="ready"><td>Leah Morgan</td><td>12 Mar</td><td><span class="pill pill-ok">Ready for prescriber</span></td><td><span class="scr-sub">Form returned</span></td></tr>
        <tr data-s="due"><td>Priya Nair</td><td>22 Dec</td><td><span class="pill pill-warn">Review due</span></td><td><button type="button" class="mini-btn ghost" data-send-form>Send form</button></td></tr>
        <tr data-s="ready"><td>Omar Haddad</td><td>4 Feb</td><td><span class="pill pill-ok">Ready for prescriber</span></td><td><span class="scr-sub">Form returned</span></td></tr>
      </tbody>
    </table>
    <p class="scr-sub" style="margin-top:10px">${icon("alert", "inl")}A prescriber reviews every request before anything is issued.</p>
  </div>
</div>`;

export const cd = () => `
<div class="screen" data-cd>
  ${bar("NYMO PMR · Stock and CD register", "Northgate Pharmacy", true)}
  <div class="scr-body">
    <table class="tbl">
      <thead><tr><th scope="col">Item</th><th scope="col">Batch</th><th scope="col">Expiry</th><th scope="col">Qty</th><th scope="col">Status</th></tr></thead>
      <tbody>
        <tr data-row tabindex="0" data-batch="B-24117" data-exp="30 Jun 2027" data-qty="148" data-last="Dispensed NX-20411 · R. Cole"><td>${redact(70)}</td><td>B-24117</td><td>06/27</td><td>148</td><td><span class="pill pill-ok">In stock</span></td></tr>
        <tr data-row tabindex="0" data-batch="B-23988" data-exp="31 Jan 2027" data-qty="12" data-last="Dispensed NX-20396 · R. Cole"><td>${redact(58)}</td><td>B-23988</td><td>01/27</td><td>12</td><td><span class="pill pill-warn">Low stock</span> <button type="button" class="mini-btn ghost" data-po>Raise PO</button></td></tr>
        <tr data-row tabindex="0" data-batch="B-23601" data-exp="28 Feb 2027" data-qty="64" data-last="Received from wholesaler · A. Grant"><td>${redact(80)}</td><td>B-23601</td><td>02/27</td><td>64</td><td><span class="pill pill-ok">In stock</span></td></tr>
      </tbody>
    </table>
    <div class="cd-detail" data-cd-detail aria-live="polite"></div>
    <p class="redact-note" style="margin-top:8px">Product names and strengths hidden in this example.</p>
  </div>
</div>`;

export const portal = () => `
<div class="phones" data-portal>
  <div class="phone"><div class="phone-in"><div class="phone-notch"></div>
    <div class="ph-head"><b>Harbourside Clinic</b><span>Hello, Leah</span></div>
    <div class="ph-body">
      <div class="ph-card"><div class="ph-label">Your prescription</div>
        <ol class="tl"><li class="done">Approved<small>Mon 15 Dec</small></li><li class="done">At the pharmacy<small>Mon 15 Dec</small></li><li class="now">Dispensed<small>Today</small></li><li>Dispatched<small>Next</small></li></ol>
      </div>
      <button type="button" class="mini-btn ph-btn" data-repeat-req>${icon("repeat")}<span>Request a repeat</span></button>
      <p class="ph-status" data-repeat-status hidden role="status">${icon("check")}Request sent. A prescriber will review it before anything is issued.</p>
    </div></div></div>
  <div class="phone ph-2"><div class="phone-in"><div class="phone-notch"></div>
    <div class="ph-head"><b>To do</b><span data-tasks-left>3 to do</span></div>
    <div class="ph-body">
      <button type="button" class="ph-task" data-task aria-pressed="false"><i>${icon("check")}</i>Complete follow-up form</button>
      <button type="button" class="ph-task" data-task aria-pressed="false"><i>${icon("check")}</i>Sign updated consent</button>
      <button type="button" class="ph-task" data-task aria-pressed="false"><i>${icon("check")}</i>Join video appointment, Thu 10:30</button>
      <div class="ph-label" style="margin-top:14px">Messages</div>
      <div class="ph-msg">${icon("mail")}<span><b>Letter from your clinic</b><small>Review summary · PDF</small></span></div>
      <div class="ph-msg">${icon("calendar")}<span><b>Appointment reminder</b><small>Thursday 10:30 · Video</small></span></div>
    </div></div></div>
</div>`;

const BRANDS = [["#0F6B68", "Harbourside Clinic"], ["#6B3A6E", "Elmstead Specialists"], ["#A4532F", "Northfield Clinic"], ["#23407A", "Riverside Medical"]];
export const brand = () => `
<div data-brand>
  <div class="brand-demo" style="--brand:${BRANDS[0][0]}">
    <div class="browser">
      <div class="browser-bar"><i></i><i></i><i></i><span>yourclinic.co.uk</span></div>
      <div class="bd-site">
        <div class="bd-nav"><b data-brand-name>${BRANDS[0][1]}</b><span>Our clinic</span><span>Fees</span><span>FAQs</span><em>Register</em></div>
        <div class="bd-hero"><div><b>Specialist consultations, online and in clinic.</b><p>Register online, complete your forms and book an appointment.</p><em>Start registration</em></div><div class="bd-img" aria-hidden="true"></div></div>
      </div>
    </div>
    <div class="phone bd-phone"><div class="phone-in"><div class="phone-notch"></div>
      <div class="bd-ph-head"><b data-brand-name>${BRANDS[0][1]}</b></div>
      <div class="ph-body"><div class="ph-label">Patient portal</div><div class="bd-field"></div><div class="bd-field"></div><em class="bd-btn">Sign in</em><small class="bd-pow">Powered by NYMO</small></div>
    </div></div>
  </div>
  <div class="swatches" role="group" aria-label="Try a made-up clinic brand">
    <span>Try a brand:</span>
    ${BRANDS.map((b, i) => `<button type="button" data-swatch="${b[0]}" data-name="${b[1]}" aria-pressed="${i === 0}" style="--c:${b[0]}"><span class="sr">${b[1]}</span></button>`).join("")}
  </div>
</div>`;

export const ai = () => `
<div class="ai-demo" data-ai>
  <div class="screen ai-doc">
    ${bar("NYMO Smart AI", "Draft GP letter")}
    <div class="scr-body">
      <div class="rx-head"><div class="scr-title">To Dr R. Patel, Oakfield Surgery</div><span class="pill pill-warn" data-draft-pill>Draft for review</span></div>
      <div class="letter">
        <p>Dear Dr Patel,</p>
        <p>I saw Ms Leah Morgan for a follow-up consultation by video on 16 December. We discussed her completed follow-up form and the plan agreed at MDT.</p>
        <p>Plan: continue the current plan. Next review in <mark data-edit="three months">12 weeks</mark>, with a follow-up form sent <mark data-edit="two weeks">10 days</mark> before.</p>
      </div>
      <p class="scr-sub ai-tip">${icon("pen", "inl")}Click a highlighted phrase to accept the clinician's edit.</p>
      <div class="btn-row" style="margin-top:12px">
        <button type="button" class="mini-btn" data-approve>${icon("check")}<span>Approve and sign</span></button>
        <button type="button" class="mini-btn ghost" data-ai-reset hidden>Reset example</button>
      </div>
    </div>
  </div>
  <div class="ai-approved" data-approved hidden>
    <div class="stamp">${icon("shield")}<div><b>Approved by Dr S. Hale</b><small data-approved-time></small></div></div>
    <p>Only approved letters are sent or saved to the record.</p>
  </div>
</div>`;

export const gp = () => `
<div class="screen" data-gp>
  ${bar("NYMO Clinic · GP records", "Harbourside Clinic")}
  <div class="scr-body">
    <div class="rx-head"><div><div class="scr-title">Priya Nair</div><div class="scr-sub">Specialist consultation booked · Fri 19 Dec</div></div><span class="pill pill-warn">2 items missing</span></div>
    <ul class="gp-list">
      <li><span>${icon("doc")}Summary care record</span><span class="pill pill-ok">Received 9 Dec</span></li>
      <li><span>${icon("doc")}Medication history</span><span class="pill pill-ok">Received 9 Dec</span></li>
      <li data-missing><span>${icon("doc")}Previous specialist letters</span><span class="pill pill-warn">Missing</span></li>
      <li data-missing><span>${icon("doc")}Recent consultation notes</span><span class="pill pill-warn">Missing</span></li>
    </ul>
    <button type="button" class="mini-btn" data-gp-request>${icon("mail")}<span>Request missing records</span></button>
  </div>
</div>`;

export const MOCKS = { rx: () => rxDemo(false), hub, mdt, repeats, cd, portal, brand, ai, gp };
