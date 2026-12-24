import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Medical Cannabis Software Pricing | NYMO",
  description: "Medical cannabis software pricing for clinics, pharmacies and combined services. Build your setup and request a quote from our UK team.",
});

const PLANS: [string, string, string[]][] = [
  ["Clinic", "For medical cannabis clinics and online clinics.", ["NYMO Clinic and NYMO Rx", "Onboarding, GP records and MDT", "Appointments, video and payments", "Patient portal"]],
  ["Pharmacy", "For dispensing pharmacies.", ["NYMO PMR", "Prescriptions and status updates", "Stock by batch and expiry", "Controlled drug records"]],
  ["Clinic and pharmacy", "For services that run both, or work with a partner pharmacy.", ["NYMO Clinic, NYMO Rx and NYMO PMR", "One shared patient record", "Status visible to clinic, pharmacy and patient", "Combined reporting"]],
];
const SERVICES: [string, string][] = [["Clinic", "Clinic software and prescribing"], ["Pharmacy", "Dispensing, stock and CD records"], ["Clinic and pharmacy", "Both, on one shared record"]];
const MODS: [string, string][] = [["NYMO Smart AI", "Draft notes and letters for clinician approval"], ["White-label website and portal", "Your brand on the website, onboarding and portal"], ["NYMO Pay", "Payments for appointments and prescriptions"], ["Data migration", "Help importing your existing records"]];
const FAQ_IDX = [9, 3, 4, 7];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(FAQ_IDX)]}>
      <PageHero h1="Pricing for clinics, pharmacies and combined services" lead="Medical cannabis software pricing depends on whether you need clinic software, pharmacy software or both, and on the size of your team. Build your setup below and we will send a quote.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead eb="Plans" h2="Three ways to start" id="plans-h" lead="Every plan includes UK hosting, role-based access, an audit trail and UK-based support." />
        <div className="g3 plan-cards">
          {PLANS.map((x, i) => (
            <article key={x[0]} className="card reveal" style={vars({ "--d": i })}>
              <h3>{x[0]}</h3><p>{x[1]}</p>
              <ul>{x[2].map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" style={{ marginTop: "auto" }} href={`/book-a-demo/?package=${encodeURIComponent(x[0])}`} data-intent="quote">Request a quote<span className="sr"> for {x[0]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="qb-h"><div className="wrap">
        <SecHead eb="Quote builder" h2="Build your setup" id="qb-h" lead="Choose what you need. We will confirm the price in your quote." />
        <form className="qb" data-quote="">
          <div className="qb-card">
            <fieldset><legend className="qb-step"><i>1</i>What kind of service do you run?</legend>
              <div className="svc-grid">
                {SERVICES.map((s, i) => (
                  <label key={s[0]} className="svc" data-svc-card=""><input type="radio" name="svc" value={s[0]} defaultChecked={i === 2} /><b>{s[0]}</b><small>{s[1]}</small></label>
                ))}
              </div></fieldset>
            <fieldset><legend className="qb-step"><i>2</i>How many people will use NYMO?</legend>
              <div className="range"><label className="sr" htmlFor="qsize">Number of users</label><input id="qsize" type="range" min={1} max={30} defaultValue={5} data-q-size="" /><output htmlFor="qsize" data-q-size-out="">5 users</output></div></fieldset>
            <fieldset style={{ marginBottom: 0 }}><legend className="qb-step"><i>3</i>Add what you need</legend>
              <div className="mods">
                {MODS.map((m) => <label key={m[0]} className="mod"><input type="checkbox" name="mod" value={m[0]} /><span><b>{m[0]}</b><small>{m[1]}</small></span></label>)}
              </div></fieldset>
          </div>
          <aside className="qb-sum on-dark" aria-labelledby="sum-h"><p className="eyebrow">Your setup</p><h2 id="sum-h">Quote summary</h2><div data-q-summary="" aria-live="polite"></div>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link="">Request a quote for this setup<Icon name="arrow" /></a>
            <p className="fine">Prices exclude VAT. Your price is confirmed in your quote.</p></aside>
        </form>
      </div></section>

      <FaqBlock idx={FAQ_IDX} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
