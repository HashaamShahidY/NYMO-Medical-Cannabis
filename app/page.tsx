import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, FeatureCard, Globe, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, Ticker, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { Ai, Brand, Cd, Hub, Mdt, Portal, Repeats, RxDemo } from "@/components/site/Mocks";
import { AUDIENCES, FAQS, FEATURES, IMPLEMENTATION, SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/",
  title: "Medical Cannabis Clinic Software UK | NYMO Medical Cannabis",
  description: "Connected software for UK medical cannabis clinics, prescribers and pharmacies. Manage onboarding, GP records, MDT review, prescribing and dispensing.",
});

const faqIdx = FAQS.map((_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      <section className="hero on-dark" aria-labelledby="h1">
        <Net density=".45" /><Orbs />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow-pill rise">Medical cannabis clinic and pharmacy software</span>
            <h1 id="h1" className="rise r2">Connected software for <em>medical cannabis clinics and pharmacies</em></h1>
            <p className="lead rise r3">Bring patient onboarding, GP records, MDT review, specialist prescribing and pharmacy dispensing into one connected platform.</p>
            <div className="btn-row rise r4"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/clinic-management-software/">Explore the Platform</A></div>
            <p className="small rise r4">For healthcare organisations, prescribers and pharmacies in the UK.</p>
          </div>
          <div className="hero-visual rise r3">
            <Globe scale=".37" cx=".56" cy=".46" />
            <Stage rx={3} ry={-7} max={3}><RxDemo onDark stacked /></Stage>
            <div className="chip3d c1" aria-hidden="true"><span className="ic"><Icon name="history" /></span><span>Audit trail<small>Every change recorded</small></span></div>
            <div className="chip3d c2" aria-hidden="true"><span className="ic"><Icon name="server" /></span><span>UK data hosting<small>Handled under UK GDPR</small></span></div>
            <span className="globe-hint" aria-hidden="true">Move or tap the network</span>
          </div>
        </div>
        <Ticker />
      </section>
      <TrustStrip />

      <section className="sec sec-pale" aria-labelledby="conn-h"><div className="wrap split">
        <div className="prose reveal"><Eyebrow>One connected platform</Eyebrow><h2 id="conn-h">Your clinic and pharmacy, working from the same information</h2>
          <p className="lead" style={mt18}>In many services, the clinic has one system, the pharmacy has another and the patient rings both to ask where their prescription is. Staff retype details, chase updates and answer the same question twice.</p>
          <p className="lead">NYMO connects clinic records, prescribing and dispensing. Each team sees the information it needs, and everyone can follow a prescription from decision to delivery.</p>
          <A className="link-arrow" href="/clinic-management-software/">See the clinic platform<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage ry={-3} rx={2} max={2}><Hub /></Stage></div>
      </div></section>

      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead eb="Who we support" h2="Built for every part of a medical cannabis service" id="who-h" lead="From the first registration to the pharmacy shelf, each team works in the same connected system." />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      <Stepper start={0} withCta />

      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead eb="Platform features" h2="The daily work of your service, in one place" id="feat-h" lead="Onboarding, records, appointments, prescribing, stock and payments, without separate systems or spreadsheets." />
        <div className="g3">{FEATURES.map((c, i) => <FeatureCard key={c.t} c={c} i={i} />)}</div>
      </div></section>

      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead eb="Specialist capabilities" h2={<>Made for the checks this <em>sector depends on</em></>} id="spec-h" lead="Every screen below uses made-up patients. Click inside to try it." />
        <div className="split"><div className="prose reveal"><h3>MDT decisions you can find again</h3><p className="lead">Build a case list, share the clinical evidence and record who was involved, what was decided and why. The decision stays on the patient&rsquo;s record.</p><A className="link-arrow" href="/mdt-management/">Explore MDT management<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><Mdt /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Repeat requests linked to clinical review</h3><p className="lead">See which patients are due a review before their next prescription. Follow-up forms give the prescriber up-to-date information to make a decision.</p><A className="link-arrow" href="/repeat-prescribing-monitoring/">Explore repeat prescribing and monitoring<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><Repeats /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Controlled drug dispensing with clear records</h3><p className="lead">NYMO PMR helps pharmacies record controlled drug dispensing, follow batches and expiry dates, and raise purchase orders from the same system.</p><A className="link-arrow" href="/dispensing-inventory/">Explore dispensing and inventory<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><Cd /></Stage></div></div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="portal-h"><div className="wrap split">
        <div className="reveal"><Portal /></div>
        <div className="prose reveal" style={d1}><Eyebrow>Patient portal</Eyebrow><h2 id="portal-h">Fewer &ldquo;where is my prescription?&rdquo; calls</h2>
          <p className="lead" style={mt18}>Patients want to know what is happening and what they need to do next. The NYMO Patient Portal gives them one secure place to check.</p>
          <ul className="ticks">{["Complete forms and consent", "Book and join appointments", "Request a repeat prescription", "Follow prescription progress", "Receive messages and documents"].map((x) => <li key={x}>{x}</li>)}</ul>
          <A className="link-arrow" href="/patient-portal/">See the patient portal<Icon name="arrow" /></A></div>
      </div></section>

      <section className="sec" aria-labelledby="wl-h"><div className="wrap"><div className="split wl-panel" style={{ borderRadius: "var(--radius-panel)", padding: 56 }}>
        <div className="prose reveal"><Eyebrow>White-label clinic platform</Eyebrow><h2 id="wl-h">Launch your clinic under your own brand</h2>
          <p className="lead" style={mt18}>Give patients a website, online registration and portal that carry your name, with NYMO working behind the scenes. Your brand stays in front, and your team works from one connected system.</p>
          <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a><A className="link-arrow" href="/white-label-clinic-platform/">Explore white-label platforms<Icon name="arrow" /></A></div></div>
        <div className="reveal" style={d1}><Brand /></div>
      </div></div></section>

      <section className="sec sec-pale" aria-labelledby="ai-h"><div className="wrap split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Spend less time writing notes and GP letters</h2>
          <p className="lead" style={mt18}>NYMO Smart AI helps turn consultations into structured draft notes and letters. Your clinician checks, edits and approves every document.</p>
          <p className="callout">The AI does not assess eligibility or make prescribing decisions. Those stay with your clinicians.</p>
          <A className="link-arrow" href="/ai-clinical-documentation/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage><Ai /></Stage></div>
      </div></section>

      <section className="sec sec-dark on-dark" aria-labelledby="prod-h"><Orbs /><div className="wrap">
        <SecHead eb="Connected NYMO products" h2={<>Start with your clinic or pharmacy, <em>then connect the rest</em></>} id="prod-h" lead="Each product works on its own. Together they share one record." />
        <ProductsBlock />
      </div></section>

      <section className="sec sec-pale" aria-labelledby="sec-h"><div className="wrap">
        <SecHead eb="Security and governance" h2="Records that stand up to scrutiny" id="sec-h" />
        <SecurityBlocks />
        <p className="reveal" style={{ marginTop: 28 }}><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead eb="Implementation" h2="Get set up with help from a UK team" id="impl-h" />
        <ol className="steps4">{IMPLEMENTATION.map((s, i) => <li key={s[0]} className="reveal" style={vars({ "--d": i })}><b>{s[0]}</b><p>{s[1]}</p></li>)}</ol>
        <div className="btn-row reveal" style={{ marginTop: 32 }}><a className="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      <FaqBlock idx={faqIdx} />
      <CtaBand />
    </Page>
  );
}
