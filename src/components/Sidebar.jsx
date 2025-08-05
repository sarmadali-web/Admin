import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white p-6 shadow-lg">
      <h1 className="text-2xl font-bold mb-8 text-center text-blue-400">
        Admin Panel
      </h1>
      
      <nav className="space-y-4">
        <Link
          to="/userlist"
          className="block py-2 px-4 rounded hover:bg-gray-700 transition"
        >
          👤 User List
        </Link>
        <Link
          to="/productlist"
          className="block py-2 px-4 rounded hover:bg-gray-700 transition"
        >
          🗂️ Product List
        </Link>
        <Link
          to="/orderlist"
          className="block py-2 px-4 rounded hover:bg-gray-700 transition"
        >
          📦 Order List
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
