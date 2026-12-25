import { Router } from "express";
import createCourse from "./createCourse.js";
import myCourses from "./myCourses.js";
import editCourse from "./editCourse.js";

let router = Router();

router.use("/createCourse", createCourse);
router.use("/myCourses", myCourses);
router.use("/editCourse", editCourse);

export default router;
