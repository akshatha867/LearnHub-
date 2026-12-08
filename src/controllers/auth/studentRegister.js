import { Router } from "express";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import {
  EMAIL_REGEX,
  PASSWORDREGEX,
  PHONEREGEX,
  ROLE,
  STATUS,
} from "../../config/constant.js";
import userModel from "../../model/userModel.js";
import bcrypt from "bcrypt";

let router = Router();

router.post("/", async (req, res) => {
  try {
    let { name, email, phoneNo, password } = req.body || {};

    if (!name) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Name"));
    }
    if (!email) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Email"));
    }
    if (!phoneNo) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Phone Number"));
    }
    if (!password) {
      return send(res, setErrMsg(RESPONSE.REQUIRED, "Password"));
    }

    let isEmail = email.match(EMAIL_REGEX);
    let isPassword = password.match(PASSWORDREGEX);
    let isPhone = phoneNo.match(PHONEREGEX);

    if (!isEmail) {
      return send(res, setErrMsg(RESPONSE.INVALID, "Email"));
    }
    if (!isPhone) {
      return send(res, setErrMsg(RESPONSE.INVALID, "Phone Number"));
    }
    if (!isPassword) {
      return send(res, setErrMsg(RESPONSE.INVALID, "Password"));
    }

    let isEmailExists = await userModel.findOne({ email: email });
    let isPhoneExists = await userModel.findOne({ phone: phoneNo });

    if (isEmailExists) {
      return send(res, setErrMsg(RESPONSE.ALREADY_EXISTS, "Email"));
    }

    if (isPhoneExists) {
      return send(res, setErrMsg(RESPONSE.ALREADY_EXISTS, "Phone Number"));
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
      name: name,
      email: email,
      phone: phoneNo,
      password: hashedPassword,
      role: ROLE.STUDENT,
      status: STATUS.ACTIVE,
    });

    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Error", error);
    return send(res, RESPONSE.ERROR);
  }
});

export default router;
