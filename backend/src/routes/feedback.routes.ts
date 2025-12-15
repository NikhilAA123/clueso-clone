import { Router } from "express";
import { addFeedback, listFeedback } from "../controllers/feedback.controller";

const router = Router();

router.post("/", addFeedback);
router.get("/", listFeedback);

export default router;
