import mongoose from "mongoose";
import { ROLE, STATUS } from "../config/constant.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      sparse: true,
      unique: true,
      trim: true,
    },
    image: {
      type: String,
    },
    role: {
      type: Number,
      enum: Object.values(ROLE),
      default: ROLE.STUDENT,
    },
    status: {
      type: Number,
      enum: Object.values(STATUS),
      default: STATUS.ACTIVE,
    },
  },
  { timestamps: true },
);

export default mongoose.model("user_model", userSchema);
