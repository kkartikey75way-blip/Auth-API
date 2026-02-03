import { Router } from "express";
import { registerUser, loginUser, googleLogin, getGoogleClientId } from "./auth.controller";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleLogin);

router.get("/google-client-id", getGoogleClientId);
export default router;
