export default function ServicesPage() {
  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">RECO Services</p>

          <h1>Practical support for real-life reconciliation.</h1>

          <p>
            We help families, couples, friends, communities, churches, and
            workplaces move from conflict, silence, and pain toward healing,
            understanding, and peace.
          </p>

          <a href="/questionnaire" className="primaryBtn">
            Request Support
          </a>
        </div>
      </section>

      <section className="services">
        <p className="sectionTag center">What We Help With</p>

        <h2 className="centerTitle">
          Reconciliation services designed for sensitive situations
        </h2>

        <div className="cards">
          <div className="card">
            <span>👨‍👩‍👧</span>
            <h3>Family Reconciliation</h3>
            <p>
              Helping parents, children, siblings, and relatives reconnect after
              disagreement, distance, silence, or emotional pain.
            </p>
          </div>

          <div className="card">
            <span>💍</span>
            <h3>Marriage & Relationship Peace</h3>
            <p>
              Supporting couples through guided conversations that encourage
              forgiveness, understanding, accountability, and healing.
            </p>
          </div>

          <div className="card">
            <span>🤝</span>
            <h3>Friendship Restoration</h3>
            <p>
              Helping friends rebuild trust after betrayal, misunderstanding,
              broken communication, or long periods of silence.
            </p>
          </div>

          <div className="card">
            <span>🕊️</span>
            <h3>Community Peace Building</h3>
            <p>
              Supporting peaceful dialogue between neighbours, groups, teams,
              ministries, churches, and communities.
            </p>
          </div>

          <div className="card">
            <span>🏢</span>
            <h3>Workplace & Business Mediation</h3>
            <p>
              Helping colleagues, partners, teams, and small businesses resolve
              tension through respectful conversation.
            </p>
          </div>

          <div className="card">
            <span>🙏</span>
            <h3>Church & Ministry Reconciliation</h3>
            <p>
              Supporting peaceful resolution where spiritual communities,
              leaders, members, or ministry teams have experienced conflict.
            </p>
          </div>

          <div className="card">
            <span>🔒</span>
            <h3>Private Counselling Support</h3>
            <p>
              Creating a safe, confidential space for individuals who need
              guidance before beginning a reconciliation process.
            </p>
          </div>

          <div className="card">
            <span>🎙️</span>
            <h3>Consent-Based Story Sharing</h3>
            <p>
              With clear permission from all parties, successful reconciliation
              stories may be documented as testimonies of healing.
            </p>
          </div>
        </div>
      </section>

      <section className="process">
        <p className="sectionTag">How We Support You</p>

        <h2>Every reconciliation process is handled with care.</h2>

        <div className="steps">
          <div>
            <strong>01</strong>
            <h3>Confidential Listening</h3>
            <p>
              We first understand your story privately before any step is taken.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Safety Check</h3>
            <p>
              We consider emotional safety, consent, danger, abuse, and legal
              concerns before mediation.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Guided Contact</h3>
            <p>
              We approach the other party respectfully and only with wisdom and
              care.
            </p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Peace Dialogue</h3>
            <p>
              We guide conversations toward understanding, accountability,
              forgiveness, and restoration.
            </p>
          </div>
        </div>
      </section>

      <section className="impactSection">
        <p className="sectionTag center">Our Promise</p>

        <h2 className="centerTitle">
          We do not force reconciliation. We guide it safely.
        </h2>

        <div className="impactGrid">
          <div className="impactCard">
            <h3>Consent</h3>
            <p>Every step depends on willingness and clear agreement.</p>
          </div>

          <div className="impactCard">
            <h3>Privacy</h3>
            <p>Your story is handled with dignity and confidentiality.</p>
          </div>

          <div className="impactCard">
            <h3>Peace</h3>
            <p>The goal is understanding, not pressure or blame.</p>
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Need help restoring a relationship?</h2>

          <p>
            Start with a simple request. RECO Foundation will listen carefully
            and guide the next step toward peace.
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