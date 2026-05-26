export default function AboutPage() {
  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">About RECO Foundation</p>

          <h1>Restoring peace where relationships have broken.</h1>

          <p>
            RECO Foundation exists to help families, couples, friends,
            communities, churches, and workplaces rebuild trust through guided
            reconciliation, counselling, mediation, and peaceful dialogue.
          </p>

          <a href="/questionnaire" className="primaryBtn">
            Start Reconciliation
          </a>
        </div>
      </section>

      <section className="intro">
        <div>
          <p className="sectionTag">Who We Are</p>
          <h2>A bridge for healing, understanding, and restoration.</h2>
        </div>

        <p>
          Many people desire peace but do not know how to take the first step.
          RECO Foundation becomes that bridge — listening with compassion,
          understanding both sides, and creating a safe space for honest
          conversations that lead to healing.
        </p>
      </section>

      <section className="services">
        <p className="sectionTag center">Our Foundation</p>

        <h2 className="centerTitle">Built on dignity, trust, and peace</h2>

        <div className="cards">
          <div className="card">
            <span>🕊️</span>
            <h3>Our Mission</h3>
            <p>
              To restore broken relationships through counselling, mediation,
              guided conversations, and peaceful reconciliation support.
            </p>
          </div>

          <div className="card">
            <span>🌍</span>
            <h3>Our Vision</h3>
            <p>
              To see families, communities, and institutions healed and united
              through forgiveness, understanding, and responsible dialogue.
            </p>
          </div>

          <div className="card">
            <span>🤝</span>
            <h3>Our Approach</h3>
            <p>
              We do not force reconciliation. We listen, guide, protect dignity,
              and help people move toward peace at a healthy pace.
            </p>
          </div>

          <div className="card">
            <span>🔒</span>
            <h3>Our Promise</h3>
            <p>
              Every case is handled with care, confidentiality, consent,
              emotional safety, and respect for everyone involved.
            </p>
          </div>
        </div>
      </section>

      <section className="impactSection">
        <p className="sectionTag center">Why It Matters</p>

        <h2 className="centerTitle">
          One peaceful conversation can change a family forever.
        </h2>

        <div className="impactGrid">
          <div className="impactCard">
            <h3>Peace</h3>
            <p>We help people move from silence and pain toward understanding.</p>
          </div>

          <div className="impactCard">
            <h3>Healing</h3>
            <p>We create safe spaces where wounds can be acknowledged.</p>
          </div>

          <div className="impactCard">
            <h3>Trust</h3>
            <p>We support honest communication and responsible restoration.</p>
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Healing can begin with one honest conversation.</h2>

          <p>
            Whether it is family, marriage, friendship, community, or ministry
            conflict, RECO Foundation is ready to walk with you toward peace.
          </p>

          <div className="ctaBtns">
            <a href="/questionnaire" className="primaryBtn">
              Start Questionnaire
            </a>

            <a
              href="https://wa.me/260972145856"
              target="_blank"
              rel="noreferrer"
              className="secondaryBtn"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}