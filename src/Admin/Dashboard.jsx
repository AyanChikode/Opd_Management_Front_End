import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex dashboard-bg">
      
      {/* Sidebar */}
      <div
        className={`sidebar p-3 position-fixed ${
          sidebarOpen ? "d-block" : "d-none d-md-block"
        }`}
        style={{ width: "250px", zIndex: 1000 }}
      >
        <h4 className="text-white mb-4">OPD Panel</h4>

        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link to="/dashboard/reception" className="nav-link">
              Reception
            </Link>
          </li>

          <li className="nav-item mt-3">
            <Link to="/logout" className="logout-btn">
              Logout
            </Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div
        className="flex-grow-1"
        style={{ marginLeft: "250px", width: "100%" }}
      >
        {/* Topbar */}
        <nav className="navbar topbar px-3 shadow-sm">
          <button
            className="btn btn-outline-primary d-md-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <span className="navbar-brand fw-bold text-primary">
            OPD
          </span>
        </nav>

        {/* 👇 Yaha child page render hoga */}
        <div className="p-4">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
