import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  Home,
  Wand2,
  Layout,
  Settings,
  LogOut,
  Zap,
  FileText,
  BarChart3,
  HelpCircle,
  Plus,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(!isOpen);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
    onClose?.();
  };

  const menuItems = [
    {
      label: "Dashboard",
      icon: Home,
      href: "/dashboard",
      color: "text-neon-cyan",
    },
    {
      label: "Builder",
      icon: Wand2,
      href: "/builder",
      color: "text-neon-purple",
    },
    {
      label: "Templates",
      icon: Layout,
      href: "/templates",
      color: "text-neon-pink",
    },
    {
      label: "Projects",
      icon: FileText,
      href: "/projects",
      color: "text-neon-green",
    },
    {
      label: "Analytics",
      icon: BarChart3,
      href: "/analytics",
      color: "text-neon-blue",
    },
  ];

  const bottomItems = [
    {
      label: "Help",
      icon: HelpCircle,
      href: "/help",
      color: "text-muted-foreground",
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/settings",
      color: "text-nuted-foreground",
    },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-20 bottom-0 bg-tech-card border-r border-tech-border/50 backdrop-blur-md transition-all duration-300 z-40 ${
          collapsed ? "w-20" : "w-64"
        } hidden md:flex flex-col`}
      >
        {/* Collapse Button */}
        <div className="p-4 flex items-center justify-between">
          {!collapsed && (
            <span className="text-sm font-tech text-neon-cyan">NAVIGATION</span>
          )}
          <button
            onClick={toggleCollapse}
            className="p-2 hover:bg-tech-border rounded-lg transition-colors"
          >
            <ChevronLeft
              className={`w-5 h-5 text-neon-cyan transition-transform ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* New Project Button */}
        {!collapsed && (
          <div className="px-4 mb-6">
            <Button className="w-full btn-neon-cyan py-2 text-sm font-bold flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          </div>
        )}

        {/* Menu Items */}
        <nav className="flex-1 px-3 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-tech-border transition-all duration-200 group ${
                    collapsed ? "justify-center" : ""
                  }`}
                >
                  <Icon className={`w-5 h-5 ${item.color} group-hover:scale-110 transition-transform`} />
                  {!collapsed && (
                    <span className="text-sm font-medium group-hover:text-foreground transition-colors">
                      {item.label}
                    </span>
                  )}
                </a>
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="h-px bg-tech-border/50 mx-3 my-4" />

        {/* Bottom Menu */}
        <div className="px-3 space-y-2 pb-4">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-tech-border transition-all duration-200 group ${
                    collapsed ? "justify-center" : ""
                  }`}
                >
                  <Icon className={`w-5 h-5 ${item.color} group-hover:scale-110 transition-transform`} />
                  {!collapsed && (
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                      {item.label}
                    </span>
                  )}
                </a>
              </Link>
            );
          })}

          {/* User Profile */}
          {!collapsed && (
            <div className="px-3 py-3 rounded-lg bg-tech-border/30 border border-tech-border/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                  <span className="text-xs font-bold text-white">
                    {user?.name?.charAt(0) || "U"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{user?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <button
            onClick={logout}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-neon-pink/10 text-neon-pink transition-all duration-200 group ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {!collapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={toggleCollapse}
        />
      )}
    </>
  );
}
