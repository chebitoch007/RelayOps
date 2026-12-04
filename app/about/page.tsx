import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHead } from "@/components/PageParts";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About RelayOps",
  description: "Meet Eliphaz Chebitoch, Founder & Systems Architect at RelayOps. An engineering-led company building practical AI automation and connected business systems.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { h: "Honest over impressive", p: "RelayOps is an early-stage engineering company. We distinguish working implementations from live, customer-proven deployments and never invent client results." },
  { h: "Reliable over clever", p: "A useful system must work beyond a demo. We design for clear handoffs, failure handling, documentation and maintainability." },
  { h: "Practical over complicated", p: "Technology is a means to solve an operational problem. We start with the workflow, choose appropriate tools and build only what creates value." },
];

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Eliphaz Chebitoch",
  jobTitle: "Founder & Systems Architect",
  worksFor: { "@id": `${SITE.url}/#org` },
  sameAs: [SITE.linkedin, SITE.github],
};

export default function About() {
  return (
    <>
      <PageHead crumbs={[{ name: "About", href: "/about" }]} title={<>Practical systems, built with <em>engineering discipline</em>.</>} lede="RelayOps designs and builds AI-powered workflows, software integrations and practical systems that solve real business problems." />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: "2rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
          <h2 className="display-l">Why RelayOps exists</h2>
          <div className="prose">
            <p>I founded RelayOps to build a sustainable business around a practical opportunity: helping organisations use AI and automation to improve how work gets done.</p>
            <p>Many businesses still rely on disconnected tools, repetitive admin and manual follow-up. I want to engineer systems that connect those processes, reduce avoidable work and give people more time to focus on decisions and customers.</p>
            <p>RelayOps is being built around a straightforward principle: understand the problem, design the system, build it carefully and be honest about what has—and has not—been verified.</p>
          </div>
        </div>
      </section>

      <section className="section on-night">
        <div className="wrap" style={{ display: "grid", gap: "2rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
          <div><h2 className="display-l">The vision</h2></div>
          <div>
            <p className="display-m" style={{ lineHeight: 1.2 }}>Build RelayOps into a leading AI systems engineering company, trusted to design, integrate and support the systems behind better-run businesses.</p>
            <p className="muted" style={{ marginTop: "1.5rem", maxWidth: "58ch" }}>The ambition is to grow from solving individual operational problems into engineering connected business infrastructure and developing reusable automation products—without compromising reliability, transparency or practical value.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: "2rem clamp(2rem, 6vw, 6rem)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))", alignItems: "start" }}>
          <div>
            <div className="photo" style={{ aspectRatio: "1 / 1", maxWidth: "24rem", overflow: "hidden", background: "var(--paper-2)" }}>
              <img src="/images/eliphaz-chebitoch.jpg" alt="Portrait of Eliphaz Chebitoch, Founder & Systems Architect at RelayOps" width="512" height="512" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <h2 className="display-l" style={{ marginTop: "1.5rem" }}>Eliphaz Chebitoch</h2>
            <p className="label" style={{ marginTop: "0.75rem" }}>Founder &amp; Systems Architect</p>
          </div>
          <div>
            <p className="prose">I am an engineer focused on building practical systems. My work spans full-stack development, backend engineering, APIs and integrations, workflow automation, and applied AI.</p>
            <p className="prose" style={{ marginTop: "1rem" }}>I approach automation as an engineering discipline: understand the process, identify the actual bottleneck, design a maintainable solution and test how it behaves when things do not go as expected.</p>
            <p style={{ marginTop: "1.5rem", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              <a className="ulink ulink-static" href={SITE.linkedin} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>RelayOps on LinkedIn</a>
              <a className="ulink ulink-static" href={SITE.github} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>RelayOps on GitHub</a>
              <a className="ulink ulink-static" href={`mailto:${SITE.email}`} style={{ fontWeight: 600 }}>{SITE.email}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="display-l" style={{ marginBottom: "2.5rem" }}>Selected work &amp; experience</h2>
          <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))" }}>
            <article style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
              <p className="label">AI systems engineering · Ongoing</p>
              <h3 className="display-m" style={{ marginTop: "0.5rem" }}>RelayOps Lead Qualification</h3>
              <p className="prose" style={{ marginTop: "0.75rem" }}>An AI-assisted lead workflow integrating lead capture, qualification, CRM recording, notifications, booking links and workflow automation. Documented as an engineering reference build; external integrations require environment-specific configuration and live verification.</p>
              <p style={{ marginTop: "1rem" }}><a className="ulink ulink-static" href="https://github.com/getrelayops/relayops-lead-qualification" target="_blank" rel="noopener">View repository →</a></p>
            </article>
            <article style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
              <p className="label">Freelance software development · Paid project</p>
              <h3 className="display-m" style={{ marginTop: "0.5rem" }}>MMU Bicycle Rental</h3>
              <p className="prose" style={{ marginTop: "0.75rem" }}>Built a Django-based bicycle rental application for a university student&#39;s project. This was a small paid freelance engagement, not an institutional deployment.</p>
            </article>
            <article style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
              <p className="label">Co-founder · Pre-launch, planned 2027</p>
              <h3 className="display-m" style={{ marginTop: "0.5rem" }}>Rêve Africa Safaris</h3>
              <p className="prose" style={{ marginTop: "0.75rem" }}>Co-founder responsible for Sales, Marketing &amp; Client Experience, including the website, lead conversion and itinerary design. The business is preparing for a planned 2027 launch.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="display-l" style={{ marginBottom: "2.5rem" }}>How I work</h2>
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))", gap: "2rem 2.5rem" }}>
            {VALUES.map((v) => (
              <div key={v.h} style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
                <dt className="display-m" style={{ fontSize: "1.6rem" }}>{v.h}</dt>
                <dd style={{ margin: "0.6rem 0 0", color: "var(--ink-2)" }}>{v.p}</dd>
              </div>
            ))}
          </dl>
          <p style={{ marginTop: "2.5rem" }}>Curious how delivery works? <Link className="ulink ulink-static" href="/#process" style={{ fontWeight: 600 }}>See the eight steps</Link>.</p>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={personLd} />
    </>
  );
}
