import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jeremy Stryer | Fractional COO for founder-led agencies" },
      { name: "description", content: "Fractional COO for founder-led agencies with 20 to 50 people and $5M to $15M in revenue." },
      { property: "og:title", content: "Jeremy Stryer | Fractional COO for founder-led agencies" },
      { property: "og:description", content: "Fractional COO for founder-led agencies with 20 to 50 people and $5M to $15M in revenue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="agency-site">
      <header>Jeremy Stryer</header>
      <main>
      <h1>Your agency shouldn’t need you for every decision.</h1>
      <p>I’m a fractional COO for founder-led agencies with 20 to 50 people and $5M to $15M in revenue.</p>
      <a className="btn" href="mailto:me@jeremystryer.com?subject=Agency%20operations%20call">Email me to set up a call</a>
      
      <section>
      <h2>Sound familiar?</h2>
      <ul>
      <li>Approvals and client problems all end up on your desk.</li>
      <li>Your leads have titles but wait for you to decide.</li>
      <li>Status updates get missed and clients notice.</li>
      <li>Growth means more of your hours.</li>
      </ul>
      </section>
      
      <section>
      <h2>What I do</h2>
      <ul>
      <li>Find where work stalls and why.</li>
      <li>Give every recurring decision a clear owner.</li>
      <li>Set a reporting and meeting rhythm your team runs without you.</li>
      <li>Fix handoffs between sales, delivery, recruiting and clients.</li>
      </ul>
      <p>We can start with a two-week diagnostic. You get a map of the bottlenecks and a 90-day plan.</p>
      </section>
      
      <section>
      <h2>I’ve run the operation</h2>
      <ul>
      <li><strong>Chief Operating Officer</strong> of a 100-person technology services company with about $5M in annual recurring revenue. I oversaw recruiting, HR and client success across 25+ accounts.</li>
      <li><strong>Co-founder</strong> of a nearshore software agency serving US startups. I handled clients, staffing, delivery and finances.</li>
      <li><strong>Resource management lead</strong> for a $7M enterprise consulting portfolio, with five recruiters. Built performance and capacity dashboards and cleared a backlog of 40+ stalled roles across two countries.</li>
      <li><strong>Currently leading talent operations</strong> for a US healthcare consulting firm with seven service lines.</li>
      </ul>
      <p>10+ years building and running service businesses and distributed teams. Bilingual in English and Spanish, based in Querétaro, Mexico.</p>
      <a className="btn" href="mailto:me@jeremystryer.com?subject=Agency%20operations%20call">Email me to set up a call</a>
      </section>
      </main>
      <footer>Stryer Operations LLC</footer>
    </div>
  );
}
