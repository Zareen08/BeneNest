import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router';
import { FaUser, FaClipboardList, FaStar, FaBars, FaTimes } from 'react-icons/fa';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen flex">

      {/* Mobile top bar with hamburger */}
      <header className="bg-teal-700 text-white p-4 flex items-center justify-between md:hidden">
        <h2 className="text-lg font-bold">🎓 Dashboard</h2>
        <button onClick={toggleSidebar} aria-label="Toggle Menu">
          {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-gradient-to-b from-teal-700 to-teal-900 text-white p-6
          w-64 z-40 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:static md:flex md:flex-col
        `}
      >
        <h2 className="text-2xl font-bold mb-10 text-center md:block hidden">🎓 Dashboard</h2>
        <nav className="space-y-4">
          <NavLink
            to="/"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                isActive ? 'bg-teal-800' : ''
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard/profile"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                isActive ? 'bg-teal-800' : ''
              }`
            }
          >
            <FaUser /> My Profile
          </NavLink>
          <NavLink
            to="/dashboard/applications"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                isActive ? 'bg-teal-800' : ''
              }`
            }
          >
            <FaClipboardList /> My Applications
          </NavLink>
          <NavLink
            to="/dashboard/reviews"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                isActive ? 'bg-teal-800' : ''
              }`
            }
          >
            <FaStar /> My Reviews
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main
        className="flex-1 bg-gray-100 p-4 md:p-8 overflow-x-hidden min-h-screen"
        onClick={() => sidebarOpen && setSidebarOpen(false)} // Close sidebar on outside click
      >
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
