import { Router } from "express";
import createSection from "./createSection.js";
import sectionList from "./sectionList.js";
import editSection from "./editSection.js";
import deleteSection from "./deleteSection.js";

let router = Router();

router.use("/createSection", createSection);
router.use("/sectionList", sectionList);
router.use("/editSection", editSection);
router.use("/deleteSection",deleteSection)

export default router;
