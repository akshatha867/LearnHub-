import { Router } from "express";
import createCourse from "./createCourse.js";

let router = Router();

router.use("/createCourse", createCourse);

export default router;
