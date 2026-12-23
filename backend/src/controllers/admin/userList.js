import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import userModel from "../../model/userModel.js";
import { ROLE } from "../../config/constant.js";
import { RESPONSE } from "../../config/global.js";
import { send } from "../../helper/responseHelper.js";

let router = Router();
export default router.get(
  "/",
  authenticate,
  roleCheck([ROLE.ADMIN]),
  async (req, res) => {
    try {
      let details = await userModel
        .find({
          role: { $in: [ROLE.INSTRUCTOR, ROLE.STUDENT] },
        })
        .select("-password");

      if (details.length === 0) {
        return send(res, RESPONSE.NOT_FOUND);
      }

      return send(res, RESPONSE.SUCCESS, details);
    } catch (error) {
      console.log("user list", error);

      return send(res, RESPONSE.ERROR);
    }
  },
);
