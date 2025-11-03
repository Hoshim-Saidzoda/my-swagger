import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import useDarkMode from "../hooks/useDarkSide.js";

const Layout = () => {
  const [isDarkMode, setIsDarkMode] = useDarkMode();
  const { pathname } = useLocation();

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <nav className="bg-gray-100 dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex gap-6 items-center">
            <Link
              to="/"
              className={`text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${
                pathname === "/" ? "text-blue-600 dark:text-blue-400" : ""
              }`}
            >
              Home
            </Link>
          </div>

          <button
            onClick={toggleDarkMode}
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white
                       transition-all duration-200 ease-in-out transform hover:scale-105
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
                       dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            {isDarkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
