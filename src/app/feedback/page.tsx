
"use client";

import React, { useState } from "react";

const GOOGLE_REVIEW_URL = "PASTE_BAKERY_GOOGLE_REVIEW_LINK";

export default function FeedbackPage() {
  const [experience, setExperience] = useState("");
  const [quality, setQuality] = useState("");
  const [service, setService] = useState("");
  const [store, setStore] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState("");
  const [review, setReview] = useState("");
  const [step, setStep] = useState(1);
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

  const generateReview = () => {
    const parts = [
      experience && `My overall experience was ${experience.toLowerCase()}.`,
      quality && `The product quality was ${quality.toLowerCase()}.`,
      service && `The customer service was ${service.toLowerCase()}.`,
      store.length > 0 && `I particularly noticed ${store.join(", ").toLowerCase()}.`,
      suggestions.trim()
    ].filter(Boolean);

    setReview(parts.join(" "));
    setStep(2);
  };

  const copyReview = async () => {
    await navigator.clipboard.writeText(review);
    setCopied(true);
  };

  const openGoogle = () => {
    if (
      !GOOGLE_REVIEW_URL.startsWith("https://")
    ) {
      alert("https://www.google.com/search?q=srinikamarketingagency&oq=srinikamarketingagency&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQABjvBTIHCAIQABjvBTIKCAMQABiABBiiBDIKCAQQABiABBiiBDIHCAUQABjvBTIGCAYQRRg8MgYIBxBFGDzSAQg2MDgxajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bcb9972202cd375:0x4c2aba44cb8de640,3,,,,");
      return;
    }

    window.open(GOOGLE_REVIEW_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="page">
      <div className="card">

        <header>
          <div className="logo">DataGenius</div>
          <h1>We Value Your Feedback!</h1>
          <p>Help us improve your experience.</p>
        </header>

        {step === 1 && (
          <form onSubmit={e => {
            e.preventDefault();
            generateReview();
          }}>

            <section>
              <h3>1. How was your overall experience?</h3>
              {["Poor", "Fair", "Average", "Good", "Excellent"].map(x => (
                <label className="option" key={x}>
                  <input
                    type="radio"
                    name="experience"
                    value={x}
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
              <h3>5. Any suggestions?</h3>
              <textarea
                value={suggestions}
                onChange={e => setSuggestions(e.target.value)}
                placeholder="Share your thoughts (optional)"
              />
            </section>

            <button className="primary" type="submit">
              Generate My Review
            </button>

          </form>
        )}

        {step === 2 && (
          <div className="review-screen">
            <h2>Your Review</h2>
            <p>
              Here is a suggested message based on your
              answers. Please edit it to reflect your
              actual experience.
            </p>

            <textarea
              className="review-box"
              value={review}
              onChange={e => setReview(e.target.value)}
            />

            <button className="primary" onClick={copyReview}>
              {copied ? "Review Copied ✓" : "Copy Review"}
            </button>

            <button className="google" onClick={openGoogle}>
              Continue to Google Reviews
            </button>

            <button
              className="back"
              onClick={() => {
                setStep(1);
                setCopied(false);
              }}
            >
              Edit Feedback
            </button>
          </div>
        )}

        <footer>
          Powered by <strong>DataGenius</strong>
          <br />
          Customer Experience Platform
        </footer>

      </div>

      <style jsx>{`
        * { box-sizing: border-box; }

        .page {
          min-height: 100vh;
          background: #f3f6fb;
          padding: 25px 14px;
          font-family: Arial, sans-serif;
          color: #243447;
        }

        .card {
          max-width: 520px;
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

        h1 { font-size: 23px; }

        header p {
          color: #718096;
          margin-top: 10px;
        }

        section { margin-bottom: 27px; }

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

        input { accent-color: #1266a5; }

        textarea {
          width: 100%;
          min-height: 95px;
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

        .google {
          background: #188038;
          color: white;
        }

        .back {
          background: #edf1f5;
          color: #243447;
        }

        .review-screen h2 {
          margin-bottom: 12px;
        }

        .review-screen p {
          color: #687789;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .review-box { min-height: 160px; }

        footer {
          margin-top: 28px;
          text-align: center;
          color: #8995a3;
          font-size: 12px;
          line-height: 1.8;
        }

        @media(max-width:480px) {
          .card { padding: 21px 17px; }
        }
      `}</style>
    </main>
  );
}
