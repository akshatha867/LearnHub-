import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { COURSE_STATUS, ROLE } from "../../config/constant.js";
import roleCheck from "../../middleware/roleCheck.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import courseModel from "../../model/courseModel.js";
import sectionModel from "../../model/sectionModel.js";

let router = Router();

export default router.post(
  "/",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let { courseId, title } = req.body || {};
      if (!courseId) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "Course id"));
      }
      if (!title) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "Title"));
      }
      let course = await courseModel.findById(courseId);
      
      if (!course) {
        return send(res, RESPONSE.NOT_FOUND);
      }
      if (course.instructor.toString() !== req.user.user_id) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }

      if (course.status === COURSE_STATUS.PENDING) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }

      let lastSection = await sectionModel
        .findOne({ course: courseId })
        .sort({ order: -1 });

      let order = lastSection ? lastSection.order + 1 : 1;
      let newSection = await sectionModel.create({
        course: courseId,
        title: title,
        order: order,
      });
      if (course.status === COURSE_STATUS.APPROVED) {
        course.status = COURSE_STATUS.PENDING;
        await course.save();
      }

      return send(res, RESPONSE.SUCCESS, newSection);
    } catch (error) {
      console.log("Create section", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
