import { useState, useEffect } from "react";
import axios from "axios";
import { ImageOff } from "lucide-react";
import { base_url } from "../utils/constants";
import { toast } from "react-toastify";

// status number -> words and colour (check with constant.js)
const STATUS_INFO = {
  1: { label: "Draft", style: "bg-slate-100 text-slate-700" },
  2: { label: "Pending", style: "bg-amber-100 text-amber-800" },
  3: { label: "Approved", style: "bg-green-100 text-green-800" },
  4: { label: "Rejected", style: "bg-red-100 text-red-800" },
};

function MyCourses({ onEdit, onSections }) {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const getCourses = async () => {
    try {
      let token = localStorage.getItem("user-token");
      let response = await axios.get(`${base_url}/api/course/myCourses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.responseCode === 200) {
        setCourses(response.data.responseData);
      } else {
        setError(response.data.responseMessage);
      }
    } catch (err) {
      console.log("Courses list", err);
      setError(err.message);
    } finally {
      setLoading(false); // runs on success and on failure
    }
  };

  useEffect(() => {
    getCourses();
  }, []);

  const submitCourse = async (id) => {
    setError(""); // remove old error
    try {
      let token = localStorage.getItem("user-token"); // your ID card
      let response = await axios.put(
        `${base_url}/api/course/submitCourse/${id}`, // which course
        {}, // nothing to send
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.responseCode !== 200) {
        // server refused
        setError(response.data.responseMessage);
        return;
      }
      toast.success("Course submitted for review");
      getCourses(); // reload the cards
    } catch (err) {
      // no reply at all
      setError(err.message);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <h2 className="text-2xl font-bold text-slate-900">My Courses</h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage your courses and track their approval.
        </p>

        {/* Messages */}
        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {loading && <p className="mt-6 text-slate-500">Loading...</p>}
        {!loading && !error && courses.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            You have no courses yet.
          </div>
        )}

        {/* Course cards: 1 column on phone, 3 on laptop */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course._id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-600"
            >
              {course.thumbnail ? (
                <img
                  src={`${base_url}/uploads/thumbnails/${course.thumbnail}`}
                  alt={course.title}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-slate-900 text-slate-400">
                  <ImageOff size={32} />
                </div>
              )}

              <div className="p-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_INFO[course.status]?.style}`}
                >
                  {STATUS_INFO[course.status]?.label}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {course.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                  {course.description}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  {course.category} • {course.difficulty}
                </p>
                {course.status !== 2 && (
                  <button
                    onClick={() => onEdit(course)}
                    className="mt-3 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-600 hover:text-blue-600"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => onSections(course)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  Manage Sections
                </button>
                {(course.status === 1 || course.status === 4) && (
                  <button
                    onClick={() => submitCourse(course._id)}
                    className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Submit for review
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyCourses;
