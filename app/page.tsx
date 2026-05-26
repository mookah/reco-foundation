export default function Home() {
  return (
    <main className="site">
      <section className="hero">
        <div className="heroContent">
          <p className="tag">RECO Foundation</p>

          <h1>
            Rebuilding relationships. <br />
            Restoring peace. <br />
            Reuniting <span className="greenText">hearts.</span>
          </h1>

          <p className="heroText">
            We help families, couples, friends, churches, workplaces, and
            communities heal through guided conversations, counselling,
            mediation, and reconciliation support.
          </p>

          <div className="heroBtns">
            <a href="/questionnaire" className="primaryBtn">
              Start Reconciliation →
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

        <div className="heroValueBar">
          <div className="heroValue">
            <span>🛡️</span>
            <div>
              <h3>Confidential</h3>
              <p>Your story is safe with us.</p>
            </div>
          </div>

          <div className="heroValue">
            <span>🤝</span>
            <div>
              <h3>Consent First</h3>
              <p>We act only with clear agreement.</p>
            </div>
          </div>

          <div className="heroValue">
            <span>💚</span>
            <div>
              <h3>Emotional Safety</h3>
              <p>We protect dignity and well-being.</p>
            </div>
          </div>

          <div className="heroValue">
            <span>🌿</span>
            <div>
              <h3>Peace Driven</h3>
              <p>Our goal is understanding, not pressure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div>
          <p className="sectionTag">About RECO</p>
          <h2>A foundation created to restore what conflict has broken.</h2>
        </div>

        <p>
          Many people want to reconcile but do not know how to begin. RECO
          Foundation becomes the bridge — listening with compassion,
          understanding both sides, and creating safe spaces for honest
          conversations that lead to healing.
        </p>
      </section>

      <section className="services">
        <p className="sectionTag center">What We Help With</p>

        <h2 className="centerTitle">
          Reconciliation services for sensitive real-life situations
        </h2>

        <div className="cards">
          <div className="card">
            <span>👨‍👩‍👧</span>
            <h3>Family Reconciliation</h3>
            <p>
              Helping parents, children, siblings, and relatives reconnect after
              pain, distance, or misunderstanding.
            </p>
          </div>

          <div className="card">
            <span>💍</span>
            <h3>Marriage & Relationship Peace</h3>
            <p>
              Guided support for couples seeking healing, forgiveness,
              accountability, and renewed communication.
            </p>
          </div>

          <div className="card">
            <span>🤝</span>
            <h3>Friendship Restoration</h3>
            <p>
              Helping friends rebuild trust after betrayal, arguments, silence,
              or broken communication.
            </p>
          </div>

          <div className="card">
            <span>🕊️</span>
            <h3>Community Peace Building</h3>
            <p>
              Supporting peaceful dialogue between churches, neighbours,
              workplaces, teams, and communities.
            </p>
          </div>
        </div>
      </section>

      <section className="process">
        <p className="sectionTag">Our Process</p>

        <h2>How reconciliation begins</h2>

        <div className="steps">
          <div>
            <strong>01</strong>
            <h3>You Reach Out</h3>
            <p>You share your story privately through WhatsApp or our intake form.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>We Listen Carefully</h3>
            <p>We understand the situation with care, wisdom, and confidentiality.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>We Approach Gently</h3>
            <p>If safe and appropriate, we invite peaceful dialogue with respect.</p>
          </div>

          <div>
            <strong>04</strong>
            <h3>We Guide Peace</h3>
            <p>We support honest conversation toward understanding and restoration.</p>
          </div>
        </div>
      </section>

      <section className="stories">
        <div className="storyBox">
          <p className="sectionTag">RECO Stories</p>

          <h2>Real reunions. Real healing. Real stories.</h2>

          <p>
            With full consent, successful reconciliation stories may be recorded
            and shared as testimonies of peace, healing, and restoration.
          </p>

          <p className="consentNote">
            Recording is optional. No session is recorded or published without
            clear permission from everyone involved.
          </p>

          <a href="/stories" className="primaryBtn">
            Explore Stories
          </a>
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
            <p>The goal is understanding, not pressure, blame, or shame.</p>
          </div>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Healing can begin with one honest conversation.</h2>

          <p>
            Whether it is family, marriage, friendship, church, workplace, or
            community conflict, RECO Foundation is ready to listen and help you
            take the first step toward peace.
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