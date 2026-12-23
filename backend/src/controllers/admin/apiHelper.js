import { Router } from "express";
import addInstructor from "./addInstructor.js";
import userList from "./userList.js";

let router = Router();

router.use("/addInstructor", addInstructor);
router.use("/usersList", userList);

export default router;
