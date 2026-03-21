export interface LayoutProps {
  children: React.ReactNode;
}

export interface SidebarProps {
  collapsed: boolean;
}

export interface NavbarProps {
  toggle: () => void;
}

export interface ChartData {
  name: string;
  users: number;
}