"use client";

import { useEffect, useMemo, useState } from "react";

const emptyAnswers = {
  name: "",
  phone: "",
  type: "",
  person: "",
  story: "",
  danger: "",
  counselling: "",
  recording: "",
  consent: "",
  publication: "",
};

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [chatSent, setChatSent] = useState(false);

  const questions = useMemo(
    () => [
      {
        key: "name",
        question: "Hello, I’m RECO Assistant. What is your full name?",
        type: "text",
        placeholder: "Example: Mary Banda",
      },
      {
        key: "phone",
        question: "What WhatsApp number can our team contact you on?",
        type: "text",
        placeholder: "Example: 0972 145 856",
      },
      {
        key: "type",
        question: "What type of reconciliation do you need?",
        type: "select",
        options: [
          "Family reconciliation",
          "Marriage / relationship reconciliation",
          "Friendship reconciliation",
          "Community reconciliation",
          "Church / ministry reconciliation",
          "Workplace / business reconciliation",
        ],
      },
      {
        key: "person",
        question: "Who do you want to reconcile with?",
        type: "text",
        placeholder: "Example: My father, my friend, my partner...",
      },
      {
        key: "story",
        question: "Briefly tell us what happened.",
        type: "textarea",
        placeholder: "Share a short summary of the situation...",
      },
      {
        key: "danger",
        question: "Is there any danger, abuse, violence, or legal issue involved?",
        type: "select",
        options: [
          "No danger involved",
          "I am not sure",
          "Yes, there may be danger or abuse",
          "Yes, there may be a legal issue",
        ],
      },
      {
        key: "counselling",
        question:
          "Are you willing to attend a guided counselling or mediation session?",
        type: "select",
        options: ["Yes, I am willing", "Maybe, I need guidance", "Not yet"],
      },
      {
        key: "recording",
        question:
          "Would you be open to the session being recorded if everyone agrees?",
        type: "select",
        options: [
          "Yes, I am open to recording",
          "No, I prefer private counselling only",
          "I am not sure yet",
        ],
      },
      {
        key: "consent",
        question:
          "Do you understand that recording requires clear consent from all parties involved?",
        type: "select",
        options: ["Yes, I understand", "I need more explanation first"],
      },
      {
        key: "publication",
        question:
          "If recorded, would you be open to the story being replayed or shared publicly?",
        type: "select",
        options: [
          "Yes, with written permission and approval",
          "No, it should remain private",
          "I would decide after the session",
        ],
      },
    ],
    []
  );

  const currentQuestion = questions[step];
  const currentValue = answers[currentQuestion.key as keyof typeof answers];
  const progress = Math.round(((step + 1) / questions.length) * 100);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  function updateAnswer(value: string) {
    setChatSent(false);

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.key]: value,
    }));
  }

  function nextStep() {
    if (!String(currentValue).trim()) return;

    if (step < questions.length - 1) {
      setStep(step + 1);
    }
  }

  function previousStep() {
    if (step > 0) {
      setStep(step - 1);
    }
  }

  function resetQuestionnaire() {
    setAnswers(emptyAnswers);
    setStep(0);
    setChatSent(true);
  }

  function sendAdvancedChatbot() {
    const whatsappMessage = encodeURIComponent(
      `RECO ADVANCED QUESTIONNAIRE:

Name: ${answers.name}
Phone: ${answers.phone}
Type: ${answers.type}
Wants to reconcile with: ${answers.person}
Story: ${answers.story}
Danger / Abuse / Legal Issue: ${answers.danger}
Willing for counselling: ${answers.counselling}
Open to recording: ${answers.recording}
Understands consent: ${answers.consent}
Publication preference: ${answers.publication}`
    );

    window.open(`https://wa.me/260972145856?text=${whatsappMessage}`, "_blank");

    resetQuestionnaire();
  }

  function sendMainForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const phone = String(formData.get("phone") || "");
    const type = String(formData.get("type") || "");
    const message = String(formData.get("message") || "");

    const whatsappMessage = encodeURIComponent(
      `RECO REQUEST:

Name: ${name}
Phone: ${phone}
Type: ${type}
Message: ${message}`
    );

    window.open(`https://wa.me/260972145856?text=${whatsappMessage}`, "_blank");

    form.reset();
  }

  return (
    <main className="site">
      <section className="hero">
        <nav className="nav">
          <a className="logo" href="#">
            <img src="/images/logo.png" alt="RECO Foundation Logo" />
            <span>RECO Foundation</span>
          </a>

          <div className="navLinks">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#stories">Stories</a>
            <a href="#questionnaire">Questionnaire</a>
            <a href="#contact">Contact</a>
          </div>

          <a className="navBtn" href="#questionnaire">
            Start Healing
          </a>
        </nav>

        <div className="heroContent">
          <p className="tag">Peace • Family • Friendship • Love</p>

          <h1>We bridge broken relationships back to peace.</h1>

          <p className="heroText">
            RECO Foundation helps families, friends, couples, and communities
            find understanding, healing, and reconciliation through guided
            counselling, mediation, and peaceful dialogue.
          </p>

          <div className="heroBtns">
            <a href="#questionnaire" className="primaryBtn">
              Start Questionnaire
            </a>

            <a href="#process" className="secondaryBtn">
              How It Works
            </a>
          </div>
        </div>
      </section>

      <section className="intro fade" id="about">
        <div>
          <p className="sectionTag">About RECO</p>
          <h2>A foundation created to restore what conflict has broken.</h2>
        </div>

        <p>
          Many people want to reconcile but do not know how to approach the
          other person. RECO Foundation becomes the bridge — listening,
          understanding both sides, guiding conversations, and helping people
          reach peace with dignity.
        </p>
      </section>

      <section className="services fade" id="services">
        <p className="sectionTag center">What We Help With</p>

        <h2 className="centerTitle">
          Reconciliation services for real-life situations
        </h2>

        <div className="cards">
          <div className="card">
            <span>👨‍👩‍👧</span>
            <h3>Family Reunion</h3>
            <p>
              Helping parents, children, siblings, and relatives reconnect after
              pain, distance, or misunderstanding.
            </p>
          </div>

          <div className="card">
            <span>💍</span>
            <h3>Marriage & Relationship Peace</h3>
            <p>
              Guided conversations for couples seeking healing, forgiveness, and
              renewed understanding.
            </p>
          </div>

          <div className="card">
            <span>🤝</span>
            <h3>Friendship Reconciliation</h3>
            <p>
              Helping friends rebuild trust after betrayal, arguments, silence,
              or broken communication.
            </p>
          </div>

          <div className="card">
            <span>🕊️</span>
            <h3>Community Peace Building</h3>
            <p>
              Supporting peace between groups, teams, churches, neighbours, and
              communities.
            </p>
          </div>
        </div>
      </section>

      <section className="process fade" id="process">
        <p className="sectionTag">Our Process</p>

        <h2>How reconciliation begins</h2>

        <div className="steps">
          <div>
            <strong>01</strong>
            <h3>You reach out</h3>
            <p>You tell us your story and who you want to reconcile with.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>We listen deeply</h3>
            <p>
              We understand the situation with care, confidentiality, and wisdom.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>We approach gently</h3>
            <p>
              With respect, we initiate peaceful contact and invite dialogue.
            </p>
          </div>

          <div>
            <strong>04</strong>
            <h3>We guide peace</h3>
            <p>
              Through counselling and mediation, we help both sides reach
              understanding.
            </p>
          </div>
        </div>
      </section>

      <section className="stories fade" id="stories">
        <div className="storyBox">
          <p className="sectionTag">RECO Stories</p>

          <h2>Real reunions. Real healing. Real stories.</h2>

          <p>
            With full consent, successful reconciliation stories may be recorded
            and shared as powerful testimonies of peace, healing, and reunion.
          </p>

          <p className="consentNote">
            Recording is optional. No counselling or reconciliation session will
            be recorded or published without clear consent from all parties
            involved.
          </p>

          <a href="#questionnaire" className="primaryBtn">
            Start Your Story
          </a>
        </div>
      </section>

      <section className="storiesSection fade">
        <p className="sectionTag center">Story Templates</p>

        <h2 className="centerTitle">Real Stories of Reconciliation</h2>

        <div className="storyGrid">
          <div className="storyCard">
            <span className="storyLabel">Friendship Reconciliation</span>

            <h3>“We stopped talking for 3 years…”</h3>

            <p>
              James and Brian were best friends since school. But one
              misunderstanding about money broke their bond. What started as a
              small disagreement became silence, distance, and pain.
            </p>

            <div className="storyLine"></div>

            <p>
              James reached out to RECO Foundation because he wanted peace but
              did not know how to approach Brian. RECO listened, contacted Brian
              respectfully, and helped both friends sit down for a guided
              conversation.
            </p>

            <blockquote>
              “I almost lost a brother over something we never fully talked
              about.”
            </blockquote>
          </div>

          <div className="storyCard">
            <span className="storyLabel">Family Reconciliation</span>

            <h3>“A father and son divided…”</h3>

            <p>
              After a disagreement about life choices, a young man left home and
              cut communication with his father. Years passed, but both carried
              pain in silence.
            </p>

            <div className="storyLine"></div>

            <p>
              The son contacted RECO Foundation asking for help. RECO approached
              the father gently. Behind the anger, there was still deep love.
              Their reunion became the beginning of healing.
            </p>

            <blockquote>
              “We didn’t need perfection… we needed understanding.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="advancedChat fade" id="questionnaire">
        <div className="chatLeft">
          <p className="sectionTag">RECO Assistant</p>

          <h2>Start with a real guided intake chat</h2>

          <p>
            This premium intake assistant helps us understand your situation
            before we contact you. It asks one question at a time and handles
            recording consent carefully.
          </p>

          <div className="privacyBox">
            <h3>Important consent notice</h3>

            <p>
              Recording is optional. Sessions will only be recorded, replayed,
              or published when everyone involved gives clear consent.
            </p>
          </div>
        </div>

        <div className="chatWindow">
          <div className="chatHeader">
            <div>
              <strong>RECO Assistant</strong>
              <span>Online intake guide</span>
            </div>

            <small>{progress}%</small>
          </div>

          <div className="progressTrack">
            <div
              className="progressFill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {chatSent && (
            <div className="successNotice">
              Your questionnaire has been prepared in WhatsApp. The form has
              been reset for the next applicant.
            </div>
          )}

          <div className="chatBody">
            {questions.slice(0, step + 1).map((item, index) => {
              const value = answers[item.key as keyof typeof answers];

              return (
                <div key={item.key} className="chatPair">
                  <div className="botBubble">{item.question}</div>

                  {value && <div className="userBubble">{value}</div>}

                  {index === step && (
                    <div className="answerArea">
                      {item.type === "textarea" && (
                        <textarea
                          value={currentValue}
                          placeholder={item.placeholder}
                          onChange={(e) => updateAnswer(e.target.value)}
                        />
                      )}

                      {item.type === "text" && (
                        <input
                          value={currentValue}
                          placeholder={item.placeholder}
                          onChange={(e) => updateAnswer(e.target.value)}
                        />
                      )}

                      {item.type === "select" && (
                        <div className="optionGrid">
                          {item.options?.map((option) => (
                            <button
                              type="button"
                              key={option}
                              className={
                                currentValue === option
                                  ? "optionBtn active"
                                  : "optionBtn"
                              }
                              onClick={() => updateAnswer(option)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="chatActions">
            <button
              type="button"
              className="backBtn"
              onClick={previousStep}
              disabled={step === 0}
            >
              Back
            </button>

            {step < questions.length - 1 ? (
              <button
                type="button"
                className="nextBtn"
                onClick={nextStep}
                disabled={!String(currentValue).trim()}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className="sendBtn"
                onClick={sendAdvancedChatbot}
                disabled={!String(currentValue).trim()}
              >
                Send to WhatsApp
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="impactSection fade">
        <p className="sectionTag center">Our Impact</p>

        <h2 className="centerTitle">
          Restoring peace one conversation at a time
        </h2>

        <div className="impactGrid">
          <div className="impactCard">
            <h3>120+</h3>
            <p>Guided reconciliation conversations</p>
          </div>

          <div className="impactCard">
            <h3>75+</h3>
            <p>Families and relationships assisted</p>
          </div>

          <div className="impactCard">
            <h3>40+</h3>
            <p>Successful peace mediation sessions</p>
          </div>

          <div className="impactCard">
            <h3>24/7</h3>
            <p>Online support accessibility</p>
          </div>
        </div>
      </section>

      <section className="testimonials fade">
        <p className="sectionTag center">Voices of Healing</p>

        <h2 className="centerTitle">
          What people are saying about RECO Foundation
        </h2>

        <div className="testimonialGrid">
          <div className="testimonialCard">
            <p>
              “RECO Foundation helped us have the conversation we avoided for
              years. Peace finally returned to our family.”
            </p>

            <span>— Anonymous Family</span>
          </div>

          <div className="testimonialCard">
            <p>
              “The guided counselling gave us understanding instead of anger. We
              are now rebuilding our relationship.”
            </p>

            <span>— Anonymous Couple</span>
          </div>

          <div className="testimonialCard">
            <p>
              “I never thought reconciliation was possible until RECO stepped in
              with wisdom and care.”
            </p>

            <span>— Anonymous Visitor</span>
          </div>
        </div>
      </section>

      <section className="faqSection fade">
        <p className="sectionTag center">Questions & Answers</p>

        <h2 className="centerTitle">Frequently asked questions</h2>

        <div className="faqGrid">
          <div className="faqCard">
            <h3>Is counselling confidential?</h3>

            <p>Yes. Every conversation is handled privately and respectfully.</p>
          </div>

          <div className="faqCard">
            <h3>Are sessions recorded?</h3>

            <p>
              Only if every involved party gives clear consent and approval.
            </p>
          </div>

          <div className="faqCard">
            <h3>Can RECO help families and couples?</h3>

            <p>
              Yes. We support family reconciliation, marriages, friendships,
              communities, and ministries.
            </p>
          </div>

          <div className="faqCard">
            <h3>How do I start?</h3>

            <p>
              Simply complete the questionnaire or contact us directly on
              WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="ctaSection fade">
        <div className="ctaBox">
          <h2>Healing can begin with one honest conversation.</h2>

          <p>
            Reach out today and allow RECO Foundation to help guide the path
            toward peace, understanding, and restoration.
          </p>

          <div className="ctaBtns">
            <a
              href="https://wa.me/260972145856"
              target="_blank"
              rel="noreferrer"
              className="primaryBtn"
            >
              Chat on WhatsApp
            </a>

            <a href="#questionnaire" className="secondaryBtn">
              Start Questionnaire
            </a>
          </div>
        </div>
      </section>

      <section className="safety fade">
        <h2>Built on trust, consent, and emotional safety.</h2>

        <p>
          RECO Foundation does not force reconciliation. Every step is
          voluntary, respectful, confidential, and handled with care.
        </p>
      </section>

      <section className="contact fade" id="contact">
        <div>
          <p className="sectionTag">Quick Request</p>

          <h2>Request reconciliation support</h2>

          <p>Tell us your situation and our team will contact you privately.</p>
        </div>

        <form className="form" onSubmit={sendMainForm}>
          <input name="name" type="text" placeholder="Your full name" required />

          <input
            name="phone"
            type="tel"
            placeholder="Phone / WhatsApp number"
            required
          />

          <select name="type" required defaultValue="">
            <option value="" disabled>
              Type of reconciliation
            </option>
            <option>Family reunion</option>
            <option>Marriage / relationship</option>
            <option>Friendship</option>
            <option>Community conflict</option>
          </select>

          <textarea
            name="message"
            placeholder="Briefly tell us what happened"
            required
          ></textarea>

          <button type="submit">Submit Request on WhatsApp</button>
        </form>
      </section>

      <a
        className="whatsappFloat"
        href="https://wa.me/260972145856"
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>

      <footer className="premiumFooter">
        <div className="footerGlow"></div>

        <div className="footerTop">
          <div className="footerBrand">
            <img src="/images/logo.png" alt="RECO Foundation Logo" />

            <div>
              <h3>RECO Foundation</h3>

              <p>
                Bridging hearts. Restoring peace. Reuniting people through
                guided reconciliation, healing conversations, and peaceful
                dialogue.
              </p>

              <div className="footerSocials">
                <a
                  href="https://wa.me/260972145856"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>

                <a href="#">Facebook</a>

                <a href="#">Instagram</a>
              </div>
            </div>
          </div>

          <div className="footerLinks">
            <div>
              <h4>Navigation</h4>

              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#stories">Stories</a>
            </div>

            <div>
              <h4>Support</h4>

              <a href="#questionnaire">Questionnaire</a>
              <a href="#contact">Contact</a>
              <a
                href="https://wa.me/260972145856"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <div>
              <h4>Contact</h4>

              <span>Livingstone, Zambia</span>
              <span>+260 972 145 856</span>
              <span>recofoundation@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="footerBottom">
          <p>© 2026 RECO Foundation. All rights reserved.</p>

          <span>Built with compassion, dignity, and peaceful reconciliation.</span>
        </div>
      </footer>
    </main>
  );
}