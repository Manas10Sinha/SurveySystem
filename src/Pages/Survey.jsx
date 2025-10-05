import React, { useState } from "react";
import { questions } from "../Questions";
import { createSession, getSessionId } from "../utils/session";
import styles from "./Survey.module.css";

export default function SurveyApp() {
  const [step, setStep] = useState(0); // 0 = welcome screen
  const [answers, setAnswers] = useState({});
  const [sessionId, setSessionId] = useState(getSessionId());

  const startSurvey = () => {
    const newSession = createSession();
    setSessionId(newSession);
    setStep(1);
  };

  const handleAnswer = (qid, value) => {
    const updated = { ...answers, [qid]: value };
    setAnswers(updated);

    // save JSON to localStorage
    localStorage.setItem(sessionId, JSON.stringify(updated));
  };

  const handleSubmit = () => {
    const data = JSON.stringify(answers, null, 2); // pretty JSON
    const wantDownload = window.confirm(
      "Do you want to download your answers as a JSON file?"
    );

    localStorage.removeItem(sessionId); // clear answers from localStorage
    // Always refresh session ID after submission
    const newSessionId =
      Date.now() + "-" + Math.random().toString(36).substring(2);
    localStorage.setItem("sessionId", newSessionId);
    setStep(0); // Go back to welcome screen
    setAnswers({});

    if (wantDownload) {
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `survey-${sessionId}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const currentQuestion = questions[step - 1];

  return (
    <div className={styles.survey}>
      {step === 0 ? (
        <div className={styles.welcomeCard}>
          <h1>Welcome to Our Shop Survey</h1>
          <p>Share your feedback to help us improve</p>
          <button
            className={`${styles.btn} ${styles.primary}`}
            onClick={startSurvey}
          >
            Start Survey
          </button>
        </div>
      ) : (
        <div className={styles.surveyContent}>
          {/* Progress */}
          <div className={styles.progress}>
            <span>
              Question {step}/{questions.length}
            </span>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${(step / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className={styles.question}>{currentQuestion.text}</h2>

          {/* Rating */}
          {currentQuestion.type === "rating" && (
            <div className={styles.ratingButtons}>
              {Array.from({ length: currentQuestion.scale }, (_, i) => (
                <button
                  key={i + 1}
                  className={`${styles.ratingBtn} ${
                    answers[currentQuestion.id] === i + 1 ? styles.active : ""
                  }`}
                  onClick={() => handleAnswer(currentQuestion.id, i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}

          {/* Text Input */}
          {currentQuestion.type === "text" && (
            <textarea
              className={styles.textInput}
              value={answers[currentQuestion.id] || ""}
              onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
              placeholder="Type your answer..."
              rows={4}
            />
          )}

          {/* Navigation */}
          <div className={styles.navButtons}>
            {step > 1 && (
              <button
                className={`${styles.btn} ${styles.secondary}`}
                onClick={() => setStep(step - 1)}
              >
                Back
              </button>
            )}
            <div>
              {step < questions.length && (
                <>
                  <button
                    className={`${styles.btn} ${styles.outline}`}
                    onClick={() => setStep(step + 1)}
                  >
                    Skip
                  </button>
                  <button
                    className={`${styles.btn} ${styles.primary}`}
                    onClick={() => setStep(step + 1)}
                  >
                    Next
                  </button>
                </>
              )}
              {step === questions.length && (
                <button
                  className={`${styles.btn} ${styles.submit}`}
                  onClick={handleSubmit}
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
