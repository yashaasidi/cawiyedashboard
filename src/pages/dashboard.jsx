import Sidebar from "../components/sidebar";
import React from 'react'

function StatTile({ title, value, subtitle, color = "#6A37E3" }) {
  return (
    <div className="rounded-[12px] bg-white shadow-sm border border-[rgba(108,111,125,0.24)] p-4 flex flex-col gap-2">
      <div className="text-[14px] leading-4 font-medium text-[#1E1E1E]">{title}</div>
      <div className="text-[20px] leading-6 font-bold" style={{ color }}>{value}</div>
      {subtitle && <div className="text-[12px] leading-4 text-[#6C6F7D]">{subtitle}</div>}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#DED3F9" }}>
      <Sidebar active="dashboard" onNavigate={(to) => console.log("navigate", to)} />
      <main className="flex-1 pr-6 pb-6">
        <div className="max-w-[1100px] mx-auto pt-7">
          {/* Header */}
          <div className="rounded-[12px] bg-white shadow-sm border border-[rgba(108,111,125,0.24)] px-4 py-3 mb-4">
            <h1 className="text-[20px] leading-6 font-bold text-[#000]">Welcome Abdullahi!</h1>
          </div>

          {/* KPI tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <StatTile title="Leaderboard" value="Top 5" subtitle="Caawiye mosty workers team." />
            <StatTile title="Time Opening" value="Apr 2026" subtitle="Monthly openings" color="#6C6F7D" />
            <StatTile title="Work Stats" value="99.8%" subtitle="Success rate" />
            <StatTile title="Appointments Stats" value="32" subtitle="Total Appointments" />
          </div>

          {/* Recent Appointments */}
          <div className="rounded-[12px] bg-white shadow-sm border border-[rgba(108,111,125,0.24)] overflow-hidden">
            <div className="px-4 py-3 border-b-2" style={{ borderColor: "rgba(108,111,125,0.24)" }}>
              <h2 className="text-[18px] leading-6 font-bold text-[#000]">Recent Appointments</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr className="bg-[#6A37E3] text-white text-[14px] leading-5">
                    <th className="px-4 py-3">Customer ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Problem</th>
                    <th className="px-4 py-3">Device</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="text-[14px]">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} className={i % 2 ? "bg-white" : "bg-[#F6F2FF]"}>
                      <td className="px-4 py-3">C1230207</td>
                      <td className="px-4 py-3">Abdullahi Ismail Ali</td>
                      <td className="px-4 py-3">Hardware</td>
                      <td className="px-4 py-3">Laptop</td>
                      <td className="px-4 py-3">Windows 11 Installation</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-1 rounded-[10px] text-white text-[12px] bg-[#22C55E]">Accepted</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard