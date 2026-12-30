import axios from "axios";
import React, { useState, useEffect } from "react";
import { base_url } from "../utils/constants";
import { toast } from "react-toastify";

function Sections({ course }) {
  const [title, setTitle] = useState("");
  const [sections, setSections] = useState([]);

  let getSections = async () => {
    try {
      let token = localStorage.getItem("user-token");
      let response = await axios.get(
        `${base_url}/api/section/sectionList/${course._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.data.responseCode === 200) {
        setSections(response.data.responseData);
      } else {
        toast.error(response.data.responseMessage);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    getSections();
  }, [course._id]);

  let handleAddSection = async (e) => {
    e.preventDefault();
    try {
      let token = localStorage.getItem("user-token");
      let response = await axios.post(
        `${base_url}/api/section/createSection`,
        {
          courseId: course._id,
          title: title,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.responseCode === 200) {
        toast.success("Section added");
        setTitle("");
        getSections();
      } else {
        toast.error(response.data.responseMessage);
      }
    } catch (err) {
      console.log("Add section", err);
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <h2 className="text-2xl font-semibold text-slate-900">{course.title}</h2>

      {/* Add section form */}
      <form
        onSubmit={handleAddSection}
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="sectionTitle"
            className="mb-1 block text-sm font-medium text-slate-900"
          >
            Section title
          </label>
          <input
            id="sectionTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        >
          Add section
        </button>
      </form>
      {/* Section list */}
      {sections.length === 0 ? (
        <p className="text-sm text-slate-500">
          No sections yet. Add your first one above.
        </p>
      ) : (
        <ul className="space-y-3">
          {sections.map((section) => (
            <li
              key={section._id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-sm text-slate-500">Section {section.order}</p>
              <p className="font-medium text-slate-900">{section.title}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Sections;
