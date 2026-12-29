import axios from "axios";
import React, { useState } from "react";
import { base_url } from "../utils/constants";
import { toast } from "react-toastify";

const CATEGORIES = [
  "Web Development",
  "Programming",
  "Data Science",
  "Design",
  "Business",
];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function CourseForm({ course }) {
  const [title, setTitle] = useState(course?.title || "");
  const [description, setDescription] = useState(course?.description || "");
  const [overview, setOverview] = useState(course?.overview || "");
  const [category, setCategory] = useState(course?.category || "");
  const [difficulty, setDifficulty] = useState(course?.difficulty || "");
  const [thumbnail, setThumbnail] = useState(null);

  const [error, setError] = useState("");

  let handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("overview", overview);
    formData.append("category", category);
    formData.append("difficulty", difficulty);
    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    try {
      let token = localStorage.getItem("user-token");
      let config = { headers: { Authorization: `Bearer ${token}` } };
      let response;

      if (course) {
        response = await axios.put(
          `${base_url}/api/course/editCourse/${course._id}`,
          formData,
          config,
        );
      } else {
        response = await axios.post(
          `${base_url}/api/course/createCourse`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } },
        );
      }

      if (response.data.responseCode !== 200) {
        setError(response.data.responseMessage);
        return;
      }

      if (course) {
        toast.success("Course updated");
      } else {
        toast.success("Course saved as draft");
        setTitle("");
        setDescription("");
        setOverview("");
        setCategory("");
        setDifficulty("");
        setThumbnail(null);
        e.target.reset();
      }
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">Create course</h2>
      <p className="mt-1 text-sm text-slate-500">
        Your course is saved as a draft first.
      </p>

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. React for Beginners"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Category and difficulty */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="category"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Category
            </label>
            <select
              id="category"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="difficulty"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Difficulty
            </label>
            <select
              id="difficulty"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="">Select difficulty</option>
              {LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="description"
            rows="3"
            placeholder="A short summary of the course"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Overview */}
        <div>
          <label
            htmlFor="overview"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Overview
          </label>
          <textarea
            id="overview"
            rows="5"
            placeholder="What will students learn?"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
          />
        </div>

        {/* Thumbnail */}
        <div>
          <label
            htmlFor="thumbnail"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Thumbnail (JPG or PNG, up to 2 MB)
          </label>
          <input
            id="thumbnail"
            type="file"
            accept="image/jpeg,image/png"
            className="w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-blue-600"
            onChange={(e) => setThumbnail(e.target.files[0])}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 sm:w-auto"
        >
          {course ? "Save changes" : "Save as draft"}
        </button>
      </form>
    </div>
  );
}

export default CourseForm;
