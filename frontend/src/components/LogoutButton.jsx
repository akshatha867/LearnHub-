import React from "react";
import { useNavigate } from "react-router-dom";

function LogoutButton() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user-token");
    navigate("/login");
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleLogout}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Logout
      </button>
    </div>
  );
}

export default LogoutButton;
