import authApiHandler from "./src/controllers/auth/apiHelper.js";
import profileHandler from "./src/controllers/profile/apiHelper.js";

const routes = (app) => {
  app.use("/api/auth", authApiHandler);
  app.use("/api/profile",profileHandler);
};

export default routes;
