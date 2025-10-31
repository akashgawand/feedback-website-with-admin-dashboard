import { Router } from "express";
import { verifyToken } from "../middleware/auth.js";
import { createFeedback, getFeedback, updateFeedback } from "../controller/feedbackController.js";

const router = Router();

router.use(verifyToken);

router.get("/",getFeedback);
router.post("/",createFeedback);
router.put("/:id",updateFeedback);

export default router;