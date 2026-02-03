import { Router } from "express";
import { getUserProfile } from "./user.controller";
import { protect } from "../../middleware/auth.middleware";

const router = Router();

router.get("/me", protect, getUserProfile);

export default router;
