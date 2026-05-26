"use client";

import { useMemo, useState } from "react";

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

export default function QuestionnairePage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [sent, setSent] = useState(false);

  const questions = useMemo(
    () => [
      {
        key: "name",
        question: "What is your full name?",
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
        question: "Are you willing to attend guided counselling or mediation?",
        type: "select",
        options: ["Yes, I am willing", "Maybe, I need guidance", "Not yet"],
      },
      {
        key: "recording",
        question: "Would you be open to the session being recorded if everyone agrees?",
        type: "select",
        options: [
          "Yes, I am open to recording",
          "No, I prefer private counselling only",
          "I am not sure yet",
        ],
      },
      {
        key: "consent",
        question: "Do you understand that recording requires clear consent from all parties?",
        type: "select",
        options: ["Yes, I understand", "I need more explanation first"],
      },
      {
        key: "publication",
        question: "If recorded, would you be open to the story being shared publicly?",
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
  const currentKey = currentQuestion.key as keyof typeof answers;
  const currentValue = answers[currentKey];
  const progress = Math.round(((step + 1) / questions.length) * 100);

  function updateAnswer(value: string) {
    setSent(false);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.key]: value,
    }));
  }

  function nextStep() {
    if (!String(currentValue).trim()) return;

    if (step < questions.length - 1) {
      setStep((prev) => prev + 1);
    }
  }

  function previousStep() {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  }

  function resetForm() {
    setAnswers(emptyAnswers);
    setStep(0);
    setSent(true);
  }

  function sendToWhatsApp() {
    if (!String(currentValue).trim()) return;

    const message = encodeURIComponent(
      `RECO FOUNDATION RECONCILIATION REQUEST

Name: ${answers.name}
Phone: ${answers.phone}
Type of reconciliation: ${answers.type}
Wants to reconcile with: ${answers.person}

Story:
${answers.story}

Danger / Abuse / Legal Issue:
${answers.danger}

Willing for counselling:
${answers.counselling}

Open to recording:
${answers.recording}

Understands consent:
${answers.consent}

Publication preference:
${answers.publication}`
    );

    window.open(`https://wa.me/260972145856?text=${message}`, "_blank");
    resetForm();
  }

  return (
    <main className="site">
      <section className="aboutHero">
        <div className="aboutHeroOverlay">
          <p className="sectionTag">RECO Questionnaire</p>

          <h1>Start your reconciliation request.</h1>

          <p>
            Answer a few private questions. At the end, your answers will open
            in WhatsApp ready to send to RECO Foundation.
          </p>

          <a href="#start-questionnaire" className="primaryBtn">
            Begin Now
          </a>
        </div>
      </section>

      <section className="advancedChat" id="start-questionnaire">
        <div className="chatLeft">
          <p className="sectionTag">Private Intake</p>

          <h2>One question at a time, handled with care.</h2>

          <p>
            This guided form helps us understand your situation before we contact
            you. Your story should be handled with privacy, dignity, and consent.
          </p>

          <div className="privacyBox">
            <h3>Important consent notice</h3>
            <p>
              Recording is optional. No session will be recorded, replayed, or
              published without clear consent from everyone involved.
            </p>
          </div>
        </div>

        <div className="chatWindow">
          <div className="chatHeader">
            <div>
              <strong>RECO Assistant</strong>
              <span>Guided reconciliation intake</span>
            </div>

            <small>{progress}%</small>
          </div>

          <div className="progressTrack">
            <div
              className="progressFill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {sent && (
            <div className="successNotice">
              Your request was prepared in WhatsApp. The form has been reset.
            </div>
          )}

          <div className="chatBody">
            <div className="chatPair">
              <div className="botBubble">{currentQuestion.question}</div>

              <div className="answerArea">
                {currentQuestion.type === "textarea" && (
                  <textarea
                    value={currentValue}
                    placeholder={currentQuestion.placeholder}
                    onChange={(e) => updateAnswer(e.target.value)}
                  />
                )}

                {currentQuestion.type === "text" && (
                  <input
                    value={currentValue}
                    placeholder={currentQuestion.placeholder}
                    onChange={(e) => updateAnswer(e.target.value)}
                  />
                )}

                {currentQuestion.type === "select" && (
                  <div className="optionGrid">
                    {currentQuestion.options?.map((option) => (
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
            </div>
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
                onClick={sendToWhatsApp}
                disabled={!String(currentValue).trim()}
              >
                Send to WhatsApp
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}