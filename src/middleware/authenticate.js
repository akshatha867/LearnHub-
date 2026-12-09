import { RESPONSE } from "../config/global.js";
import jwt from "jsonwebtoken";
import { send } from "../helper/responseHelper.js";

export let authenticate = (req, res, next) => {
  try {
    let header = req.headers["authorization"];
    if (!header) {
      return send(res, RESPONSE.ACCESS_DENIED);
    }
    let token = header.split(" ")[1];
    let decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    console.log(req.user);
    next();
  } catch (error) {
    console.log("Authentication error", error);
    return send(res, RESPONSE.ACCESS_DENIED);
  }
};
