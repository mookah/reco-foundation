export default function ProcessPage() {
  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">Our Process</p>

          <h1>How healing conversations begin.</h1>

          <p>
            Reconciliation is sensitive. That is why every step is handled with
            dignity, confidentiality, emotional safety, and guided care.
          </p>

          <a href="/questionnaire" className="primaryBtn">
            Begin the Process
          </a>
        </div>
      </section>

      <section className="process">
        <p className="sectionTag">Step by Step</p>

        <h2>Our guided reconciliation journey</h2>

        <div className="steps">
          <div>
            <strong>01</strong>
            <h3>You Reach Out</h3>
            <p>
              You contact RECO Foundation through the questionnaire or WhatsApp
              and tell us your situation privately.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>We Listen Carefully</h3>
            <p>
              Our team understands your story, the relationship involved, and
              the emotional background before taking action.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Safety & Consent Review</h3>
            <p>
              We assess whether there are concerns involving abuse, emotional
              harm, danger, or legal sensitivity.
            </p>
          </div>

          <div>
            <strong>04</strong>
            <h3>Gentle Contact</h3>
            <p>
              If appropriate, we respectfully approach the other party and
              invite peaceful dialogue.
            </p>
          </div>

          <div>
            <strong>05</strong>
            <h3>Guided Conversation</h3>
            <p>
              RECO facilitates honest communication, helping both sides express,
              listen, and understand.
            </p>
          </div>

          <div>
            <strong>06</strong>
            <h3>Healing & Restoration</h3>
            <p>
              Where possible, we support forgiveness, accountability,
              understanding, and a healthy path forward.
            </p>
          </div>
        </div>
      </section>

      <section className="impactSection">
        <p className="sectionTag center">Our Principles</p>

        <h2 className="centerTitle">
          Every reconciliation journey is built on trust
        </h2>

        <div className="impactGrid">
          <div className="impactCard">
            <h3>Confidentiality</h3>
            <p>Private stories stay protected and handled respectfully.</p>
          </div>

          <div className="impactCard">
            <h3>Consent</h3>
            <p>No recording, publication, or mediation without clear agreement.</p>
          </div>

          <div className="impactCard">
            <h3>Emotional Safety</h3>
            <p>Healing should never come through pressure or emotional harm.</p>
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Ready to begin a healing conversation?</h2>

          <p>
            RECO Foundation will walk with you through the process carefully and
            respectfully.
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