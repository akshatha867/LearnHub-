import { Router } from "express";
import addInstructor from "./addInstructor.js";

let router = Router();

router.use("/addInstructor", addInstructor);

export default router;
