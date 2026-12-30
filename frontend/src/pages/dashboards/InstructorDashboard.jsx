import React, { useState } from "react";
import LogoutButton from "../../components/LogoutButton";
import MyCourses from "../../components/MyCourses";
import CourseForm from "../../components/CourseForm";
import { BookOpen, PlusCircle, GraduationCap } from "lucide-react";
import Sections from "../../components/Sections";

function InstructorDashboard() {
  const [page, setPage] = useState("home");
  const [selectedCourse, setSelectedCourse] = useState(null);

  let handleEdit = (course) => {
    setSelectedCourse(course);
    setPage("editCourse");
  };
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* Sidebar */}
      <aside className="flex flex-col gap-6 bg-slate-900 p-4 md:min-h-screen md:w-64 md:p-6">
        <div className="flex items-center gap-2 text-white">
          <GraduationCap className="h-7 w-7 text-blue-500" />
          <span className="text-xl font-bold">LearnHub</span>
        </div>

        <nav className="flex gap-2 md:flex-col">
          <button
            onClick={() => setPage("myCourses")}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium ${
              page === "myCourses"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            My Courses
          </button>

          <button
            onClick={() => setPage("createCourses")}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium ${
              page === "createCourses"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            Create Course
          </button>
        </nav>

        <div className="md:mt-auto">
          <LogoutButton />
        </div>
      </aside>

      {/* Main area */}
      <main className="flex-1 p-4 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Instructor Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage your courses.
        </p>

        <div className="mt-6">
          {page === "home" && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose a section from the menu to get started.
              </p>
            </div>
          )}
          {page === "myCourses" && (
            <MyCourses
              onEdit={handleEdit}
              onSections={(course) => {
                setSelectedCourse(course);
                setPage("sections");
              }}
            />
          )}
          {page === "createCourses" && <CourseForm />}
          {page === "editCourse" && <CourseForm course={selectedCourse} />}
          {page === "sections" && <Sections course={selectedCourse} />}
        </div>
      </main>
    </div>
  );
}

export default InstructorDashboard;
