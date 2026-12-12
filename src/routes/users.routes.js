import { Router } from "express";
import {login, signup, logout, getUser} from "../controllers/auth.js";
import authenticateUser from "../middleware/userVerification.js";
const router = Router();

router.get("/", authenticateUser);
router.get("/user", getUser);
router.post("/login", login);
router.post("/signup", signup);
router.post("/logout", logout);

export default router;
