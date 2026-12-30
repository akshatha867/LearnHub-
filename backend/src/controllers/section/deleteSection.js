import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { COURSE_STATUS, ROLE } from "../../config/constant.js";
import sectionModel from "../../model/sectionModel.js";
import { send } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import courseModel from "../../model/courseModel.js";

let router = Router();

export default router.delete(
  "/:id",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      let sectionId = req.params.id;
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
      await section.deleteOne();
      if (course.status === COURSE_STATUS.APPROVED) {
        course.status = COURSE_STATUS.PENDING;
        await course.save();
      }

      return send(res, RESPONSE.SUCCESS);
    } catch (error) {
      return send(res, RESPONSE.ERROR);
    }
  },
);
