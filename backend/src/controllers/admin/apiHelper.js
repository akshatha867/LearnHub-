import { Router } from "express";
import addInstructor from "./addInstructor.js";
import userList from "./userList.js";
import userStatus from "./userStatus.js";

let router = Router();

router.use("/addInstructor", addInstructor);
router.use("/usersList", userList);
router.use("/userStatus", userStatus);

export default router;
