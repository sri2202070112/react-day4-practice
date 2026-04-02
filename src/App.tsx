import { useState, useEffect } from "react";
import { FeedbackForm } from "./components/FeedbackForm";
import { FeedbackList } from "./components/FeedbackList";
import { getFeedbacks, type Feedback } from "./actions/feedback";
import "./App.css";

function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    getFeedbacks().then(setFeedbacks);
  }, []);

  const handleAddFeedback = (newFeedback: Feedback) => {
    setFeedbacks(prev => {
      const exists = prev.some(f => f.id === newFeedback.id);
      if (exists) return prev; 
      return [newFeedback, ...prev.filter(f => !f.id.startsWith("temp-"))];
    });
  };

  if (!showFeedback) {
    return (
      <div className="hero-page">
        <div className="hero-content">
          <h1 className="hero-title">Day 4 <br/>Assessment</h1>
          <button className="glow-button" onClick={() => setShowFeedback(true)}>
            Give Your Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container fade-in">
      <header className="app-header">
        <h1>Customer Insights</h1>
        <p>Your feedback helps us shape the future of our product.</p>
        <button className="back-button" onClick={() => setShowFeedback(false)}>← Back</button>
      </header>

      <main className="content-layout">
        <section className="form-section">
          <FeedbackForm 
             onSuccess={handleAddFeedback}
          />
        </section>

        <section className="list-section">
          <FeedbackList feedbacks={feedbacks} />
        </section>
      </main>

    </div>
  );
}

export default App;
