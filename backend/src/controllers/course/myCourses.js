import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { ROLE } from "../../config/constant.js";
import courseModel from "../../model/courseModel.js";
import { send } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";

let router = Router();

export default router.get(
  "/",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let details = await courseModel
        .find({ instructor: req.user.user_id })
        .sort({ createdAt: -1 });

      return send(res, RESPONSE.SUCCESS, details);
    } catch (error) {
      console.log("mycourse", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
