import { RESPONSE } from "../config/global.js";
import { send } from "../helper/responseHelper.js";

export default (allowedRoles) => {
  return (req, res, next) => {
    if (allowedRoles.includes(req.user.role)) {
      return next();
    }
    return send(res, RESPONSE.ACCESS_DENIED);
  };
};
