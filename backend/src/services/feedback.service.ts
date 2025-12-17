import { Feedback } from "../models/feedback.model";
import { randomUUID } from "crypto";

const feedbacks: Feedback[] = [];

export const createFeedback = (data: any): Feedback => {
  const feedback: Feedback = {
    id: randomUUID(),
    userId: data.userId,
    title: data.title,
    content: data.content,
    createdAt: new Date(),
  };
  feedbacks.push(feedback);
  return feedback;
};

export const getFeedbacks = (): Feedback[] => feedbacks;
