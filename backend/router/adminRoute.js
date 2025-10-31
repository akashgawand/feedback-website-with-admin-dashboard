import { Router } from "express";

import { verifyToken } from "../middleware/auth.js";
import { checkAdmin } from "../middleware/adminMiddleware.js";
import { getUserFeedback,deleteUserFeedback,updateUserFeedback, promoteUserToAdmin } from "../controller/adminController.js";
const router = Router();

router.use(verifyToken);
router.use(checkAdmin);


router.get("/feedback", getUserFeedback);
// allow updating a specific feedback by id
router.put("/feedback/:id", updateUserFeedback);
router.delete("/feedback/:id", deleteUserFeedback);

// Promote an existing user to admin
router.put('/users/:id/promote', promoteUserToAdmin);

export default router