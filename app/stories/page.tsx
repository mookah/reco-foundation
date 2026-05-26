export default function StoriesPage() {
  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">RECO Stories</p>

          <h1>Real stories of healing, peace, and reunion.</h1>

          <p>
            Every reconciliation story is sacred. With consent, RECO Foundation
            shares selected stories to inspire hope and show that peace is
            possible.
          </p>

          <a href="/questionnaire" className="primaryBtn">
            Start Your Story
          </a>
        </div>
      </section>

      <section className="storiesSection">
        <p className="sectionTag center">Story Templates</p>

        <h2 className="centerTitle">Reconciliation can begin again</h2>

        <div className="storyGrid">
          <div className="storyCard">
            <span className="storyLabel">Family Reconciliation</span>

            <h3>“Years of silence finally ended.”</h3>

            <p>
              A father and son had lived with pain and distance for many years.
              Both wanted peace but neither knew how to start the conversation.
            </p>

            <div className="storyLine"></div>

            <p>
              Through guided support, RECO Foundation helped create a safe space
              where both could speak honestly, listen deeply, and begin healing.
            </p>

            <blockquote>
              “We did not need a perfect conversation. We needed a beginning.”
            </blockquote>
          </div>

          <div className="storyCard">
            <span className="storyLabel">Friendship Restoration</span>

            <h3>“One misunderstanding broke everything.”</h3>

            <p>
              Two close friends stopped speaking after conflict and
              disappointment. What started small became years of silence.
            </p>

            <div className="storyLine"></div>

            <p>
              RECO helped both sides approach the issue with humility,
              accountability, and understanding instead of blame.
            </p>

            <blockquote>
              “Peace came when we finally listened to each other.”
            </blockquote>
          </div>

          <div className="storyCard">
            <span className="storyLabel">Marriage & Relationship Peace</span>

            <h3>“We almost gave up.”</h3>

            <p>
              A couple facing emotional distance needed help having difficult
              conversations without anger, pressure, or fear.
            </p>

            <div className="storyLine"></div>

            <p>
              With guided dialogue, they learned to express pain, understand
              expectations, and rebuild communication step by step.
            </p>

            <blockquote>
              “The conversation gave us hope again.”
            </blockquote>
          </div>

          <div className="storyCard">
            <span className="storyLabel">Community Peace</span>

            <h3>“The conflict affected everyone.”</h3>

            <p>
              A community disagreement created tension between people who once
              worked together closely.
            </p>

            <div className="storyLine"></div>

            <p>
              RECO supported respectful dialogue so people could move away from
              division and toward shared understanding.
            </p>

            <blockquote>
              “Peace became possible when respect returned.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="stories">
        <div className="storyBox">
          <p className="sectionTag">Consent First</p>

          <h2>Your story belongs to you.</h2>

          <p>
            RECO Foundation does not record, publish, replay, or share any story
            without clear permission from everyone involved.
          </p>

          <p className="consentNote">
            Recording is optional. Publication is optional. Consent is required
            at every stage.
          </p>

          <a href="/questionnaire" className="primaryBtn">
            Begin Safely
          </a>
        </div>
      </section>

      <section className="ctaSection">
        <div className="ctaBox">
          <h2>Your healing story can start today.</h2>

          <p>
            Whether the situation is family, friendship, relationship, church,
            workplace, or community conflict, RECO Foundation is ready to listen.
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