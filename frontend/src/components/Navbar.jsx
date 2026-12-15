import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">LearnHub</span>
      <div className="navbar-links">
        <Link to="/login">Login</Link>
        <Link to="/register" className="btn-register">
          Register
        </Link>
      </div>
    </nav>
  );
}
export default Navbar;
