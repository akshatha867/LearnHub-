import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import {
  CATEGORY,
  COURSE_STATUS,
  DIFFICULTY,
  ROLE,
} from "../../config/constant.js";
import courseModel from "../../model/courseModel.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { upload } from "../../middleware/upload.js";

const uploads = upload.single("thumbnail");

let router = Router();

export default router.put(
  "/:id",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      uploads(req, res, async (err) => {
        try {
          if (err) {
            return send(res, RESPONSE.MULTER_ERROR);
          }
          let details = await courseModel.findOne({
            _id: req.params.id,
            instructor: req.user.user_id,
          });
          if (!details) {
            return send(res, RESPONSE.NOT_FOUND);
          }

          if (details.status === COURSE_STATUS.PENDING) {
            return send(res, RESPONSE.ACCESS_DENIED);
          }

          let { title, description, overview, category, difficulty } =
            req.body || {};

          if (title) {
            details.title = title;
          }
          if (description) {
            details.description = description;
          }
          if (overview) {
            details.overview = overview;
          }
          if (category) {
            if (!CATEGORY.includes(category)) {
              return send(res, setErrMsg(RESPONSE.INVALID, "Category"));
            }
            details.category = category;
          }
          if (difficulty) {
            if (!DIFFICULTY.includes(difficulty)) {
              return send(res, setErrMsg(RESPONSE.INVALID, "Difficulty"));
            }
            details.difficulty = difficulty;
          }
          if (req.file) {
            details.thumbnail = req.file.filename;
          }

          if (details.status === COURSE_STATUS.APPROVED) {
            details.status = COURSE_STATUS.PENDING;
          }

          await details.save();

          return send(res, RESPONSE.SUCCESS, details);
        } catch (error) {
          console.log("Edit course", error);
          return send(res, RESPONSE.ERROR);
        }
      });
    } catch (error) {
      console.log("Edit course", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
