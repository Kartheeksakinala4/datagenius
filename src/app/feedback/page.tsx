
"use client";

import React, { useState } from "react";

const GOOGLE_REVIEW_URL = "PASTE_BUSINESS_GOOGLE_REVIEW_LINK_HERE";

export default function FeedbackPage() {
  const [experience, setExperience] = useState("");
  const [quality, setQuality] = useState("");
  const [service, setService] = useState("");
  const [store, setStore] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState("");

  const [step, setStep] = useState(1);
  const [reviews, setReviews] = useState<string[]>([]);
  const [selectedReview, setSelectedReview] = useState("");
  const [customReview, setCustomReview] = useState("");
  const [copied, setCopied] = useState(false);

  const storeOptions = [
    "Clean and well maintained",
    "Comfortable ambience",
    "Quick service",
    "Good value for money",
    "Needs improvement",
  ];

  const toggleStore = (item: string) => {
    setStore(prev =>
      prev.includes(item)
        ? prev.filter(x => x !== item)
        : [...prev, item]
    );
  };

  // Generate five different review suggestions
  const generateReviews = () => {
    const details = [
      experience && `My overall experience was ${experience.toLowerCase()}.`,
      quality && `The product quality was ${quality.toLowerCase()}.`,
      service && `The customer service was ${service.toLowerCase()}.`,
      store.length > 0 &&
        `Regarding the store, ${store.join(", ").toLowerCase()}.`,
      suggestions.trim()
    ].filter(Boolean);

    const content = details.join(" ");

    const generated = [
      `My experience at this bakery: ${content}`,

      `I visited this bakery recently. ${content}`,

      `Sharing my feedback about this bakery. ${content}`,

      `Here's my experience as a customer. ${content}`,

      `My honest review of this visit: ${content}`
    ];

    setReviews(generated);
    setSelectedReview("");
    setCustomReview("");
    setCopied(false);
    setStep(2);
  };

  // Customer chooses one of the five suggestions
  const chooseReview = (review: string) => {
    setSelectedReview(review);
    setCustomReview(review);
    setCopied(false);
    setStep(3);
  };

  // Copy the selected review
  const copyReview = async () => {
    try {
      await navigator.clipboard.writeText(customReview);
      setCopied(true);
    } catch {
      alert("Please select and copy the review manually.");
    }
  };

  // Open the actual business Google review page
  const openGoogleReview = () => {
    if (
      !GOOGLE_REVIEW_URL.startsWith("https://")
    ) {
      alert("Please configure the business Google Review URL.");
      return;
    }

    window.open(
      GOOGLE_REVIEW_URL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const resetFeedback = () => {
    setStep(1);
    setExperience("");
    setQuality("");
    setService("");
    setStore([]);
    setSuggestions("");
    setReviews([]);
    setSelectedReview("");
    setCustomReview("");
  };

  return (
    <main className="page">
      <div className="card">

        <header>
          <div className="logo">DataGenius</div>
          <h1>We Value Your Feedback!</h1>
          <p>Your experience matters to us.</p>
        </header>

        {/* STEP 1: QUESTIONS */}

        {step === 1 && (
          <form
            onSubmit={e => {
              e.preventDefault();
              generateReviews();
            }}
          >

            <section>
              <h3>1. How was your overall experience?</h3>

              {[
                "Poor",
                "Fair",
                "Average",
                "Good",
                "Excellent"
              ].map(x => (
                <label className="option" key={x}>
                  <input
                    type="radio"
                    name="experience"
                    required
                    checked={experience === x}
                    onChange={() => setExperience(x)}
                  />
                  {x}
                </label>
              ))}
            </section>

            <section>
              <h3>2. How was our product quality?</h3>

              {[
                "Excellent quality",
                "Fresh and delicious",
                "Good quality",
                "Needs improvement"
              ].map(x => (
                <label className="option" key={x}>
                  <input
                    type="radio"
                    name="quality"
                    required
                    checked={quality === x}
                    onChange={() => setQuality(x)}
                  />
                  {x}
                </label>
              ))}
            </section>

            <section>
              <h3>3. How was our customer service?</h3>

              {[
                "Very friendly and helpful",
                "Good service",
                "Average service",
                "Needs improvement"
              ].map(x => (
                <label className="option" key={x}>
                  <input
                    type="radio"
                    name="service"
                    required
                    checked={service === x}
                    onChange={() => setService(x)}
                  />
                  {x}
                </label>
              ))}
            </section>

            <section>
              <h3>4. How was your store experience?</h3>

              {storeOptions.map(x => (
                <label className="option" key={x}>
                  <input
                    type="checkbox"
                    checked={store.includes(x)}
                    onChange={() => toggleStore(x)}
                  />
                  {x}
                </label>
              ))}
            </section>

            <section>
              <h3>5. Any additional comments?</h3>

              <textarea
                value={suggestions}
                onChange={e =>
                  setSuggestions(e.target.value)
                }
                placeholder="Share your experience..."
              />
            </section>

            <button className="primary" type="submit">
              Generate 5 Review Suggestions
            </button>

          </form>
        )}

        {/* STEP 2: FIVE GENERATED REVIEW OPTIONS */}

        {step === 2 && (
          <div className="generated">

            <h2>Choose Your Review</h2>

            <p>
              We have generated five versions based on
              your answers. Select the one that best
              reflects your actual experience.
            </p>

            <div className="review-list">

              {reviews.map((review, index) => (
                <button
                  key={index}
                  className="review-option"
                  onClick={() => chooseReview(review)}
                >
                  <span className="review-number">
                    Review {index + 1}
                  </span>

                  <span className="review-content">
                    {review}
                  </span>

                  <span className="select-label">
                    Select this review →
                  </span>
                </button>
              ))}

            </div>

            <button
              className="back"
              onClick={() => setStep(1)}
            >
              Edit Answers
            </button>

          </div>
        )}

        {/* STEP 3: SELECTED REVIEW */}

        {step === 3 && (
          <div className="final-review">

            <div className="success-icon">✓</div>

            <h2>Your Review Is Ready!</h2>

            <p>
              You selected Review {
                reviews.indexOf(selectedReview) + 1
              }. You can edit it before publishing.
            </p>

            <textarea
              className="review-box"
              value={customReview}
              onChange={e => {
                setCustomReview(e.target.value);
                setCopied(false);
              }}
            />

            <button
              className="copy-button"
              onClick={copyReview}
            >
              {copied ? "✓ Review Copied" : "Copy Review"}
            </button>

            <button
              className="google-button"
              onClick={openGoogleReview}
            >
              Continue to Google Reviews
            </button>

            <button
              className="back"
              onClick={() => setStep(2)}
            >
              Choose Another Review
            </button>

            <p className="note">
              Google will open the business review page.
              Paste your review, make any changes you want,
              and personally publish it.
            </p>

          </div>
        )}

        <footer>
          Powered by <strong>DataGenius</strong>
          <br />
          Customer Experience Platform
        </footer>

      </div>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          background: #f3f6fb;
          padding: 25px 14px;
          font-family: Arial, sans-serif;
          color: #243447;
        }

        .card {
          max-width: 540px;
          margin: auto;
          background: white;
          border-radius: 18px;
          padding: 28px;
          box-shadow: 0 5px 25px #00000010;
        }

        header {
          text-align: center;
          margin-bottom: 30px;
        }

        .logo {
          color: #1266a5;
          font-size: 28px;
          font-weight: 800;
          margin-bottom: 16px;
        }

        h1 {
          font-size: 23px;
        }

        header p, .generated p, .final-review p {
          color: #718096;
          line-height: 1.6;
          margin-top: 10px;
        }

        section {
          margin-bottom: 27px;
        }

        h3 {
          font-size: 16px;
          margin-bottom: 13px;
        }

        .option {
          display: flex;
          gap: 10px;
          align-items: center;
          padding: 13px;
          border: 1px solid #dce3ec;
          border-radius: 9px;
          margin-bottom: 8px;
          cursor: pointer;
          font-size: 14px;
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
          font: inherit;
          resize: vertical;
        }

        button {
          width: 100%;
          padding: 15px;
          border: none;
          border-radius: 9px;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 12px;
        }

        .primary {
          background: #1266a5;
          color: white;
        }

        .review-list {
          margin-top: 22px;
        }

        .review-option {
          display: block;
          text-align: left;
          background: #f8fafc;
          border: 1px solid #dce3ec;
          padding: 17px;
          margin-bottom: 13px;
          color: #243447;
          transition: .2s;
        }

        .review-option:hover {
          border-color: #1266a5;
          background: #eaf4fc;
        }

        .review-number {
          display: block;
          color: #1266a5;
          font-size: 12px;
          margin-bottom: 10px;
        }

        .review-content {
          display: block;
          font-weight: normal;
          line-height: 1.6;
        }

        .select-label {
          display: block;
          text-align: right;
          color: #1266a5;
          font-size: 12px;
          margin-top: 12px;
        }

        .final-review {
          text-align: center;
          padding: 15px 0;
        }

        .success-icon {
          background: #e5f4e9;
          color: #188038;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          margin: auto auto 18px;
          font-size: 30px;
        }

        .review-box {
          min-height: 155px;
          margin-top: 20px;
          text-align: left;
        }

        .copy-button {
          background: #1266a5;
          color: white;
        }

        .google-button {
          background: #188038;
          color: white;
        }

        .back {
          background: #edf1f5;
          color: #243447;
        }

        .note {
          font-size: 12px;
          margin-top: 18px;
        }

        footer {
          text-align: center;
          margin-top: 28px;
          color: #8995a3;
          font-size: 12px;
          line-height: 1.8;
        }

        @media(max-width:480px) {
          .card {
            padding: 21px 17px;
          }
        }
      `}</style>
    </main>
  );
}
