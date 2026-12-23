import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import roleCheck from "../../middleware/roleCheck.js";
import {
  EMAIL_REGEX,
  PASSWORDREGEX,
  PHONEREGEX,
  ROLE,
  STATUS,
} from "../../config/constant.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import bcrypt from "bcrypt";
import userModel from "../../model/userModel.js";

let router = Router();

router.post("/", authenticate, roleCheck([ROLE.ADMIN]), async (req, res) => {
  try {
    let { name, email, password, phoneNo } = req.body || {};

    if (!name || !email || !password || !phoneNo) {
      return send(res, RESPONSE.ALL_FIELDS);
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

    let hashedPassword = await bcrypt.hash(password, 14);

    await userModel.create({
      name: name,
      email: email,
      password: hashedPassword,
      phone: phoneNo,
      role: ROLE.INSTRUCTOR,
      status: STATUS.ACTIVE,
    });

    return send(res, RESPONSE.SUCCESS);
  } catch (error) {
    console.log("Error");
    console.log("Add instructor", error);

    return send(res, RESPONSE.ERROR);
  }
});

export default router;
