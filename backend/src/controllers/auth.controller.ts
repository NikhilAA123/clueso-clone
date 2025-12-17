import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";

export const register = (req: Request, res: Response) => {
  const user = registerUser(req.body);
  res.status(201).json(user);
};

export const login = (req: Request, res: Response) => {
  const user = loginUser(req.body);
  res.status(200).json(user);
};
