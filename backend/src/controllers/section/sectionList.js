import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { ROLE } from "../../config/constant.js";
import courseModel from "../../model/courseModel.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import sectionModel from "../../model/sectionModel.js";

let router = Router();

export default router.get(
  "/:courseId",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let courseId = req.params.courseId;
      let course = await courseModel.findById(courseId);
      if (!course) {
        return send(res, setErrMsg(RESPONSE.NOT_FOUND, "Course"));
      }

      if (course.instructor.toString() !== req.user.user_id) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }

      let list = await sectionModel
        .find({ course: courseId })
        .sort({ order: 1 });
      return send(res, RESPONSE.SUCCESS, list);
    } catch (error) {
      return send(res, RESPONSE.ERROR);
    }
  },
);
