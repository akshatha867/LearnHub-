import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import userModel from "../../model/userModel.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";

let router = Router();

export default router.get("/", authenticate, async (req, res) => {
  try {
    let details = await userModel
      .findById(req.user.user_id)
      .select("-password");

    if (!details) {
      return send(res, setErrMsg(RESPONSE.NOT_FOUND, "User"));
    }

    return send(res, RESPONSE.SUCCESS, details);
  } catch (error) {
    console.log("Profile error", error);
    return send(res, RESPONSE.ERROR);
  }
});
