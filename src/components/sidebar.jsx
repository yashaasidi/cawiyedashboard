
// import { useMemo, useState } from "react";
// import React from "react";
// import {
//   Home,
//   CalendarDays,
//   FileText,
//   Users,
//   Bookmark,
//   LogOut,
//   ChevronsLeft,
//   ChevronsRight,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// // Design tokens
// const TOKENS = {
//   canvas: "#DED3F9",
//   surface: "#FFFFFF",
//   brand600: "#6A37E3",
//   brand300: "#D4C8F9",
//   text: "#000000",
//   textMuted: "#1E1E1E",
//   divider: "rgba(108,111,125,0.24)",
// };

// // NAV_ITEMS with Staff submenu
// const NAV_ITEMS = [
//   { key: "dashboard", label: "Dashboard", icon: Home, to: "/dashboard" },
//   { key: "appointments", label: "Appointments", icon: CalendarDays, to: "/appointments" },
//   { key: "blogs", label: "blogs", icon: FileText, to: "/blogs" },
//   { 
//     key: "staff", 
//     label: "Staff", 
//     icon: Users, 
//     subItems: [
//       { key: "staff-list", label: "Staff List", to: "/staff/list" },
//       { key: "leaderboard", label: "Leaderboard", to: "/staff/leaderboard" },
//     ],
//   },
//   { key: "solutions", label: "Solutions", icon: Bookmark, to: "/solutions" },
// ];

// export default function Sidebar({ active = "dashboard", collapsedDefault = true }) {
//   const [collapsed, setCollapsed] = useState(collapsedDefault);
//   const [expandedItem, setExpandedItem] = useState(null);

//   const toggleButton = useMemo(
//     () => (collapsed ? ChevronsRight : ChevronsLeft),
//     [collapsed]
//   );
//   const ToggleIcon = toggleButton;

//   const toggleSubmenu = (key) => {
//     setExpandedItem(expandedItem === key ? null : key);
//   };

//   return (
//     <aside className="h-screen fix select-none" aria-label="Sidebar">
//       <div className={`${collapsed ? "pl-[20px]" : "pl-4"} pr-6 pb-7`}>
//         <div className="flex gap-4">
//           {/* Collapsed sidebar */}
//           {collapsed ? (
//             <div className="w-[50px] mb-90">
//               <div className="h-screen rounded-[100px] shadow-sm flex flex-col items-center  py-6 bg-gray-100">
//                 {collapsed && (
//                   <button
//                     type="button"
//                     aria-label="Expand sidebar"
//                     onClick={() => setCollapsed(false)}
//                     className="mt-1 text-[0]"
//                   >
//                     <ChevronsRight className="text-[#6A37E3]" />
//                   </button>
//                 )}

//                 <nav className="flex flex-col items-center mt-5 gap-9 hover:text-[#6A37E3]">
//                   {NAV_ITEMS.map((item) => {
//                     const Icon = item.icon;
//                     const isActive = active === item.key;
//                     return (
//                       <Link
//                         key={item.key}
//                         to={item.to}
//                         className="relative"
//                         aria-current={isActive ? "page" : undefined}
//                       >
//                         <div
//                           className={`flex items-center justify-center hover:text-[#6A37E3] w-[40px] h-[60px] rounded-full transition-colors ${
//                             isActive ? "bg-[#6A37E3]" : ""
//                           }`}
//                         >
//                           <Icon
//                             size={30}
//                             color={isActive ? TOKENS.surface : TOKENS.text}
//                           />
//                         </div>
//                       </Link>
//                     );
//                   })}
//                 </nav>

//                 <Link to="/logout" className="mt-28" aria-label="Logout">
//                   <LogOut size={24} color={TOKENS.text} />
//                 </Link>
//               </div>
//             </div>
//           ) : null}

//           {/* Expanded sidebar */}
//           {!collapsed && (
//             <div className="w-[280px] block">
//               <div className="h-[calc(108vh-56px)] rounded-[12px] shadow-sm flex flex-col bg-white">
//                 {/* Top bar */}
//                 <div className="relative h-[98px] px-4 flex items-center">
//                   <div className="flex items-center gap-[1px]" style={{ left: 16 }}>
//                     <div className="relative w-8 h-[22px]">
//                       <div className="absolute left-[10.5px] top-[1px] w-2 h-4 bg-[#6A37E3] border border-white" />
//                       <div className="absolute left-[18.5px] top-[7px] w-6 h-4 bg-[#D4C8F9] border border-white" />
//                     </div>
//                     <span
//                       className="font-bold pl-5"
//                       style={{
//                         color: TOKENS.brand600,
//                         fontFamily: "Inter",
//                         fontSize: 18,
//                         lineHeight: "22px",
//                       }}
//                     >
//                       Caawiye
//                     </span>
//                   </div>

//                   <div
//                     className="absolute left-0 right-0 bottom-0 border-b-2"
//                     style={{ borderColor: TOKENS.divider }}
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setCollapsed(!collapsed)}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-md focus:outline-none focus:ring-2"
//                     style={{ color: TOKENS.brand600 }}
//                   >
//                     <ToggleIcon />
//                   </button>
//                 </div>

//                 {/* Nav links */}
//                 <nav className="mt-[37px] flex flex-col gap-10 px-4">
//                   {NAV_ITEMS.map((item) => {
//                     const isActive = active === item.key;
//                     const Icon = item.icon;
//                     const isExpanded = expandedItem === item.key;

//                     return (
//                       <div key={item.key}>
//                         {item.subItems ? (
//                           <button
//                             onClick={() => toggleSubmenu(item.key)}
//                             className="group relative w-50 h-[40px] text-left hover:bg-[#6A37E3] hover:text-white rounded-[8px] transition-colors"
//                           >
//                             <div
//                               className={`absolute inset-0 rounded-[8px] transition-colors ${
//                                 isActive ? "bg-[#6A37E3]" : ""
//                               }`}
//                             />
//                             <div className="relative h-full flex items-center justify-between pl-[17px] pr-4">
//                               <div className="flex items-center gap-4">
//                                 <div className="w-[35px] h-[35px] flex items-center justify-center">
//                                   <Icon
//                                     size={isActive ? 35 : 28}
//                                     color={isActive ? TOKENS.surface : TOKENS.text}
//                                   />
//                                 </div>
//                                 <span
//                                   className={`text-[16px] leading-5 font-medium ${
//                                     isActive ? "text-white" : "text-black"
//                                   }`}
//                                 >
//                                   {item.label}
//                                 </span>
//                               </div>
//                               {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
//                             </div>
//                           </button>
//                         ) : (
//                           <Link
//                           to={item.to}
//                             className="group relative w-50 h-[40px] text-left hover:bg-[#6A37E3] hover:text-white rounded-[8px] transition-colors"
//                             aria-current={isActive ? "page" : undefined}
//                           >
//                             <div
//                               className={`absolute inset-0 rounded-[8px] transition-colors ${
//                                 isActive ? "bg-[#6A37E3]" : "group-hover:bg-[#6A37E3]"
//                               }`}
//                             />
//                             <div className="relative h-full flex items-center gap-4 pl-[17px]">
//                               <div className="w-[35px] h-[35px] flex items-center justify-center">
//                                 <Icon
//                                   size={isActive ? 35 : 28}
//                                   color={isActive ? TOKENS.surface : TOKENS.text}
//                                 />
//                               </div>
//                               <span
//                                 className={`text-[16px] leading-5 font-medium ${
//                                   isActive ? "text-white" : "text-black"
//                                 }`}
//                               >
//                                 {item.label}
//                               </span>
//                             </div>
//                           </Link>
//                         )}

//                         {/* Staff submenu */}
//                         {item.subItems && isExpanded && (
//                           <div className="ml-12 mt-2 flex flex-col gap-2">
//                             {item.subItems.map((subItem) => (
//                               <Link
//                                 key={subItem.key}
//                                 to={subItem.to}
//                                 className="text-[14px] py-2 px-4 rounded-md hover:bg-[#6A37E3] hover:text-white transition-colors"
//                               >
//                                 {subItem.label}
//                               </Link>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </nav>

//                 {/* Logout */}
//                 <div className="mt-auto px-4 pb-6">
//                   <Link
//                     to="/logout"
//                     className="flex items-center gap-3  text-left"
//                   >
//                     <div className="w-[35px] h-[35px] flex items-center justify-center">
//                       <LogOut size={24} color={TOKENS.textMuted} />
//                     </div>
//                     <span className="text-[16px] leading-5 font-medium text-[#1E1E1E]">
//                       Logout
//                     </span>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </aside>
//   );
// }





import { useMemo, useState } from "react";
import React from "react";
import {
  Home,
  CalendarDays,
  FileText,
  Users,
  Bookmark,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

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
  { key: "dashboard", label: "Dashboard", icon: Home, to: "/dashboard" },
  { key: "appointments", label: "Appointments", icon: CalendarDays, to: "/appointments" },
  { key: "blogs", label: "Blogs", icon: FileText, to: "/blogs" },
  { 
    key: "staff", 
    label: "Staff", 
    icon: Users, 
    subItems: [
      { key: "staff-list", label: "Staff List", to: "/staff/list" },
      { key: "leaderboard", label: "Leaderboard", to: "/staff/leaderboard" },
    ],
  },
  { key: "solutions", label: "Solutions", icon: Bookmark, to: "/solutions" },
];

export default function Sidebar({ collapsedDefault = false }) {
  const [collapsed, setCollapsed] = useState(collapsedDefault);
  const [expandedItem, setExpandedItem] = useState(null);
  const location = useLocation();

  const toggleButton = useMemo(
    () => (collapsed ? ChevronsRight : ChevronsLeft),
    [collapsed]
  );
  const ToggleIcon = toggleButton;

  const toggleSubmenu = (key) => setExpandedItem(expandedItem === key ? null : key);
  const isActiveLink = (to) => location.pathname === to;
  const isParentActive = (item) => item.subItems ? item.subItems.some(sub => isActiveLink(sub.to)) : isActiveLink(item.to);

  return (
    <aside className="h-screen select-none bg-white shadow-sm">
      {/* Collapsed Sidebar */}
      {collapsed && (
        <div className="w-[60px] h-full flex flex-col items-center bg-gray-100 py-6">
          <button onClick={() => setCollapsed(false)} className="mb-6">
            <ChevronsRight className="text-[#6A37E3]" size={24} />
          </button>
          <nav className="flex flex-col gap-10">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const active = isParentActive(item);
              return (
                <Link key={item.key} to={item.to || "#"} className={`w-[50px] h-[50px] flex items-center justify-center rounded-full transition-colors ${active ? "bg-[#6A37E3]" : "hover:bg-[#D4C8F9]"}`}>
                  <Icon size={24} color={active ? TOKENS.surface : TOKENS.text} />
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto mb-6">
            <Link to="/logout">
              <LogOut size={24} color={TOKENS.textMuted} />
            </Link>
          </div>
        </div>
      )}

      {/* Expanded Sidebar */}
      {!collapsed && (
        <div className="w-[280px] h-full flex flex-col">
          {/* Top Bar */}
          <div className="h-[80px] flex items-center justify-between px-4 border-b" style={{ borderColor: TOKENS.divider }}>
            <span className="font-bold text-[#6A37E3] text-lg">Caawiye</span>
            <button onClick={() => setCollapsed(true)}><ToggleIcon size={20} color={TOKENS.brand600} /></button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col px-4 py-4 gap-8 flex-1 overflow-y-auto">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const active = isParentActive(item);
              const expanded = expandedItem === item.key;

              if (item.subItems) {
                return (
                  <div key={item.key}>
                    <button
                      onClick={() => toggleSubmenu(item.key)}
                      className={`w-full h-[40px] flex items-center justify-between pl-4 pr-4 rounded-md transition-colors ${active ? "bg-[#6A37E3] text-white" : "hover:bg-[#6A37E3] hover:text-white"}`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={24} color={active ? TOKENS.surface : TOKENS.text} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {expanded && (
                      <div className="ml-8 mt-1 flex flex-col gap-1">
                        {item.subItems.map(sub => (
                          <Link
                            key={sub.key}
                            to={sub.to}
                            className={`py-2 px-4 rounded-md text-sm transition-colors ${isActiveLink(sub.to) ? "bg-[#6A37E3] text-white" : "hover:bg-[#6A37E3] hover:text-white"}`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`w-full h-[40px] flex items-center gap-3 pl-4 rounded-md transition-colors ${active ? "bg-[#6A37E3] text-white" : "hover:bg-[#6A37E3] hover:text-white"}`}
                >
                  <Icon size={24} color={active ? TOKENS.surface : TOKENS.text} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="px-4 pb-4">
            <Link to="/logout" className="flex items-center gap-3 pl-4 py-2 rounded-md hover:bg-[#6A37E3] hover:text-white transition-colors">
              <LogOut size={24} color={TOKENS.textMuted} />
              <span className="font-medium text-[#1E1E1E]">Logout</span>
            </Link>
          </div>
        </div>
      )}
    </aside>
  );
}
