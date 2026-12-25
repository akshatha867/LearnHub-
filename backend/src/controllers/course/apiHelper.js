import { Router } from "express";
import createCourse from "./createCourse.js";
import myCourses from "./myCourses.js";

let router = Router();

router.use("/createCourse", createCourse);
router.use("/myCourses",myCourses)

export default router;
