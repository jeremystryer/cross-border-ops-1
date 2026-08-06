import { createFileRoute } from "@tanstack/react-router";

import jeremyPhoto from "../assets/linkedin_profile.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <Hero />
      <main>
        <Problem />
        <Services />
        <Insights />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <header className="flex items-center justify-between py-8">
          <a href="#top" className="text-sm tracking-[0.18em] uppercase text-navy-foreground/90">
            Stryer Operations
          </a>
          <nav className="hidden gap-10 text-xs uppercase tracking-[0.18em] text-navy-foreground/60 md:flex">
            <a href="#services" className="hover:text-navy-foreground transition-colors">Services</a>
            <a href="#insights" className="hover:text-navy-foreground transition-colors">Writing</a>
            <a href="#about" className="hover:text-navy-foreground transition-colors">About</a>
            <a href="#contact" className="hover:text-navy-foreground transition-colors">Contact</a>
          </nav>
        </header>

        <div className="pt-24 pb-32 md:pt-40 md:pb-56">
          <h1 className="mt-10 font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
            You built your Mexico team.
            <br />
            <span className="text-navy-foreground/70">Now build the system that makes it work.</span>
          </h1>
          <div className="mt-16 grid gap-10 md:grid-cols-12">
            <p className="md:col-span-7 text-lg leading-relaxed text-navy-foreground/75 md:text-xl">
              I help US executives turn Mexico operations into predictable, scalable teams by fixing 
              the ownership, decision-making, communication, and processes that determine execution.
            </p>
            <div className="md:col-span-5 md:pl-10 md:border-l md:border-navy-foreground/15">
              <p className="text-xs uppercase tracking-[0.2em] text-navy-foreground/50">
                For
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy-foreground/75">
                CEOs, COOs, and functional leaders responsible for cross-border
                operations, professional services delivery, or a growing team in
                Mexico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Thesis() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Thesis
            </p>
          </div>
          <div className="md:col-span-8">
            <p className="font-serif text-2xl leading-snug text-foreground md:text-4xl">
              Most US-Mexico operating problems are not talent problems, culture
              problems, or language problems. They are structural: the operating
              model was never designed for a distributed, cross-border team.
            </p>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              The result is quiet friction. Missed handoffs, escalating
              decisions, duplicated work, and leaders who cannot explain why a
              capable team is not executing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
          {eyebrow}
        </p>
      </div>
      <div className="md:col-span-8">
        <h2 className="font-serif text-3xl leading-tight tracking-tight text-foreground md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Problem() {
  const points = [
    {
      k: "Ownership gaps",
      v: "People are unclear who owns outcomes across the border.",
    },
    {
      k: "Decision bottlenecks",
      v: "Small decisions escalate. Larger ones stall waiting for HQ.",
    },
    {
      k: "Communication breakdowns",
      v: "Expectations remain implicit, leaving room for interpretation.",
    },
    {
      k: "Process dependency",
      v: "Critical workflows live in people's heads instead of systems.",
    },
    {
      k: "Cultural operating gaps",
      v: "US and Mexico teams have different assumptions about how work gets done.",
    },
    {
      k: "Visibility gaps",
      v: "Leadership lacks the information needed to manage proactively.",
    },
  ];
  return (
    <section id="problem" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          eyebrow="The Problem"
          title="Most US-Mexico operating problems are structural: the operating model was never designed for a distributed, cross-border team."
          description="The result is quiet friction. Missed handoffs, escalating decisions, duplicated work, and leaders who cannot explain why a capable team is not executing."
        />
        <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
          {points.map((p) => (
            <div key={p.k} className="bg-background p-8 md:p-10">
              <div className="flex items-baseline gap-4">
                <span className="text-xs tabular-nums text-muted-foreground">
                  0{points.indexOf(p) + 1}
                </span>
                <div className="font-serif text-xl text-foreground md:text-2xl">
                  {p.k}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {p.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      n: "01",
      title: "Operations Diagnostic",
      description:
        "A focused assessment of what's breaking as the Mexico operation scales: communication gaps, reporting, delivery reliability.",
    },
    {
      n: "02",
      title: "Advisory & Coaching",
      description:
        "Ongoing guidance for leaders managing the friction of running distributed US-Mexico teams.",
    },
    {
      n: "03",
      title: "Fractional COO",
      description:
        "Senior operational leadership, part-time, for companies that need it without a full-time hire.",
    },
    {
      n: "04",
      title: "Mexico Talent",
      description:
        "Recruiting support for building local leadership and operational teams in Mexico.",
    },
  ];
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          eyebrow="Services"
          title="How I work with leaders."
          description="Four ways to engage, depending on where you are in the Mexico operating journey."
        />

        <div className="mt-16 border-t border-border">
          {services.map((s) => (
            <div
              key={s.n}
              className="grid grid-cols-12 gap-6 border-b border-border py-8 md:gap-10 md:py-10"
            >
              <div className="col-span-2 text-xs tabular-nums tracking-widest text-muted-foreground md:col-span-1">
                {s.n}
              </div>
              <div className="col-span-10 font-serif text-xl text-foreground md:col-span-4 md:text-2xl">
                {s.title}
              </div>
              <div className="col-span-12 text-base leading-relaxed text-muted-foreground md:col-span-7 md:text-lg">
                {s.description}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-foreground border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
          >
            Contact me
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading eyebrow="About" title="Jeremy Stryer." />
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <img
              src={jeremyPhoto}
              alt="Jeremy Stryer"
              className="w-40 h-52 object-cover grayscale md:w-48 md:h-60"
            />
            <p className="mt-6 text-sm text-muted-foreground">
              Founder, Stryer Operations
            </p>
          </div>
          <div className="md:col-span-8 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Jeremy Stryer has spent his career as a COO, founder, and operator
              building and managing teams across the US-Mexico border.
            </p>
            <p>
              His focus is helping US companies understand and improve the
              systems required to successfully scale operations in Mexico: the
              ownership, communication, decision-making, and process work that
              determines whether a team executes or drifts.
            </p>
            <p>
              He writes and advises for executives who prefer clarity over
              methodology, and structure over slogans.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  const posts = [
    { id: "7442245348959571968", height: 264 },
    { id: "7429650214531244032", height: 264 },
    { id: "7422650378032381953", height: 264 },
    { id: "7455278922168184832", height: 264 },
  ];
  return (
    <section id="insights" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <SectionHeading
          eyebrow="Writing"
          title="Notes on US-Mexico operations."
          description="Short posts on what actually determines whether a cross-border team executes: ownership, communication, decision-making, and the operating systems that hold them together."
        />
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {posts.map((p) => (
            <div key={p.id} className="min-w-0 border border-border bg-background p-2">
              <iframe
                src={`https://www.linkedin.com/embed/feed/update/urn:li:share:${p.id}?collapsed=1`}
                height={p.height}
                width="504"
                title="Embedded LinkedIn post"
                allowFullScreen
                loading="lazy"
                className="block w-full"
                style={{ border: 0, height: p.height }}
              />
              <a
                href={`https://www.linkedin.com/feed/update/urn:li:share:${p.id}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
              >
                View post on LinkedIn →
              </a>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <a
            href="https://www.linkedin.com/in/jeremystryer/"
            target="_blank"
            rel="noreferrer"
            className="text-sm uppercase tracking-[0.18em] text-foreground border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
          >
            Follow on LinkedIn →
          </a>
        </div>
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section id="contact" className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.24em] text-navy-foreground/50">
              Contact
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
              Discuss your situation.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/70 md:text-lg">
              A short note about what you are seeing is enough. Replies are
              personal and typically come within two business days.
            </p>

            <div className="mt-14">
              <a
                href="mailto:me@jeremystryer.com"
                className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-navy-foreground border-b border-navy-foreground pb-1 hover:opacity-70 transition-opacity"
              >
                me@jeremystryer.com
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-xs uppercase tracking-[0.18em] text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <div>© {new Date().getFullYear()} Stryer Operations</div>
        <div>Building US-Mexico Organizations</div>
      </div>
    </footer>
  );
}
