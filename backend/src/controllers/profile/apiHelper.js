import { Router } from "express";
import myProfile from "./myProfile.js";

let router = Router();

router.use("/myProfile", myProfile);

export default router;
