import { Router } from "express";
import createCourse from "./createCourse.js";
import myCourses from "./myCourses.js";
import editCourse from "./editCourse.js";
import submitCourse from "./submitCourse.js";

let router = Router();

router.use("/createCourse", createCourse);
router.use("/myCourses", myCourses);
router.use("/editCourse", editCourse);
router.use("/submitCourse", submitCourse);

export default router;
