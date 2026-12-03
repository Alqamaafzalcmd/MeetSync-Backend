import { Router } from "express";
import {login, signup} from "../controllers/auth.js";
import cookieParser from "cookie-parser"

const router = Router();

router.use(cookieParser());

router.post("/login", login);
router.post("/signup", signup);

export default router;
