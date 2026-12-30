import React from "react";

function Sections({ course }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-slate-900">{course.title}</h2>
    </div>
  );
}

export default Sections;
