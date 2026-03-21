import { FaBars } from "react-icons/fa";
import type { NavbarProps } from "../types";

const Navbar: React.FC<NavbarProps> = ({ toggle }) => {
  return (
    <div className="navbar">
      <button onClick={toggle} className="menu-btn">
        <FaBars />
      </button>
      <h3>Admin Dashboard</h3>
      <div>👤 Admin</div>
    </div>
  );
};

export default Navbar;