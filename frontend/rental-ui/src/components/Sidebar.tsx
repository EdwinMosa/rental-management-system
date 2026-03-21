import { Link } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaChartBar } from "react-icons/fa";
import type { SidebarProps } from "../types";

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <h2 className="logo">Admin</h2>

      <ul>
        <li>
          <Link to="/">
            <FaTachometerAlt />
            {!collapsed && <span>Dashboard</span>}
          </Link>
        </li>

        <li>
          <Link to="/properties">
            <FaUsers />
            {!collapsed && <span>Properties</span>}
          </Link>
        </li>

        <li>
          <Link to="/reports">
            <FaChartBar />
            {!collapsed && <span>Reports</span>}
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;