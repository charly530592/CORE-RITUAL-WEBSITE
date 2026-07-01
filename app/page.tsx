const navItems = [
  "Studio",
  "Concierge",
  "Functional Kitchen",
  "Longevity",
  "Partners",
  "Membership",
  "Book"
];

const categories = [
  {
    title: "Core Ritual Studio",
    description:
      "Private and semi-private Lagree sessions inside our intimate 4-bed studio."
  },
  {
    title: "Functional Kitchen",
    description:
      "Functional food, matcha, meal prep, chef-led nutrition and wellness dining through selected partners."
  },
  {
    title: "Wellness Concierge",
    description:
      "Personalized itineraries, bookings, transportation, hotel access, villa services and daily wellness planning."
  },
  {
    title: "Recovery",
    description:
      "Massage, sauna, ice bath, hyperbaric, lymphatic drainage, red light and recovery therapies through approved partners."
  },
  {
    title: "Longevity",
    description:
      "Functional medicine, biomarker testing, sleep optimization, hormone support, supplementation and medical wellness."
  },
  {
    title: "Peptides & Advanced Wellness",
    description:
      "Access to premium peptide and advanced wellness products through authorized distribution and professional guidance where required."
  }
];

const itinerary = [
  {
    time: "Morning",
    items: ["Private Lagree at Core Ritual Studio", "Functional matcha", "Biomarker consultation"]
  },
  {
    time: "Afternoon",
    items: ["Lymphatic drainage", "Hotel spa access", "Functional lunch"]
  },
  {
    time: "Evening",
    items: ["Breathwork", "Private chef dinner", "Sleep recovery protocol"]
  }
];

const memberships = [
  {
    name: "Essential",
    intro: "For locals and digital members.",
    features: [
      "Platform access",
      "Preferred partner rates",
      "Online wellness content",
      "Monthly concierge request"
    ]
  },
  {
    name: "Plus",
    intro: "For members living the Core Ritual lifestyle.",
    featured: true,
    features: [
      "Studio priority booking",
      "Concierge planning",
      "Partner discounts",
      "Wellness itinerary design",
      "Functional kitchen benefits"
    ]
  },
  {
    name: "Black",
    intro: "For high-touch wellness clients.",
    features: [
      "Dedicated wellness concierge",
      "Custom monthly protocol",
      "Hotel, spa and clinic coordination",
      "Private chef and transportation planning",
      "Longevity and peptide coordination through approved professionals"
    ]
  }
];

const partners = [
  "Hotels & Villas",
  "Spas & Recovery",
  "Clinics & Doctors",
  "Private Chefs",
  "Beauty & Aesthetics",
  "Transportation",
  "Wellness Experiences",
  "Functional Nutrition"
];

const platformFeatures = [
  "Book studio sessions",
  "Request concierge support",
  "Reserve partner experiences",
  "Create wellness itineraries",
  "Access online classes",
  "Shop approved wellness products",
  "Manage memberships"
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        Now opening in Tulum - private Lagree, concierge wellness, recovery, nutrition & longevity.
      </div>

      <header className="site-header">
        <a href="#" className="brand" aria-label="Core Ritual home">
          Core Ritual
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
        <a href="#membership" className="button button-small button-light">
          Request Access
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Tulum, Mexico</p>
          <h1 id="hero-title">The Wellness Passport of Tulum</h1>
          <p className="hero-subhead">
            Move, recover, nourish and optimize through one curated wellness concierge platform.
          </p>
          <p className="hero-body">
            Core Ritual connects you to the most trusted wellness experiences in Tulum - from
            private Lagree sessions and functional nutrition to recovery, medical wellness,
            peptides, hotels, spas and bespoke concierge itineraries.
          </p>
          <div className="actions">
            <a className="button button-light" href="#membership">
              Become a Member
            </a>
            <a className="button button-ghost" href="#ecosystem">
              Explore the Ecosystem
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Luxury wellness studio in Tulum">
          <div className="visual-panel visual-panel-main">
            <span>Private Lagree</span>
            <strong>4-bed studio</strong>
          </div>
          <div className="visual-panel visual-panel-float">
            <span>Concierge</span>
            <strong>Curated daily rituals</strong>
          </div>
        </div>
      </section>

      <section className="intro band-light" id="ecosystem">
        <div>
          <p className="eyebrow">Digital-first, personally curated</p>
          <h2>Not a gym. Not a spa. A wellness ecosystem.</h2>
        </div>
        <p>
          Core Ritual is a digital-first wellness platform with a physical home base in Tulum. Our
          private Lagree studio is the beginning. Through curated partners, members gain access to
          the best spas, clinics, hotels, recovery therapies, functional doctors, private chefs,
          beauty providers and longevity protocols in the region.
        </p>
      </section>

      <section className="section dark-section" id="studio">
        <div className="section-heading">
          <p className="eyebrow">The ecosystem</p>
          <h2>Everything that supports a life in ritual.</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.title}>
              <span />
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </article>
          ))}
        </div>
        <p className="disclaimer">
          Peptide and medical wellness services are offered only where legally permitted and may
          require evaluation by licensed professionals.
        </p>
      </section>

      <section className="ritual-section band-ivory" id="concierge">
        <div className="ritual-copy">
          <p className="eyebrow">Designed around you</p>
          <h2>Your ritual, designed for you.</h2>
          <p>
            A calm, high-touch concierge layer connects studio movement, clinical guidance,
            recovery, nourishment and hospitality into one considered day.
          </p>
        </div>
        <div className="itinerary">
          {itinerary.map((block) => (
            <article key={block.time}>
              <h3>{block.time}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section membership" id="membership">
        <div className="section-heading centered">
          <p className="eyebrow">Membership</p>
          <h2>Access built for every way you live Tulum.</h2>
        </div>
        <div className="membership-grid">
          {memberships.map((tier) => (
            <article className={`membership-card ${tier.featured ? "featured" : ""}`} key={tier.name}>
              <div>
                <p className="tier-label">{tier.name}</p>
                <h3>{tier.intro}</h3>
              </div>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="button button-dark" href="mailto:hello@coreritual.com">
                Request Access
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="partners dark-section" id="partners">
        <div className="partners-copy">
          <p className="eyebrow">Partner ecosystem</p>
          <h2>Powered by Tulum&apos;s best wellness partners.</h2>
          <p>
            We partner with selected hotels, spas, clinics, doctors, chefs, recovery providers,
            beauty experts and experience curators to create one seamless wellness journey.
          </p>
        </div>
        <div className="partner-list" aria-label="Partner categories">
          {partners.map((partner) => (
            <span key={partner}>{partner}</span>
          ))}
        </div>
      </section>

      <section className="platform band-light" id="functional-kitchen">
        <div className="device" aria-hidden="true">
          <div className="device-top" />
          <div className="device-card">Lagree - 8:00 AM</div>
          <div className="device-card muted">Lymphatic drainage - 2:30 PM</div>
          <div className="device-card">Chef dinner - 7:45 PM</div>
        </div>
        <div>
          <p className="eyebrow">Digital platform</p>
          <h2>One platform. Every ritual.</h2>
          <div className="feature-grid">
            {platformFeatures.map((feature) => (
              <span key={feature}>{feature}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" id="longevity">
        <p className="eyebrow">Core Ritual</p>
        <h2>Enter the Core Ritual ecosystem.</h2>
        <p>Private studio. Curated partners. Personalized wellness concierge. Built for Tulum.</p>
        <div className="actions">
          <a className="button button-light" href="mailto:hello@coreritual.com">
            Request Membership
          </a>
          <a className="button button-ghost" href="mailto:hello@coreritual.com">
            Become a Partner
          </a>
        </div>
      </section>

      <footer>
        <div>
          <a className="brand footer-brand" href="#">
            Core Ritual
          </a>
          <p>The Wellness Passport of Tulum</p>
        </div>
        <div className="footer-columns">
          <FooterColumn title="Explore" items={["Studio", "Concierge", "Functional Kitchen", "Longevity", "Membership"]} />
          <FooterColumn title="For Partners" items={["Hotels", "Spas", "Clinics", "Chefs", "Experiences"]} />
          <FooterColumn
            title="Contact"
            items={["Tulum, Mexico", "hello@coreritual.com", "Instagram"]}
          />
        </div>
      </footer>
    </main>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      {items.map((item) => (
        <a href={item.includes("@") ? `mailto:${item}` : "#"} key={item}>
          {item}
        </a>
      ))}
    </div>
  );
}
