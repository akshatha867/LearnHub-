import mongoose from "mongoose";

export const ConnectDB = () => {
  mongoose
    .connect(process.env.DB_CONNECTION, { dbName: process.env.DB_NAME })
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((error) => {
      console.log("Database error", error);
    });
};
