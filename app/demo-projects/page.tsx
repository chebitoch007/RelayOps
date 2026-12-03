import type { Metadata } from "next";
import { CtaBand, PageHead } from "@/components/PageParts";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Lead Qualification & Appointment Booking: Reference Build",
  description: "An implementation reference for structured lead intake, AI qualification, Google Sheets CRM records and Calendly booking links.",
  alternates: { canonical: "/demo-projects" },
};

const FLOW = [
  ["Lead submits a form or messages the chatbot", "In this reference implementation, a prospect submits the structured lead form. WhatsApp and website-chat entry points are possible extensions, not part of this build."],
  ["AI runs a qualifying conversation", "The server sends the submitted business details to Gemini for structured qualification. The result is validated against a schema and includes a score, status, confidence, summary and recommended next step."],
  ["A routing decision is made", "Qualified, maybe-qualified and not-qualified results are stored with the CRM record. The application sends the corresponding email template. The optional n8n workflow contains downstream routing placeholders that still require real integrations."],
  ["Qualified lead books a call", "Qualified leads receive a Calendly booking link with their name, email and lead identifier prefilled. The prospect completes booking in Calendly; the application does not select or reserve a slot itself."],
  ["Lead record is written to the CRM", "The submitted lead details, qualification result and booking status are written to Google Sheets through the CRM adapter. Actual persistence depends on valid service-account credentials and spreadsheet access."],
  ["Reminders fire automatically", "The current reference build does not implement appointment reminders or no-show recovery. Those are potential follow-on integrations, not functionality to promise as already live."],
];
const AUTOMATIONS = [
  ["Instant lead response", "The lead-intake route performs server-side qualification and attempts the configured transactional and founder emails after the CRM write. Response time and delivery depend on external API and email-provider availability."],
  ["Qualification scoring", "Gemini returns a validated score from 1 to 10 and one of three qualification statuses. The prompt and qualification criteria should be reviewed and agreed with each client before deployment."],
  ["Calendar sync", "The current implementation generates a Calendly booking link. It does not read Google Calendar availability directly or implement independent double-booking prevention."],
  ["Human escalation", "The application stores maybe-qualified results and sends the corresponding email. A durable human-review queue or Slack integration still needs to be configured."],
  ["CRM hydration", "The application creates a CRM record for each accepted lead. Conversation-level event history and full interaction logging are not currently implemented."],
  ["No-show recovery", "No-show recovery is not implemented in this reference build."],
];
const STACK = [
  ["Frontend and form", "Next.js (App Router), React Hook Form, Zod"],
  ["AI qualification", "Google Gemini 2.5 Flash, structured JSON output"],
  ["Automation layer", "n8n (self-hosted), webhook orchestration"],
  ["Scheduling", "Calendly, webhook signature verification"],
  ["CRM and data", "Google Sheets, adapter pattern (swappable)"],
  ["Notifications", "Gmail SMTP to the lead and the founder"],
];

export default function Demo() {
  const ld = { "@context": "https://schema.org", "@type": "TechArticle", headline: "AI Lead Qualification & Appointment Booking: Reference Build", author: { "@type": "Person", name: "Brian Chebitoch" }, publisher: { "@id": `${SITE.url}/#org` }, mainEntityOfPage: `${SITE.url}/demo-projects` };
  return (
    <>
      <PageHead crumbs={[{ name: "Reference build", href: "/demo-projects" }]} title="A lead qualification workflow, with its implemented scope and remaining integrations documented clearly." lede="This is an internal reference build, not a client result. It exists so you can inspect how we engineer a system before you book a call." />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: "2rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
          <h2 className="display-l">The problem it solves</h2>
          <p className="prose">Agencies lose deals in the gap between a lead arriving and the first reply. Speed to first response is one of the few levers that is entirely in your control, and it is the one most teams leave to whoever happens to be at their desk. This implementation demonstrates the intake-to-qualification path and prepares a booking link for leads that meet the configured criteria. The live result depends on the connected providers and their configuration.</p>
        </div>
      </section>

      <section className="section on-night">
        <div className="wrap" style={{ display: "grid", gap: "3rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 21rem), 1fr))", alignItems: "start" }}>
          <h2 className="display-l proc-side" style={{ position: "sticky", top: "calc(var(--header-h) + 2rem)" }}>How a lead moves through it</h2>
          <ol className="steps">
            {FLOW.map(([h, p]) => (<li key={h}><div><h3>{h}</h3><p>{p}</p></div></li>))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="display-l" style={{ marginBottom: "2.5rem" }}>What the current implementation does</h2>
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))", gap: "2rem 2.5rem" }}>
            {AUTOMATIONS.map(([h, p]) => (
              <div key={h} className="rise" style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
                <dt className="display-m" style={{ fontSize: "1.5rem" }}>{h}</dt>
                <dd style={{ margin: "0.6rem 0 0", color: "var(--ink-2)", fontSize: "0.97rem" }}>{p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper-2)" }}>
        <div className="wrap" style={{ display: "grid", gap: "2rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
          <div>
            <h2 className="display-l">The implementation stack</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>The CRM is accessed through an adapter interface. Google Sheets is implemented; other provider adapters remain future work.</p>
          </div>
          <dl style={{ margin: 0 }}>
            {STACK.map(([k, v]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "minmax(8rem, 11rem) 1fr", gap: "1rem", padding: "0.9rem 0", borderTop: "1px solid var(--line)" }}>
                <dt style={{ fontWeight: 600 }}>{k}</dt><dd style={{ margin: 0, color: "var(--ink-2)" }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand title="Want a system like this for your business?" />
      <JsonLd data={ld} />
    </>
  );
}
