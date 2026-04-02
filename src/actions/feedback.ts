"use server";

export interface Feedback {
  id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
}

// In-memory store for demonstration (in a real app, this would be a database)
let feedbacks: Feedback[] = [
  {
    id: "1",
    name: "Alex Johnson",
    rating: 5,
    message: "Absolutely loved the experience! The interface is so smooth and modern.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Sarah Miller",
    rating: 4,
    message: "Great service, but would love to see more dark mode options.",
    createdAt: new Date().toISOString(),
  }
];

export async function getFeedbacks() {
  return feedbacks;
}

export async function submitFeedbackAction(_prevState: any, formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get("name")?.toString();
  const rating = Number(formData.get("rating"));
  const message = formData.get("message")?.toString();

  if (!name || !rating || !message) {
    return { success: false, message: "Missing required fields" };
  }

  const newFeedback: Feedback = {
    id: Math.random().toString(36).substring(7),
    name,
    rating,
    message,
    createdAt: new Date().toISOString(),
  };

  feedbacks = [newFeedback, ...feedbacks];

  return { success: true, feedback: newFeedback };
}
