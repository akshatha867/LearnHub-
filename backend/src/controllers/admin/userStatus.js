import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import { ROLE, STATUS } from "../../config/constant.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import userModel from "../../model/userModel.js";

let router = Router();
export default router.put(
  "/:id",
  authenticate,
  roleCheck([ROLE.ADMIN]),
  async (req, res) => {
    try {
      let { status } = req.body || {};

      if (!status) {
        return send(res, setErrMsg(RESPONSE.REQUIRED, "Status"));
      }
      if (status !== STATUS.ACTIVE && status !== STATUS.INACTIVE) {
        return send(res, setErrMsg(RESPONSE.INVALID, "Status"));
      }

      let user = await userModel.findById(req.params.id);
      if (!user) {
        return send(res, setErrMsg(RESPONSE.NOT_FOUND, "User"));
      }

      if (user.role === ROLE.ADMIN) {
        return send(res, RESPONSE.ACCESS_DENIED);
      }

      user.status = status;
      await user.save();
      return send(res, RESPONSE.SUCCESS);
    } catch (error) {
      console.log("userStatus", error);
      return send(res, RESPONSE.ERROR);
    }
  },
);
