"use client";

import React, { useState } from "react";

const GOOGLE_REVIEW_URL = "PASTE_GOOGLE_REVIEW_LINK_HERE";

export default function Feedback() {
  const [experience, setExperience] = useState("");
  const [quality, setQuality] = useState("");
  const [service, setService] = useState("");
  const [store, setStore] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleStore = (value: string) => {
    setStore((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const feedback = {
      experience,
      quality,
      service,
      store,
      suggestions,
      submittedAt: new Date().toISOString(),
    };

    // Demo only: replace with backend API integration.
    console.log("Customer Feedback:", feedback);

    setSubmitted(true);
  };

  const openGoogleReview = () => {
    if (
      GOOGLE_REVIEW_URL === "PASTE_GOOGLE_REVIEW_LINK_HERE"
    ) {
      alert("Please configure the Google Review URL.");
      return;
    }

    window.location.href = GOOGLE_REVIEW_URL;
  };

  const radioOptions = (
    name: string,
    options: string[],
    selected: string,
    setter: (value: string) => void
  ) => (
    <div className="options">
      {options.map((option) => (
        <label className="option" key={option}>
          <input
            type="radio"
            name={name}
            value={option}
            checked={selected === option}
            onChange={() => setter(option)}
            required
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );

  const checkboxOptions = [
    "Clean and well maintained",
    "Comfortable ambience",
    "Quick service",
    "Good value for money",
    "Needs improvement",
  ];

  return (
    <main className="page">
      <section className="feedback-card">
        <header className="header">
          <div className="logo">DataGenius</div>
          <h1>We value your feedback!</h1>
          <p>Your opinion helps us serve you better.</p>
        </header>

        {!submitted ? (
          <form onSubmit={handleSubmit}>

            <div className="question">
              <h3>1. How was your overall experience?</h3>
              {radioOptions(
                "experience",
                ["Poor", "Fair", "Average", "Good", "Excellent"],
                experience,
                setExperience
              )}
            </div>

            <div className="question">
              <h3>2. How was our product quality?</h3>
              {radioOptions(
                "quality",
                [
                  "Excellent quality",
                  "Fresh and delicious",
                  "Good quality",
                  "Needs improvement",
                ],
                quality,
                setQuality
              )}
            </div>

            <div className="question">
              <h3>3. How was our customer service?</h3>
              {radioOptions(
                "service",
                [
                  "Very friendly and helpful",
                  "Good service",
                  "Average service",
                  "Needs improvement",
                ],
                service,
                setService
              )}
            </div>

            <div className="question">
              <h3>4. How was your store experience?</h3>
              <div className="options">
                {checkboxOptions.map((option) => (
                  <label className="option" key={option}>
                    <input
                      type="checkbox"
                      checked={store.includes(option)}
                      onChange={() => toggleStore(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="question">
              <h3>5. Any suggestions for us?</h3>
              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                placeholder="Share your suggestions (optional)..."
              />
            </div>

            <button className="submit-button" type="submit">
              Submit Feedback
            </button>
          </form>
        ) : (
          <div className="success">
            <div className="success-icon">✓</div>
            <h2>Thank You!</h2>
            <p>Your feedback has been received in this demo.</p>
            <p className="review-text">
              Would you also like to share your honest
              experience on Google?
            </p>

            <button
              className="google-button"
              onClick={openGoogleReview}
            >
              Continue to Google Reviews
            </button>
          </div>
        )}

        <footer>
          Powered by <strong>DataGenius</strong>
          <br />
          Customer Experience Platform
        </footer>
      </section>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          background: #f3f6fb;
          padding: 24px 16px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          font-family: Arial, sans-serif;
          color: #243447;
        }

        .feedback-card {
          width: 100%;
          max-width: 520px;
          background: white;
          padding: 30px;
          border-radius: 18px;
          box-shadow: 0 5px 25px rgba(0, 0, 0, 0.07);
        }

        .header {
          text-align: center;
          margin-bottom: 30px;
        }

        .logo {
          color: #1266a5;
          font-size: 27px;
          font-weight: 800;
          margin-bottom: 18px;
        }

        h1 {
          font-size: 23px;
          margin-bottom: 10px;
        }

        .header p {
          color: #687789;
          font-size: 14px;
        }

        .question {
          margin-bottom: 26px;
        }

        .question h3 {
          font-size: 16px;
          margin-bottom: 13px;
        }

        .option {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px;
          border: 1px solid #dce3ec;
          border-radius: 9px;
          margin-bottom: 9px;
          cursor: pointer;
          font-size: 14px;
          transition: 0.2s;
        }

        .option:has(input:checked) {
          background: #eaf4fc;
          border-color: #1675b9;
        }

        input {
          accent-color: #1266a5;
        }

        textarea {
          width: 100%;
          min-height: 100px;
          padding: 13px;
          border: 1px solid #dce3ec;
          border-radius: 9px;
          font-family: inherit;
          resize: vertical;
          font-size: 14px;
        }

        button {
          width: 100%;
          border: none;
          border-radius: 9px;
          padding: 15px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
        }

        .submit-button {
          background: #1266a5;
          color: white;
        }

        .google-button {
          background: #188038;
          color: white;
          margin-top: 20px;
        }

        .success {
          text-align: center;
          padding: 25px 0;
        }

        .success-icon {
          background: #e5f4e9;
          color: #188038;
          border-radius: 50%;
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          margin: 0 auto 20px;
          font-size: 32px;
        }

        .success h2 {
          color: #188038;
          margin-bottom: 12px;
        }

        .success p {
          color: #687789;
          line-height: 1.6;
        }

        .review-text {
          margin-top: 20px;
        }

        footer {
          text-align: center;
          margin-top: 28px;
          font-size: 12px;
          color: #8995a3;
          line-height: 1.8;
        }

        @media (max-width: 480px) {
          .feedback-card {
            padding: 22px 18px;
          }

          h1 {
            font-size: 21px;
          }
        }
      `}</style>
    </main>
  );
}
