import React, { useContext, useState } from "react";
import logo from "../assets/logo.png";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { state, dispatch } = useContext(AuthContext);
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  return (
    <nav className="w-full px-5 py-3 flex items-center justify-between border-b border-[#2a2a2a]">
      {/* Logo */}
      <img src={logo} alt="logo" className="h-8 w-auto object-contain" />

      {/* Right side */}
      {state.isAuthenticated && (
        <div
          className="relative flex items-center"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Name pill — hides on hover */}
          <div
            className={`flex leading-none items-center gap-1.5 px-3 py-3 rounded-lg
              border border-[#2a2a2a] text-[#7b7b7b] text-sm
              transition-all duration-200 ${hovered ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <span className="max-w-[120px] truncate">{state.user?.name}</span>
          </div>

          {/* Logout btn — appears on hover */}
          <button
            onClick={handleLogout}
            className={`absolute inset-0 flex leading-none items-center gap-2.5 px-3 py-3 rounded-lg
              border border-[#2a2a2a] text-[#7b7b7b] text-sm cursor-pointer
              ${
                hovered
                  ? "opacity-100 border-red-900 bg-red-950 text-red-400"
                  : "opacity-0 pointer-events-none border-[#2a2a2a] text-[#7b7b7b]"
              }`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
}
