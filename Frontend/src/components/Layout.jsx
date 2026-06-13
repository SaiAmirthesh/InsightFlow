import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  LogOut,
  User
} from 'lucide-react';

import ChatbotWidget from './ChatbotWidget';

export default function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, logout } = useAuth();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/leads', label: 'Leads', icon: Users },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      
      {/* Collapsible Sidebar */}
      <aside 
        className={`bg-sidebar border-r border-sidebar-border flex flex-col justify-between shrink-0 transition-all duration-300 relative ${
          isCollapsed ? 'w-16' : 'w-56'
        }`}
      >
        {/* Top Section */}
        <div>
          {/* Header & Toggle */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-sidebar-border">
            {!isCollapsed && (
              <span className="text-xs font-bold text-sidebar-foreground uppercase tracking-wider">
                LeadMS Portal
              </span>
            )}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground p-1 rounded transition-colors cursor-pointer mx-auto lg:mx-0"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-2 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2 rounded text-xs font-semibold transition-colors cursor-pointer
                    ${isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }
                  `}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: User Info only */}
        <div className="p-3 border-t border-sidebar-border bg-sidebar flex items-center justify-between min-h-[50px]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0 border border-primary">
              <User className="w-3.5 h-3.5" />
            </div>
            {!isCollapsed && (
              <span className="text-xs font-bold text-sidebar-foreground truncate" title={user?.username || 'User'}>
                {user?.username || 'User'}
              </span>
            )}
          </div>
          
          {!isCollapsed && (
            <button
              onClick={logout}
              className="p-1 rounded text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors cursor-pointer"
              title="Logout session"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background">
        <Outlet />
      </div>

      {/* Floating AI Chatbot */}
      <ChatbotWidget isSidebarCollapsed={isCollapsed} />
    </div>
  );
}
