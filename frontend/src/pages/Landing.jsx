import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import "./Landing.css";

function Landing() {
  return (
    <div>
      <Navbar />

      <section className="hero">
        <h1>Learn new skills, at your own pace</h1>
        <p>Join LearnHub to explore courses, track your progress and grow every day.</p>
        <Link to="/register" className="hero-btn">Get Started</Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Structured Courses</h3>
          <p>Learn through organised sections and lessons.</p>
        </div>
        <div className="feature-card">
          <h3>Quizzes and Assignments</h3>
          <p>Test yourself and get feedback from instructors.</p>
        </div>
        <div className="feature-card">
          <h3>Track Progress</h3>
          <p>See what you finished and continue where you stopped.</p>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 LearnHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Landing;