const PHONE = "(559) 289-7035";
const PHONE_HREF = "tel:+15592897035";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Solar%20and%20Roofs%20with%20Nick&query_place_id=ChIJGUvI4PZZlIARUPkhKiMq6vY";
const CALENDLY = "https://calendly.com/";

const SERVICES = [
  {
    no: "01",
    name: "Roof leak diagnosis",
    desc:
      "Nick climbs the roof himself, finds the source, and gives you a same-day written quote. No sales gauntlet. No upsell.",
  },
  {
    no: "02",
    name: "Roof repair",
    desc:
      "Storm damage, patch repairs, long-term wear. Crews dispatched within days — often before the next storm rolls through.",
  },
  {
    no: "03",
    name: "Solar panel installation",
    desc:
      "Solar sized for your roof, your energy bill, and the Fresno sun. Roofing and solar installed by one team so the seal is right the first time.",
  },
  {
    no: "04",
    name: "Inspection & maintenance",
    desc:
      "Pre-storm checks, warranty follow-ups, and seasonal maintenance to keep repairs small before they become replacements.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I posted my roof issue on a Monday. Nick responded the same day, came over, diagnosed the leak, and had a quote in my hands by the end of the day. Roofers were on site Friday.",
    attr: "Fresno homeowner · leak repair",
  },
  {
    quote:
      "He climbed on my roof in the rain to figure out the damage. Got the repair done before the next storm. I had almost given up on finding a roofer who would actually show up.",
    attr: "Fresno homeowner · storm repair",
  },
  {
    quote:
      "Nick and his team were always available for questions. Extremely reliable. You can tell he cares about the work, not just the sale.",
    attr: "Fresno homeowner · repeat customer",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "name": "Solar and Roofs with Nick",
  "description":
    "Roofing contractor specializing in roof repairs, leak diagnosis, and solar panel installation in the Fresno, CA area.",
  "telephone": "+15592897035",
  "areaServed": "Fresno, CA and surrounding areas",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "15",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-line">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-7 flex items-center justify-between gap-6">
          <a href="#" className="flex items-baseline gap-2">
            <span className="font-display text-2xl leading-none">Solar &amp; Roofs</span>
            <span className="font-display italic text-mute text-xl leading-none">with Nick</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-mute">
            <a href="#work" className="hover:text-ink">How it works</a>
            <a href="#services" className="hover:text-ink">Services</a>
            <a href="#reviews" className="hover:text-ink">Reviews</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
          </nav>
          <a href={PHONE_HREF} className="text-sm border-b border-ink hover:text-sun hover:border-sun transition-colors">
            {PHONE}
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="border-b border-line">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 pt-24 pb-28 lg:pt-32 lg:pb-36">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-10">
              Fresno, California — since the first climb.
            </div>
            <h1 className="font-display font-normal leading-[0.95] text-[clamp(3.25rem,10vw,9rem)] tracking-[-0.01em] max-w-[16ch]">
              Nick climbs the roof
              <span className="italic text-sun"> himself.</span>
            </h1>
            <p className="mt-10 text-xl lg:text-2xl text-mute max-w-2xl leading-relaxed">
              Fresno&rsquo;s most responsive roofer. Same-day diagnosis, same-week repair,
              and a phone that&rsquo;s always answered by the person who owns the company.
            </p>

            <div className="mt-14 flex flex-wrap items-center gap-5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 text-base hover:bg-sun hover:text-ink transition-colors"
              >
                Call Nick · {PHONE}
              </a>
              <a
                href={CALENDLY}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 text-base border border-ink hover:border-sun hover:text-sun transition-colors"
              >
                Book an on-site estimate →
              </a>
            </div>

            <div className="pride-rule mt-24 max-w-[240px]" aria-hidden />
            <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
              LGBTQ+ friendly · Open to every household.
            </div>
          </div>
        </section>

        {/* Big numbers row */}
        <section className="border-b border-line">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
            {[
              { k: "5.0", v: "Google rating" },
              { k: "15", v: "5-star reviews" },
              { k: "Same day", v: "typical response" },
              { k: "Nick", v: "answers personally" },
            ].map((s, i) => (
              <div key={s.k} className={`${i > 0 ? "md:border-l md:border-line md:pl-6" : ""}`}>
                <div className="font-display text-5xl lg:text-6xl leading-none">{s.k}</div>
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="work" className="border-b border-line">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-4">
                How it works
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                From call<br />
                <span className="italic">to dry roof.</span>
              </h2>
            </div>
            <ol className="lg:col-span-8 space-y-10">
              {[
                {
                  no: "I.",
                  title: "You call.",
                  body:
                    "Nick picks up. He asks what you&rsquo;re seeing, what it&rsquo;s doing, and when he can come look. No voicemail maze.",
                },
                {
                  no: "II.",
                  title: "He climbs.",
                  body:
                    "On your roof, often the same day. Diagnosis is done in person — not from a satellite image or a sales deck.",
                },
                {
                  no: "III.",
                  title: "A real quote.",
                  body:
                    "Written, delivered the same day when possible. No aggressive closing. No surprise line items.",
                },
                {
                  no: "IV.",
                  title: "The work.",
                  body:
                    "Crews are dispatched within days. The roof is patched or replaced, the site is cleaned, and Nick answers follow-up questions for as long as you need.",
                },
              ].map((step) => (
                <li key={step.no} className="grid grid-cols-[auto_1fr] gap-6 items-baseline">
                  <div className="font-display italic text-sun text-4xl">{step.no}</div>
                  <div>
                    <h3 className="font-display text-2xl lg:text-3xl leading-tight">{step.title}</h3>
                    <p
                      className="mt-3 text-[17px] text-mute leading-[1.7] max-w-[55ch]"
                      dangerouslySetInnerHTML={{ __html: step.body }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-b border-line bg-sun-soft/30">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
            <div className="max-w-2xl mb-16">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-4">
                Services
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                Four things,<br />
                <span className="italic">done well.</span>
              </h2>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {SERVICES.map((s) => (
                <li key={s.no} className="py-10 grid lg:grid-cols-12 gap-6 items-baseline">
                  <div className="lg:col-span-1 font-mono text-xs text-mute">{s.no}</div>
                  <h3 className="lg:col-span-4 font-display text-3xl lg:text-4xl leading-tight">
                    {s.name}
                  </h3>
                  <p className="lg:col-span-7 text-[17px] text-mute leading-[1.7] max-w-[55ch]">
                    {s.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="border-b border-line">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
            <div className="max-w-2xl mb-16">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-4">
                Reviews
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                Fifteen roofs.<br />
                <span className="italic text-sun">Fifteen five-star reviews.</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
              {TESTIMONIALS.map((t, i) => (
                <figure key={i} className="border-t border-ink pt-6">
                  <blockquote className="font-display text-2xl lg:text-[26px] leading-snug">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
                    {t.attr}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-16 max-w-[60ch] font-display italic text-mute text-xl">
              Nick replies personally to every Google review — the good ones and the
              quick ones and the long ones. It&rsquo;s the same voice you get on the phone.
            </p>
          </div>
        </section>

        {/* Personal block */}
        <section className="border-b border-line">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-4">
                Why Nick
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                The roofer<br />
                <span className="italic">who stays on the line.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[17px] lg:text-lg text-mute leading-[1.75] max-w-[58ch]">
              <p>
                Most roofing companies answer a call center first, then a scheduler, then
                eventually, if you&rsquo;re lucky, a roofer. Solar and Roofs with Nick works
                the other way around: you call, Nick answers, and if there is anything to
                climb, he climbs it himself.
              </p>
              <p>
                That simple choice — be the one who shows up — is how the company earned
                fifteen five-star reviews without a website, without a billboard, and
                without a single paid ad. It is also why Nick replies personally to every
                piece of feedback that comes in.
              </p>
              <p>
                Household welcome is part of the same principle. LGBTQ+ friendly, judgment
                free, and the quote you hear on the phone is the quote you see in writing.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute mb-4">
              Contact
            </div>
            <h2 className="font-display font-normal text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] max-w-[16ch]">
              Call Nick.<br />
              <span className="italic text-sun">He&rsquo;ll answer.</span>
            </h2>
            <a
              href={PHONE_HREF}
              className="mt-12 inline-block font-display text-5xl lg:text-7xl border-b-2 border-ink pb-1 hover:text-sun hover:border-sun transition-colors"
            >
              {PHONE}
            </a>

            <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-10 border-t border-line pt-10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute mb-2">
                  Hours
                </div>
                <div className="font-display text-xl">Mon – Sat · 8a to 6p</div>
                <div className="text-sm text-mute mt-1">Closed Sundays.</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute mb-2">
                  Area served
                </div>
                <div className="font-display text-xl">Fresno &amp; greater Fresno County</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute mb-2">
                  Also listed on
                </div>
                <a href={MAPS} target="_blank" rel="noreferrer" className="font-display text-xl hover:text-sun underline underline-offset-4">
                  Google Maps →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="pride-rule" aria-hidden />
        <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-mute">
          <div className="font-display text-xl text-ink">
            Solar &amp; Roofs <span className="italic text-mute">with Nick</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={PHONE_HREF} className="hover:text-ink">{PHONE}</a>
            <span>·</span>
            <span>Fresno, CA</span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
