import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().substring(0, 2);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate("/");
  };

  return (
    <nav className="crm-navbar">
      <div className="crm-navbar-left">
        <span>DeepakCRM — Customer Management Portal</span>
      </div>

      <div className="crm-navbar-right">
        {/* Profile Dropdown */}
        <div className="crm-profile-dropdown" ref={dropdownRef}>
          {/* Trigger: User info + Avatar */}
          <button
            className="crm-profile-trigger"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <div className="crm-navbar-user-info">
              <strong>{user?.username || "CRM Agent"}</strong>
              <small>{user?.email || "agent@company.com"}</small>
            </div>
            <div className="crm-navbar-avatar">
              {getInitials(user?.username)}
            </div>
            <svg
              className={`crm-profile-chevron ${dropdownOpen ? "open" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="crm-dropdown-menu">
              {/* Profile Info Header */}
              <div className="crm-dropdown-header">
                <div className="crm-dropdown-avatar">
                  {getInitials(user?.username)}
                </div>
                <div>
                  <p className="crm-dropdown-name">{user?.username || "CRM Agent"}</p>
                  <p className="crm-dropdown-email">{user?.email || "agent@company.com"}</p>
                </div>
              </div>

              <div className="crm-dropdown-divider"></div>

              {/* Menu Items */}
              <div className="crm-dropdown-items">
                <button className="crm-dropdown-item" disabled>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  My Profile
                  <span className="crm-dropdown-badge">Soon</span>
                </button>

                <button className="crm-dropdown-item" disabled>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Settings
                  <span className="crm-dropdown-badge">Soon</span>
                </button>
              </div>

              <div className="crm-dropdown-divider"></div>

              {/* Logout */}
              <div className="crm-dropdown-items">
                <button className="crm-dropdown-item crm-dropdown-logout" onClick={handleLogout}>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;