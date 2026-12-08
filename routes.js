import authApiHandler from "./src/controllers/auth/apiHelper.js";

const routes = (app) => {
  app.use("/api/auth", authApiHandler);
};

export default routes;
