import authApiHandler from "./src/controllers/auth/apiHelper.js";
import profileHandler from "./src/controllers/profile/apiHelper.js";
import adminHandler from "./src/controllers/admin/apiHelper.js";
import courseHandler from "./src/controllers/course/apiHelper.js";
import sectionHandler from "./src/controllers/section/apiHelper.js";

const routes = (app) => {
  app.use("/api/auth", authApiHandler);
  app.use("/api/profile", profileHandler);
  app.use("/api/admin", adminHandler);
  app.use("/api/course", courseHandler);
  app.use("/api/section", sectionHandler);
};

export default routes;
