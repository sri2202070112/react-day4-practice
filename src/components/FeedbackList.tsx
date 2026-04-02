import React from "react";
import { type Feedback } from "../actions/feedback";

interface FeedbackListProps {
  feedbacks: Feedback[];
}

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="star-rating">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
};

export const FeedbackList: React.FC<FeedbackListProps> = ({ feedbacks }) => {
  return (
    <div className="feedback-list">
      <h2 className="list-title">What Our Customers Say</h2>
      <div className="feedback-grid">
        {feedbacks.length === 0 ? (
          <p className="empty-message">No feedback yet. Be the first to share our journey!</p>
        ) : (
          feedbacks.map((item, index) => (
            <div 
              key={item.id} 
              className="feedback-card"
              style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
            >
              <div className="card-header">
                <span className="user-name">{item.name}</span>
                <span className="feedback-date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
              <StarRating rating={item.rating} />
              <p className="feedback-message">{item.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
