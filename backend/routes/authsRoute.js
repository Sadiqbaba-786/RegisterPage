//import express
import express from "express";
import verifyToken from "../middlewares/verifyToken.js";
import { login, register } from "../controllers/usercontrollers.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

export default router;
