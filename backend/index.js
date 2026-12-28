import express from "express";
import dotenv from "dotenv";
import { ConnectDB } from "./src/helper/connection.js";
import routes from "./routes.js";
import cors from "cors";

dotenv.config();

let app = express();
let PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/uploads", express.static("uploads"));
routes(app);
ConnectDB();
app.listen(PORT, () => {
  console.log("Server is listening on", PORT);
});
