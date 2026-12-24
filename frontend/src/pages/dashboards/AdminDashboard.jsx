import React from "react";
import LogoutButton from "../../components/LogoutButton";
import AddInstructor from "../../components/AddInstructor";

import UsersList from "../../components/UsersList";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Your content will appear here.
        </p>
        <LogoutButton />
      </div>
      <AddInstructor />
      <UsersList />
    </div>
  );
}

export default AdminDashboard;
