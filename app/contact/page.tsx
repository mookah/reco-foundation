export default function ContactPage() {
  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">Contact RECO</p>

          <h1>Reach out privately. We are ready to listen.</h1>

          <p>
            Whether you need family, relationship, friendship, church, workplace,
            or community reconciliation support, RECO Foundation is here to help
            you begin safely.
          </p>

          <a
            href="https://wa.me/260972145856"
            target="_blank"
            rel="noreferrer"
            className="primaryBtn"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="contact">
        <div>
          <p className="sectionTag">Quick Contact</p>

          <h2>Request reconciliation support</h2>

          <p>
            Send us a private message. Our team will listen carefully and guide
            you on the next step.
          </p>
        </div>

        <div className="form">
          <h3>RECO Foundation</h3>

          <p>📍 Livingstone, Zambia</p>
          <p>📞 +260 972 145 856</p>
          <p>✉️ recofoundation@gmail.com</p>

          <a
            href="https://wa.me/260972145856?text=Hello%20RECO%20Foundation%2C%20I%20need%20reconciliation%20support."
            target="_blank"
            rel="noreferrer"
            className="primaryBtn"
          >
            Send WhatsApp Message
          </a>
        </div>
      </section>

      <section className="impactSection">
        <p className="sectionTag center">When To Contact Us</p>

        <h2 className="centerTitle">
          You can reach out before the situation gets worse.
        </h2>

        <div className="impactGrid">
          <div className="impactCard">
            <h3>Family Conflict</h3>
            <p>When silence, pain, or misunderstanding has divided loved ones.</p>
          </div>

          <div className="impactCard">
            <h3>Relationship Pain</h3>
            <p>When couples need guided, respectful communication.</p>
          </div>

          <div className="impactCard">
            <h3>Community Issues</h3>
            <p>When people need a neutral bridge for peaceful dialogue.</p>
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Peace can start with one message.</h2>

          <p>
            Contact RECO Foundation today and allow us to help you take the
            first step toward healing and restoration.
          </p>

          <div className="ctaBtns">
            <a
              href="https://wa.me/260972145856"
              target="_blank"
              rel="noreferrer"
              className="primaryBtn"
            >
              WhatsApp Now
            </a>

            <a href="/questionnaire" className="secondaryBtn">
              Start Questionnaire
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}