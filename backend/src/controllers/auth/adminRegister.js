import { Router } from "express";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import {
  EMAIL_REGEX,
  PASSWORDREGEX,
  ROLE,
  STATUS,
} from "../../config/constant.js";
import userModel from "../../model/userModel.js";
import bcrypt from "bcrypt";

let router = Router();

export default router.post("/", async (req, res) => {
  try {
    let { name, email, password, key } = req.body;
    if (!key) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Secret key"));
    }
    if (key !== process.env.ADMIN_SECRET_KEY) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    if (!name) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Name"));
    }
    if (!email) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Email"));
    }
    if (!password) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Password"));
    }

    let isEmail = email.match(EMAIL_REGEX);
    let isPassword = password.match(PASSWORDREGEX);
    if (!isEmail) {
      return send(res, setErrMsg(RESPONSE.INVALID, "Email"));
    }
    if (!isPassword) {
      return send(res, setErrMsg(RESPONSE.INVALID, "Password"));
    }

    let isEmailExists = await userModel.findOne({ email: email });
    if (isEmailExists) {
      return send(res, setErrMsg(RESPONSE.ALREADY_EXISTS, "Email"));
    }

    let hashedPassword = await bcrypt.hash(password, 14);

    let adminDetails = await userModel.create({
      name: name,
      email: email,
      password: hashedPassword,
      role: ROLE.ADMIN,
      status: STATUS.ACTIVE,
    });

    let adminData = {
      id: adminDetails._id,
      name: adminDetails.name,
      email: adminDetails.email,
      role: adminDetails.role,
    };

    return send(res, RESPONSE.SUCCESS, adminData);
  } catch (error) {
    console.log("Admin register error", error);
    return send(res, RESPONSE.ERROR);
  }
});
