import { Router } from "express";
import studentRegister from "./studentRegister.js";
import login from "./Login.js";
import adminRegister from "./adminRegister.js";

let router = Router();
router.use("/studentRegister", studentRegister);
router.use("/login", login);
router.use("/adminRegister", adminRegister);

export default router;
