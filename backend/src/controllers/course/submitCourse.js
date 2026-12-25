import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { COURSE_STATUS, ROLE } from "../../config/constant.js";
import { send } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import courseModel from "../../model/courseModel.js";

let router = Router();

export default router.put(
  "/:id",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let details = await courseModel.findOne({
        _id: req.params.id,
        instructor: req.user.user_id,
      });
      if (!details) {
        return send(res, RESPONSE.NOT_FOUND);
      }
      if (
        details.status === COURSE_STATUS.PENDING ||
        details.status === COURSE_STATUS.APPROVED
      ) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }
      details.status = COURSE_STATUS.PENDING;
      await details.save();
      return send(res, RESPONSE.SUCCESS, details);
    } catch (error) {
      console.log(error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
