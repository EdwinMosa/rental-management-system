import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import type { LayoutProps } from "../types";

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  return (
    <div className="app">
      <Sidebar collapsed={collapsed} />
      <div className={`main ${collapsed ? "collapsed" : ""}`}>
        <Navbar toggle={() => setCollapsed(!collapsed)} />
        <div className="content">{children}</div>
      </div>
    </div>
  );
};

export default Layout;