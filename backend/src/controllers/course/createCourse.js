import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { CATEGORY, DIFFICULTY, ROLE } from "../../config/constant.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import courseModel from "../../model/courseModel.js";
import { upload } from "../../middleware/upload.js";

const uploads = upload.single("thumbnail");

let router = Router();

export default router.post(
  "/",
  authenticate,
  roleCheck([ROLE.INSTRUCTOR]),
  async (req, res) => {
    try {
      uploads(req, res, async (err) => {
        try {
          if (err) {
            return send(res, RESPONSE.MULTER_ERROR);
          }
          if (!req.file) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Thumbnail"));
          }
          let thumbnail = req.file.filename;
          let { title, description, overview, category, difficulty } =
            req.body || {};

          if (!title) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Title"));
          }
          if (!description) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Description"));
          }
          if (!overview) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Overview"));
          }
          if (!category) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Category"));
          }
          if (!difficulty) {
            return send(res, setErrMsg(RESPONSE.REQUIRED, "Difficulty"));
          }
          if (!CATEGORY.includes(category)) {
            return send(res, setErrMsg(RESPONSE.INVALID, "Category"));
          }
          if (!DIFFICULTY.includes(difficulty)) {
            return send(res, setErrMsg(RESPONSE.INVALID, "Difficulty"));
          }

          let courseTitle = await courseModel.findOne({
            title: title,
            instructor: req.user.user_id,
          });
          if (courseTitle) {
            return send(
              res,
              setErrMsg(RESPONSE.ALREADY_EXISTS, "Course title"),
            );
          }

          let course = await courseModel.create({
            title: title,
            description: description,
            overview: overview,
            category: category,
            difficulty: difficulty,
            instructor: req.user.user_id,
            thumbnail: thumbnail,
          });

          return send(res, RESPONSE.SUCCESS, course);
        } catch (error) {
          console.log("Create course error", error);
          return send(res, RESPONSE.ERROR);
        }
      });
    } catch (error) {
      console.log("Create course error", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
