import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const [cmsOpen, setCmsOpen] = useState(false);
  const [masterOpen, setMasterOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="avatar">👤</div>
        <h2>ADMIN</h2>
      </div>

      <nav>
        {/* Dashboard */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "menu-item active" : "menu-item"
          }
        >
          Dashboard
        </NavLink>

        {/* CMS */}
        <div className="menu-item" onClick={() => setCmsOpen(!cmsOpen)}>
          CMS <span>{cmsOpen ? "▲" : "▼"}</span>
        </div>

        {cmsOpen && (
          <div className="submenu">
            <NavLink to="/about-us">About Us</NavLink>
            <a>Solution</a>
            <a>Contact Us</a>
            <a>Footer</a>
            <a>Testimonial</a>
            <a>Our Team</a>
            <a>FAQ</a>
            <a>Enquiry</a>
          </div>
        )}

        {/* Master */}
        <div className="menu-item" onClick={() => setMasterOpen(!masterOpen)}>
          Master <span>{masterOpen ? "▲" : "▼"}</span>
        </div>

        {masterOpen && (
          <div className="submenu">
            <a>Slides</a>
            <a>What To Do</a>
          </div>
        )}

        {/* Settings */}
        <div
          className="menu-item"
          onClick={() => setSettingsOpen(!settingsOpen)}
        >
          Settings <span>{settingsOpen ? "▲" : "▼"}</span>
        </div>

        {settingsOpen && (
          <div className="submenu">
            <a>Login</a>
            <a>Logout</a>
          </div>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
