import mongoose from "mongoose";
import { CATEGORY, COURSE_STATUS, DIFFICULTY } from "../config/constant.js";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    overview: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: CATEGORY,
    },
    difficulty: {
      type: String,
      required: true,
      enum: DIFFICULTY,
    },
    instructor: {
      type: mongoose.Schema.ObjectId,
      ref: "user_model",
      required: true,
    },
    status: {
      type: Number,
      enum: Object.values(COURSE_STATUS),
      default: COURSE_STATUS.DRAFT,
    },
    thumbnail: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

export default mongoose.model("course_model", courseSchema);
