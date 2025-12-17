import { Request, Response } from "express";
import { createFeedback, getFeedbacks } from "../services/feedback.service";

export const addFeedback = (req: Request, res: Response) => {
  res.status(201).json(createFeedback(req.body));
};

export const listFeedback = (_req: Request, res: Response) => {
  res.json(getFeedbacks());
};
