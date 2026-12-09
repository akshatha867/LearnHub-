import { Router } from "express";
import studentRegister from "./studentRegister.js";
import login from "./Login.js";

let router = Router();
router.use("/studentRegister", studentRegister);
router.use("/login", login);

export default router;
