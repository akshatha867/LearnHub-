import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { COURSE_STATUS, ROLE } from "../../config/constant.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import sectionModel from "../../model/sectionModel.js";
import courseModel from "../../model/courseModel.js";

let router = Router();

export default router.put(
  "/:id",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let sectionId = req.params.id;
      let { title } = req.body || {};
      if (!title) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "Title"));
      }
      let section = await sectionModel.findById(sectionId);
      if (!section) {
        return send(res, RESPONSE.NOT_FOUND);
      }
      let course = await courseModel.findById(section.course);
      if (!course) {
        return send(res, RESPONSE.NOT_FOUND);
      }
      if (course.instructor.toString() !== req.user.user_id) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }
      if (course.status === COURSE_STATUS.PENDING) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }

      section.title = title;
      await section.save();

      if (course.status === COURSE_STATUS.APPROVED) {
        course.status = COURSE_STATUS.PENDING;
        await course.save();
      }

      return send(res, RESPONSE.SUCCESS, section);
    } catch (error) {
      console.log("Section edit", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
