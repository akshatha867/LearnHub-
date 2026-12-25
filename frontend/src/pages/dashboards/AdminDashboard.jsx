import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  GraduationCap,
  LayoutDashboard,
  Presentation,
  UserCheck,
  UserPlus,
  Users,
  UserX,
} from "lucide-react";
import LogoutButton from "../../components/LogoutButton";
import AddInstructor from "../../components/AddInstructor";
import UsersList from "../../components/UsersList";
import { base_url, ROLE } from "../../utils/constants.js";

// Sidebar items
const menu = [
  { id: "home", label: "Dashboard", icon: LayoutDashboard },
  { id: "add", label: "Add instructor", icon: UserPlus },
  { id: "users", label: "Users", icon: Users },
];

function AdminDashboard() {
  const [page, setPage] = useState("home"); // which section is open
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  // Get users for the counts
  const getUsers = async () => {
    try {
      setError("");
      const token = localStorage.getItem("user-token");
      const response = await axios.get(`${base_url}/api/admin/usersList`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.responseCode !== 200) {
        setError(response.data.responseMessage);
        return;
      }
      setUsers(response.data.responseData);
    } catch (err) {
      setError(err.message);
    }
  };

  // Runs on first load and whenever the section changes
  useEffect(() => {
    if (page === "home") getUsers();
  }, [page]);

  const stats = [
    {
      label: "Instructors",
      value: users.filter((u) => u.role === ROLE.INSTRUCTOR).length,
      icon: Presentation,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Students",
      value: users.filter((u) => u.role === ROLE.STUDENT).length,
      icon: GraduationCap,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Active accounts",
      value: users.filter((u) => u.status === 1).length,
      icon: UserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Inactive accounts",
      value: users.filter((u) => u.status !== 1).length,
      icon: UserX,
      color: "bg-red-50 text-red-600",
    },
  ];

  const title = menu.find((item) => item.id === page).label;

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      {/* Sidebar: left on laptop, top on phone */}
      <aside className="bg-slate-900 p-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <div className="flex items-center gap-2 px-3 py-1 text-white">
          <GraduationCap className="h-7 w-7 text-blue-500" />
          <span className="text-xl font-bold">LearnHub</span>
        </div>

        <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col">
          {menu.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPage(item.id)}
              className={`flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium ${
                page === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Right side */}
      <div className="min-w-0 flex-1">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          <LogoutButton />
        </header>

        <main className="mx-auto max-w-6xl p-4 sm:p-8">
          {page === "home" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Welcome back, Admin
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Here is an overview of your platform.
                </p>
              </div>

              {error && <p className="text-sm text-red-700">{error}</p>}

              {/* Count cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className={`inline-flex rounded-lg p-2 ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Quick actions */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="font-semibold text-slate-900">Quick actions</h3>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setPage("add")}
                    className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Add instructor
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage("users")}
                    className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    Manage users
                  </button>
                </div>
              </div>
            </div>
          )}

          {page === "add" && (
            <div className="mx-auto max-w-2xl">
              <AddInstructor />
            </div>
          )}

          {page === "users" && <UsersList />}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;