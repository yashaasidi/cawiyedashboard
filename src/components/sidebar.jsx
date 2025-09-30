import { useMemo, useState } from "react";
import React from 'react'
import {
  Home,
  CalendarDays,
  FileText,
  Users,
  Bookmark,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

 // Design tokens derived from Figma (used via Tailwind arbitrary colors)
 const TOKENS = {
   canvas: "#DED3F9",
   surface: "#FFFFFF",
   brand600: "#6A37E3",
   brand300: "#D4C8F9",
   text: "#000000",
   textMuted: "#1E1E1E",
   divider: "rgba(108,111,125,0.24)",
 };

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: Home, to: "/" },
  { key: "appointments", label: "Appointments", icon: CalendarDays, to: "/appointments" },
  { key: "blog", label: "Blog Posts", icon: FileText, to: "/blog" },
  { key: "staff", label: "Staff", icon: Users, to: "/staff" },
  { key: "solutions", label: "Solutions", icon: Bookmark, to: "/solutions" },
];

export default function Sidebar({ active = "dashboard", collapsedDefault = true, onNavigate }) {
  const [collapsed, setCollapsed] = useState(collapsedDefault);

  // widths are taken from the Figma: collapsed 100px, expanded 332px
  const sidebarWidth = collapsed ? 100 : 332;

  const toggleButton = useMemo(
    () => (collapsed ? ChevronsRight : ChevronsLeft),
    [collapsed]
  );

  const ToggleIcon = toggleButton;

  return (
    <aside className="min-h-screen select-none bg-[#DED3F9]" aria-label="Sidebar">
      <div className={`${collapsed ? 'pl-[60px]' : 'pl-4'} pr-6 pt-7 pb-7`}>
        <div className="flex gap-4">
          {/* Left rail or spacer to keep layout from shifting */}
          {collapsed ? (
          <div className="w-[80px]">
            <div className="h-[calc(100vh-56px)] rounded-[100px] shadow-sm flex flex-col items-center justify-between py-6 bg-white">
          {/* top toggle (show only when collapsed) */}
          {collapsed && (
            <button
              type="button"
              aria-label="Expand sidebar"
              onClick={() => setCollapsed(false)}
              className="mt-1 text-[0]"
            >
              <ChevronsRight className="text-[inherit]  text-[#6A37E3]" />
            </button>
          )}
          <nav className="flex flex-col items-center gap-4 ">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => onNavigate?.(item.to)}
                  className="relative"
                  aria-current={isActive ? "page" : undefined}
                >
                  <div
                    className={`flex items-center justify-center w-[40px] h-[60px] rounded-full transition-colors ${isActive ? "bg-[#6A37E3]" : ""}`}
                  >
                    <Icon  className="" size={30} color={isActive ? TOKENS.surface : TOKENS.text} />
                  </div>
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => onNavigate?.("/logout")}
            className="mb-20"
            aria-label="Logout"
          >
            <LogOut size={24} color={TOKENS.text} />
          </button>
             </div>
           </div>
          ) : null}

          {/* Expanded panel (only when not collapsed) */}
          {!collapsed && (
          <div className="w-[280px] block">
            <div className="h-[calc(100vh-56px)] rounded-[12px] shadow-sm flex flex-col bg-white">
          {/* Top bar with brand and collapse control */}
          <div className="relative h-[98px] px-4 flex items-center">
            {/* brand */}
            <div className="flex items-center gap-[1px]" style={{ left: 16 }}>
              <div className="relative w-8 h-[22px]">
                <div className="absolute left-[10.5px] top-[1px] w-2 h-4 bg-[#6A37E3] border border-white" />
                <div className="absolute left-[18.5px] top-[7px] w-6 h-4 bg-[#D4C8F9] border border-white" />
              </div>
              <span
                className="font-bold pl-5"
                style={{ color: TOKENS.brand600, fontFamily: "Inter", fontSize: 18, lineHeight: "22px" }}
              >
                Caawiye
              </span>
            </div>
            {/* divider */}
            <div className="absolute left-0 right-0 bottom-0 border-b-2" style={{ borderColor: TOKENS.divider }} />
            {/* collapse icon */}
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-md focus:outline-none focus:ring-2"
              style={{ color: TOKENS.brand600 }}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <ToggleIcon />
            </button>
          </div>

          {/* Nav items */}
          <nav className="mt-[37px] flex flex-col gap-5 px-4">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              const Icon = item.icon;
                  return (
                <button
                  key={item.key}
                  onClick={() => onNavigate?.(item.to)}
                      className="group relative w-50 h-[40px] text-left"
                  aria-current={isActive ? "page" : undefined}
                >
                  <div className={`absolute inset-0 rounded-[8px] transition-colors ${isActive ? "bg-[#6A37E3]" : ""}`} />
                  <div className="relative h-full flex items-center gap-4 pl-[17px]">
                    <div className="w-[35px] h-[35px] flex items-center justify-center">
                      <Icon size={isActive ? 35 : 28} color={isActive ? TOKENS.surface : TOKENS.text} />
                    </div>
                    <span className={`text-[16px] leading-5 font-medium ${isActive ? "text-white" : "text-black"}`}>
                      {item.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Bottom logout */}
          <div className="mt-auto px-4 pb-6">
            <button
              type="button"
              onClick={() => onNavigate?.("/logout")}
              className="flex items-center gap-3 mb-10 text-left"
            >
              <div className="w-[35px] h-[35px] flex items-center justify-center">
                <LogOut size={24} color={TOKENS.textMuted} />
              </div>
              <span className="text-[16px] leading-5 font-medium  text-[#1E1E1E]">
                Logout
              </span>
            </button>
          </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </aside>
  );
}


