import { Router } from "express";
import createSection from "./createSection.js";
import sectionList from "./sectionList.js";

let router = Router();

router.use("/createSection", createSection);
router.use("/sectionList", sectionList);

export default router;
