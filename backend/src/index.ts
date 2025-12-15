import express, { Request, Response } from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes";
import feedbackRoutes from "./routes/feedback.routes";

const app = express(); // ✅ app must be created FIRST

// Global middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/feedback", feedbackRoutes);

// Health check
app.get("/health", (_req: Request, res: Response) => {
  res.json({
    status: "OK",
    service: "Clueso Clone Backend",
  });
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
