import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import InstructorDashboard from "./pages/dashboards/InstructorDashboard";
import StudentDashboard from "./pages/dashboards/StudentDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLE } from "./utils/constants.js";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/adminDashboard"
          element={
            <ProtectedRoute allowedRole={ROLE.ADMIN}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/instructorDashboard"
          element={
            <ProtectedRoute allowedRole={ROLE.INSTRUCTOR}>
              <InstructorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/studentDashboard"
          element={
            <ProtectedRoute allowedRole={ROLE.STUDENT}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
