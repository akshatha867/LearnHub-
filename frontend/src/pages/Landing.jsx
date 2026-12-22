import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

// ===== Text kept in lists, so the markup is written only once =====
const lessons = [
  { title: "What is a web page?", done: true },
  { title: "Your first HTML tags", done: true },
  { title: "Links and images", done: false },
];

const features = [
  {
    title: "Structured courses",
    text: "Every course is split into sections and short lessons, so you always know what comes next.",
  },
  {
    title: "Quizzes and assignments",
    text: "Check what you learned, submit your work and get feedback from your instructor.",
  },
  {
    title: "Progress tracking",
    text: "See what you have finished and continue from where you stopped.",
  },
  {
    title: "Lesson discussions",
    text: "Ask a question under any lesson and read the instructor’s reply.",
  },
];

const steps = [
  {
    title: "Create your account",
    text: "Sign up as a student with your email and phone number.",
  },
  {
    title: "Enroll in a course",
    text: "Pick a course that matches your interest and level.",
  },
  {
    title: "Learn and practise",
    text: "Watch lessons, take quizzes and submit assignments.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* ===== Hero: message on the left, course preview on the right ===== */}
      <section className="bg-slate-900">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Learn new skills, at your own pace.
            </h1>
            <p className="mt-5 max-w-md text-lg text-slate-300">
              Follow organised lessons, practise with quizzes and see your
              progress in every course.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
              >
                Start learning
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-slate-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-slate-800"
              >
                I have an account
              </Link>
            </div>
          </div>

          {/* ----- Sample of the learning screen ----- */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm text-slate-500">Sample course</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Web Development Basics
            </h2>
            <div className="mt-4 h-2 rounded-full bg-slate-100">
              <div className="h-2 w-2/3 rounded-full bg-blue-600"></div>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              2 of 3 lessons completed
            </p>
            <ul className="mt-4 divide-y divide-slate-100">
              {lessons.map((lesson) => (
                <li
                  key={lesson.title}
                  className="flex items-center gap-3 py-3 text-slate-700"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${lesson.done ? "bg-blue-600 text-white" : "border border-slate-300"}`}
                  >
                    {lesson.done ? "✓" : ""}
                  </span>
                  {lesson.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Features ===== */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-8"
      >
        <h2 className="text-3xl font-bold text-slate-900">
          Everything you need to learn
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== How it works ===== */}
      <section
        id="how"
        className="scroll-mt-16 border-y border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-slate-500">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-slate-900 px-4 py-8 text-center text-sm text-slate-400">
        © 2026 LearnHub. All rights reserved.
      </footer>
    </div>
  );
}

export default Landing;
