// Interactive product screens with made-up patients. Behaviour lives in lib/site/behaviour.js
// (each block is found by its data-attribute). Product names and strengths are never
// shown: a hatched bar stands in for them.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { MockName } from "@/lib/site/content";

const Redact = ({ w = 90 }: { w?: number }) => <span className="redact" style={{ width: w }} aria-label="Hidden" />;

const Bar = ({ app, meta, pmr = false }: { app: string; meta: string; pmr?: boolean }) => (
  <div className="scr-bar">
    <span className={`app${pmr ? " pmr" : ""}`}><i aria-hidden="true">{pmr ? "P" : "N"}</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);

export function RxDemo({ onDark = true, stacked = false }: { onDark?: boolean; stacked?: boolean }) {
  return (
    <div className={`rx-demo${onDark ? " on-dark" : ""}${stacked ? " stacked" : ""}`} data-rx-demo="">
      <div className="rx-top"><span className="live-pill">Live demo: move the prescription</span><span className="rx-hint">Same made-up prescription, two connected systems</span></div>
      <div className="rx-grid">
        <div className="screen rx-clinic">
          <Bar app="NYMO Clinic" meta="Harbourside Clinic" />
          <div className="scr-body">
            <div className="rx-head"><div><div className="scr-title">Leah Morgan</div><div className="scr-sub">NX-20418 · Dr S. Hale</div></div><span className="pill pill-info" data-clinic-status="">Approved by prescriber</span></div>
            <dl className="kv"><dt>Item</dt><dd><Redact w={92} /> <span className="redact-note">hidden</span></dd><dt>MDT</dt><dd>Decision recorded</dd></dl>
            <ol className="tl" data-tl="clinic">
              <li>Approved by prescriber<small></small></li>
              <li>Sent to pharmacy<small>Pending</small></li>
              <li>Clinical check<small>Pending</small></li>
              <li>Dispensed<small>Pending</small></li>
              <li>Dispatched<small>Pending</small></li>
            </ol>
            <button type="button" className="mini-btn" data-act="clinic"><Icon name="arrow" /><span>Send to pharmacy</span></button>
          </div>
        </div>
        <div className="rx-link" aria-hidden="true"><i></i></div>
        <div className="screen rx-pmr">
          <Bar app="NYMO PMR" meta="Northgate Pharmacy" pmr />
          <div className="scr-body">
            <div className="scr-title">Incoming prescriptions</div>
            <table className="tbl" style={{ marginTop: 8 }}>
              <thead><tr><th scope="col">Ref</th><th scope="col">Patient</th><th scope="col">Status</th></tr></thead>
              <tbody>
                <tr data-pmr-row="" className="rx-row"><td>NX-20418</td><td>L. Morgan</td><td><span className="pill pill-grey" data-pmr-status="">Not received</span></td></tr>
                <tr><td>NX-20411</td><td>D. Price</td><td><span className="pill pill-ok">Dispatched</span></td></tr>
                <tr><td>NX-20407</td><td>P. Nair</td><td><span className="pill pill-info">Clinical check</span></td></tr>
              </tbody>
            </table>
            <button type="button" className="mini-btn" data-act="pmr" disabled><Icon name="check" /><span>Waiting for clinic</span></button>
          </div>
        </div>
      </div>
      <p className="sr" aria-live="polite" data-live=""></p>
    </div>
  );
}

const HUB_NODES: { k: string; label: string; sees: string; icon: "clinic" | "user" | "pharmacy" | "mobile"; left: string; top: string }[] = [
  { k: "clinic", label: "Clinic", sees: "onboarding, appointments, GP history and the MDT case list.", icon: "clinic", left: "50%", top: "13%" },
  { k: "prescriber", label: "Prescriber", sees: "the history, evidence and MDT decision before prescribing.", icon: "user", left: "84%", top: "50%" },
  { k: "pharmacy", label: "Pharmacy", sees: "the prescription, its status, stock, batches and controlled drug records.", icon: "pharmacy", left: "50%", top: "87%" },
  { k: "patient", label: "Patient", sees: "their forms, appointments, repeat requests and prescription progress.", icon: "mobile", left: "16%", top: "50%" },
];

export function Hub() {
  return (
    <>
      <div className="hub" data-hub="">
        <svg className="lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line data-k="clinic" x1="50" y1="50" x2="50" y2="13" /><line data-k="prescriber" x1="50" y1="50" x2="87" y2="50" />
          <line data-k="pharmacy" x1="50" y1="50" x2="50" y2="87" /><line data-k="patient" x1="50" y1="50" x2="13" y2="50" />
        </svg>
        <div className="hub-core">Shared patient record<small>NYMO Clinic · Rx · PMR</small></div>
        {HUB_NODES.map((n) => (
          <button key={n.k} type="button" className="hub-node" style={{ left: n.left, top: n.top }} data-k={n.k} data-label={n.label} data-sees={n.sees}>
            <span className="ic"><Icon name={n.icon} /></span>{n.label}
          </button>
        ))}
      </div>
      <p className="hub-cap" aria-live="polite"></p>
    </>
  );
}

export function Mdt() {
  const rows: [string, string][] = [["Leah Morgan", "3 of 3"], ["Daniel Price", "3 of 3"], ["Priya Nair", "2 of 3"]];
  return (
    <div className="screen" data-mdt="">
      <Bar app="NYMO Clinic · MDT" meta="Case review · Thursday" />
      <div className="scr-body mdt-grid">
        <div>
          <div className="scr-title">Case list</div>
          <table className="tbl" style={{ marginTop: 6 }}>
            <thead><tr><th scope="col">Patient</th><th scope="col">Evidence</th><th scope="col">Status</th></tr></thead>
            <tbody>
              {rows.map(([n, e]) => (
                <tr key={n} data-row="" tabIndex={0} data-name={n}><td>{n}</td><td>{e}</td><td><span className="pill pill-warn">To review</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mdt-side">
          <div className="scr-title" data-mdt-name="">Leah Morgan</div>
          <ul className="evid"><li><Icon name="check" />GP summary</li><li><Icon name="check" />Specialist assessment</li><li><Icon name="check" />Pharmacist review</li></ul>
          <div className="scr-sub" style={{ margin: "10px 0 6px" }}>Outcome</div>
          <div className="seg" role="group" aria-label="MDT outcome">
            <button type="button" data-decision="" aria-pressed="false" data-reason="Evidence reviewed. Prescriber to proceed with the agreed plan.">Supported</button>
            <button type="button" data-decision="" aria-pressed="false" data-reason="Further GP history requested before the next review.">More information</button>
          </div>
          <button type="button" className="mini-btn" data-mdt-record="" disabled style={{ marginTop: 10 }}><Icon name="record" /><span>Record decision</span></button>
          <div className="mdt-out" data-mdt-out="" aria-live="polite"></div>
        </div>
      </div>
    </div>
  );
}

export function Repeats() {
  const send = <button type="button" className="mini-btn ghost" data-send-form="">Send form</button>;
  const returned = <span className="scr-sub">Form returned</span>;
  const rows: [string, string, string, boolean][] = [
    ["Daniel Price", "Overdue · 2 Dec", "due", true], ["Leah Morgan", "12 Mar", "ready", false],
    ["Priya Nair", "22 Dec", "due", true], ["Omar Haddad", "4 Feb", "ready", false],
  ];
  return (
    <div className="screen" data-repeats="">
      <Bar app="NYMO Rx · Repeat requests" meta="Harbourside Clinic" />
      <div className="scr-body">
        <div className="rx-head"><div className="scr-title">Requests this week</div>
          <div className="seg" role="group" aria-label="Filter requests">
            <button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="due" aria-pressed="false">Due review</button><button type="button" data-f="ready" aria-pressed="false">Ready</button>
          </div></div>
        <table className="tbl" style={{ marginTop: 8 }}>
          <thead><tr><th scope="col">Patient</th><th scope="col">Next review</th><th scope="col">Status</th><th scope="col"><span className="sr">Action</span></th></tr></thead>
          <tbody>
            {rows.map(([n, r, s, due]) => (
              <tr key={n} data-s={s}><td>{n}</td><td>{r}</td>
                <td>{due ? <span className="pill pill-warn">Review due</span> : <span className="pill pill-ok">Ready for prescriber</span>}</td>
                <td>{due ? send : returned}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="scr-sub" style={{ marginTop: 10 }}><Icon name="alert" className="inl" />A prescriber reviews every request before anything is issued.</p>
      </div>
    </div>
  );
}

export function Cd() {
  const rows = [
    { batch: "B-24117", exp: "30 Jun 2027", qty: "148", last: "Dispensed NX-20411 · R. Cole", w: 70, short: "06/27", low: false },
    { batch: "B-23988", exp: "31 Jan 2027", qty: "12", last: "Dispensed NX-20396 · R. Cole", w: 58, short: "01/27", low: true },
    { batch: "B-23601", exp: "28 Feb 2027", qty: "64", last: "Received from wholesaler · A. Grant", w: 80, short: "02/27", low: false },
  ];
  return (
    <div className="screen" data-cd="">
      <Bar app="NYMO PMR · Stock and CD register" meta="Northgate Pharmacy" pmr />
      <div className="scr-body">
        <table className="tbl">
          <thead><tr><th scope="col">Item</th><th scope="col">Batch</th><th scope="col">Expiry</th><th scope="col">Qty</th><th scope="col">Status</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.batch} data-row="" tabIndex={0} data-batch={r.batch} data-exp={r.exp} data-qty={r.qty} data-last={r.last}>
                <td><Redact w={r.w} /></td><td>{r.batch}</td><td>{r.short}</td><td>{r.qty}</td>
                <td>{r.low ? <><span className="pill pill-warn">Low stock</span> <button type="button" className="mini-btn ghost" data-po="">Raise PO</button></> : <span className="pill pill-ok">In stock</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cd-detail" data-cd-detail="" aria-live="polite"></div>
        <p className="redact-note" style={{ marginTop: 8 }}>Product names and strengths hidden in this example.</p>
      </div>
    </div>
  );
}

const Phone = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`phone${className ? " " + className : ""}`}><div className="phone-in"><div className="phone-notch"></div>{children}</div></div>
);

export function Portal() {
  return (
    <div className="phones" data-portal="">
      <Phone>
        <div className="ph-head"><b>Harbourside Clinic</b><span>Hello, Leah</span></div>
        <div className="ph-body">
          <div className="ph-card"><div className="ph-label">Your prescription</div>
            <ol className="tl"><li className="done">Approved<small>Mon 15 Dec</small></li><li className="done">At the pharmacy<small>Mon 15 Dec</small></li><li className="now">Dispensed<small>Today</small></li><li>Dispatched<small>Next</small></li></ol>
          </div>
          <button type="button" className="mini-btn ph-btn" data-repeat-req=""><Icon name="repeat" /><span>Request a repeat</span></button>
          <p className="ph-status" data-repeat-status="" hidden role="status"><Icon name="check" />Request sent. A prescriber will review it before anything is issued.</p>
        </div>
      </Phone>
      <Phone className="ph-2">
        <div className="ph-head"><b>To do</b><span data-tasks-left="">3 to do</span></div>
        <div className="ph-body">
          {["Complete follow-up form", "Sign updated consent", "Join video appointment, Thu 10:30"].map((t) => (
            <button key={t} type="button" className="ph-task" data-task="" aria-pressed="false"><i><Icon name="check" /></i>{t}</button>
          ))}
          <div className="ph-label" style={{ marginTop: 14 }}>Messages</div>
          <div className="ph-msg"><Icon name="mail" /><span><b>Letter from your clinic</b><small>Review summary · PDF</small></span></div>
          <div className="ph-msg"><Icon name="calendar" /><span><b>Appointment reminder</b><small>Thursday 10:30 · Video</small></span></div>
        </div>
      </Phone>
    </div>
  );
}

const BRANDS: [string, string][] = [["#0F6B68", "Harbourside Clinic"], ["#6B3A6E", "Elmstead Specialists"], ["#A4532F", "Northfield Clinic"], ["#23407A", "Riverside Medical"]];

export function Brand() {
  return (
    <div data-brand="">
      <div className="brand-demo" style={{ "--brand": BRANDS[0][0] } as CSSProperties}>
        <div className="browser">
          <div className="browser-bar"><i></i><i></i><i></i><span>yourclinic.co.uk</span></div>
          <div className="bd-site">
            <div className="bd-nav"><b data-brand-name="">{BRANDS[0][1]}</b><span>Our clinic</span><span>Fees</span><span>FAQs</span><em>Register</em></div>
            <div className="bd-hero"><div><b>Specialist consultations, online and in clinic.</b><p>Register online, complete your forms and book an appointment.</p><em>Start registration</em></div><div className="bd-img" aria-hidden="true"></div></div>
          </div>
        </div>
        <Phone className="bd-phone">
          <div className="bd-ph-head"><b data-brand-name="">{BRANDS[0][1]}</b></div>
          <div className="ph-body"><div className="ph-label">Patient portal</div><div className="bd-field"></div><div className="bd-field"></div><em className="bd-btn">Sign in</em><small className="bd-pow">Powered by NYMO</small></div>
        </Phone>
      </div>
      <div className="swatches" role="group" aria-label="Try a made-up clinic brand">
        <span>Try a brand:</span>
        {BRANDS.map((b, i) => (
          <button key={b[0]} type="button" data-swatch={b[0]} data-name={b[1]} aria-pressed={i === 0} style={{ "--c": b[0] } as CSSProperties}><span className="sr">{b[1]}</span></button>
        ))}
      </div>
    </div>
  );
}

export function Ai() {
  return (
    <div className="ai-demo" data-ai="">
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft GP letter" />
        <div className="scr-body">
          <div className="rx-head"><div className="scr-title">To Dr R. Patel, Oakfield Surgery</div><span className="pill pill-warn" data-draft-pill="">Draft for review</span></div>
          <div className="letter">
            <p>Dear Dr Patel,</p>
            <p>I saw Ms Leah Morgan for a follow-up consultation by video on 16 December. We discussed her completed follow-up form and the plan agreed at MDT.</p>
            <p>Plan: continue the current plan. Next review in <mark data-edit="three months">12 weeks</mark>, with a follow-up form sent <mark data-edit="two weeks">10 days</mark> before.</p>
          </div>
          <p className="scr-sub ai-tip"><Icon name="pen" className="inl" />Click a highlighted phrase to accept the clinician&rsquo;s edit.</p>
          <div className="btn-row" style={{ marginTop: 12 }}>
            <button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve and sign</span></button>
            <button type="button" className="mini-btn ghost" data-ai-reset="" hidden>Reset example</button>
          </div>
        </div>
      </div>
      <div className="ai-approved" data-approved="" hidden>
        <div className="stamp"><Icon name="shield" /><div><b>Approved by Dr S. Hale</b><small data-approved-time=""></small></div></div>
        <p>Only approved letters are sent or saved to the record.</p>
      </div>
    </div>
  );
}

export function Gp() {
  return (
    <div className="screen" data-gp="">
      <Bar app="NYMO Clinic · GP records" meta="Harbourside Clinic" />
      <div className="scr-body">
        <div className="rx-head"><div><div className="scr-title">Priya Nair</div><div className="scr-sub">Specialist consultation booked · Fri 19 Dec</div></div><span className="pill pill-warn">2 items missing</span></div>
        <ul className="gp-list">
          <li><span><Icon name="doc" />Summary care record</span><span className="pill pill-ok">Received 9 Dec</span></li>
          <li><span><Icon name="doc" />Medication history</span><span className="pill pill-ok">Received 9 Dec</span></li>
          <li data-missing=""><span><Icon name="doc" />Previous specialist letters</span><span className="pill pill-warn">Missing</span></li>
          <li data-missing=""><span><Icon name="doc" />Recent consultation notes</span><span className="pill pill-warn">Missing</span></li>
        </ul>
        <button type="button" className="mini-btn" data-gp-request=""><Icon name="mail" /><span>Request missing records</span></button>
      </div>
    </div>
  );
}

export const MOCKS: Partial<Record<MockName, () => ReactNode>> = {
  rx: () => <RxDemo onDark={false} />, hub: Hub, mdt: Mdt, repeats: Repeats, cd: Cd, portal: Portal, brand: Brand, ai: Ai, gp: Gp,
};
