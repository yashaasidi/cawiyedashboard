

// // // Dashboard.jsx
// // import React, { useState } from "react";
// // import {
// //   Home,
// //   CalendarDays,
// //   FileText,
// //   Users,
// //   Bookmark,
// //   LogOut,
// //   Bell,
// //   Moon,
// // } from "lucide-react";
// // import { Bar } from "react-chartjs-2";
// // import Calendar from "react-calendar";
// // import "react-calendar/dist/Calendar.css";

// // import {
// //   Chart as ChartJS,
// //   CategoryScale,
// //   LinearScale,
// //   BarElement,
// //   Title,
// //   Tooltip,
// //   Legend
// // } from "chart.js";
// // import Sidebar from "../components/sidebar";

// // ChartJS.register(
// //   CategoryScale,
// //   LinearScale,
// //   BarElement,
// //   Title,
// //   Tooltip,
// //   Legend
// // );

// // const Dashboard = () => {
// //   const [darkMode, setDarkMode] = useState(false);
// //   const toggleDarkMode = () => setDarkMode(!darkMode);

// //   const leaderboardData = {
// //     labels: ["Ali", "Ahmed", "Layla", "Hodan", "Omar"],
// //     datasets: [
// //       {
// //         label: "Tasks",
// //         data: [5, 7, 9, 4, 6],
// //         backgroundColor: darkMode ? "rgba(255, 159, 64, 0.7)" : "rgba(108, 92, 231, 0.7)",
// //         borderRadius: 10,
// //       },
// //     ],
// //   };

// //   const leaderboardOptions = {
// //     plugins: { legend: { display: false } },
// //     responsive: true,
// //     scales: {
// //       x: { grid: { display: false }, ticks: { color: darkMode ? "#fff" : "#000" } },
// //       y: { grid: { display: false }, ticks: { stepSize: 2, color: darkMode ? "#fff" : "#000" } },
// //     },
// //   };

// //   const appointments = [
// //     {
// //       id: "C1230207",
// //       name: "Abdullahi Ismail Ali",
// //       problem: "Hardware",
// //       device: "Laptop",
// //       desc: "Windows 11 Installation",
// //       status: "Accepted",
// //     },
// //   ];

// //   return (
// //     <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"} flex min-h-screen`}>
// //       {/* Sidebar */}
// //       <Sidebar darkMode={darkMode} />

// //       {/* Main Content */}
// //       <main className="flex-1 p-6">
// //         {/* Top Navbar */}
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-xl font-bold">Welcome Abdullahi!</h2>
// //           <div className="flex items-center space-x-4">
// //             <Moon className="cursor-pointer" onClick={toggleDarkMode} />
// //             <Bell className="cursor-pointer" />
// //             <img
// //               src="https://via.placeholder.com/40"
// //               alt="profile"
// //               className="w-10 h-10 rounded-full"
// //             />
// //           </div>
// //         </div>

// //         {/* Cards */}
// //         <div className="grid grid-cols-4 gap-4 mb-6">
// //           {/* Leaderboard */}
// //           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
// //             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>🏆 Leaderboard</h3>
// //             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
// //               Caawiye mostly workers team
// //             </p>
// //             <Bar data={leaderboardData} options={leaderboardOptions} />
// //           </div>

// //           {/* Calendar */}
// //           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
// //             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📅 Time Opening</h3>
// //             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
// //               Caawiye time opening monthly
// //             </p>
// //             <Calendar className={`${darkMode ? "bg-gray-700 text-white" : ""}`} />
// //           </div>

// //           {/* Work Stats */}
// //           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
// //             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📊 Work Stats</h3>
// //             <p className="text-3xl font-bold text-purple-600 mb-2">99.8%</p>
// //             <ul className="text-sm space-y-1">
// //               <li className="text-green-500">✔ 18 works done</li>
// //               <li className="text-blue-400">🔄 1 work in-progress</li>
// //               <li className="text-red-500">❌ 1 work failed</li>
// //             </ul>
// //           </div>

// //           {/* Appointment Stats */}
// //           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
// //             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📑 Appointment Stats</h3>
// //             <p className="text-3xl font-bold text-purple-600 mb-2">32</p>
// //             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} text-sm`}>Total Appointments</p>
// //             <ul className="text-sm space-y-1 mt-2">
// //               <li className="text-purple-400">● 24 Requests</li>
// //               <li className="text-green-400">● 6 Accepted</li>
// //               <li className="text-red-400">● 2 Denied</li>
// //             </ul>
// //           </div>
// //         </div>

// //         {/* Recent Appointments Table */}
// //         <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow p-4`}>
// //           <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-4`}>Recent Appointments</h3>
// //           <table className="w-full border-collapse">
// //             <thead>
// //               <tr className={`${darkMode ? "bg-gray-700 text-gray-100" : "bg-purple-200"} text-left`}>
// //                 <th className="p-2">Customer ID</th>
// //                 <th className="p-2">Name</th>
// //                 <th className="p-2">Problem</th>
// //                 <th className="p-2">Device</th>
// //                 <th className="p-2">Description</th>
// //                 <th className="p-2">Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {appointments.map((a, i) => (
// //                 <tr key={i} className={`border-b ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"}`}>
// //                   <td className="p-2">{a.id}</td>
// //                   <td className="p-2">{a.name}</td>
// //                   <td className="p-2">{a.problem}</td>
// //                   <td className="p-2">{a.device}</td>
// //                   <td className="p-2">{a.desc}</td>
// //                   <td className="p-2 text-green-500">{a.status}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       </main>
// //     </div>
// //   );
// // };

// // export default Dashboard;


// // Dashboard.jsx
// import React, { useState } from "react";
// import {
//   Home,
//   CalendarDays,
//   FileText,
//   Users,
//   Bookmark,
//   LogOut,
//   Bell,
//   Moon,
// } from "lucide-react";
// import { Bar } from "react-chartjs-2";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";

// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// } from "chart.js";
// import Sidebar from "../components/sidebar";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const Dashboard = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   const toggleDarkMode = () => setDarkMode(!darkMode);

//   const leaderboardData = {
//     labels: ["Ali", "Ahmed", "Layla", "Hodan", "Omar"],
//     datasets: [
//       {
//         label: "Tasks",
//         data: [5, 7, 9, 4, 6],
//         backgroundColor: darkMode ? "rgba(255, 159, 64, 0.7)" : "rgba(108, 92, 231, 0.7)",
//         borderRadius: 10,
//       },
//     ],
//   };

//   const leaderboardOptions = {
//     plugins: { legend: { display: false } },
//     responsive: true,
//     scales: {
//       x: { grid: { display: false }, ticks: { color: darkMode ? "#fff" : "#000" } },
//       y: { grid: { display: false }, ticks: { stepSize: 2, color: darkMode ? "#fff" : "#000" } },
//     },
//   };

//   const appointments = [
//     {
//       id: "C1230207",
//       name: "Abdullahi Ismail Ali",
//       problem: "Hardware",
//       device: "Laptop",
//       desc: "Windows 11 Installation",
//       status: "Accepted",
//     },
//   ];

//   return (
//     <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"} flex min-h-screen`}>
//       {/* Sidebar */}
//       <Sidebar darkMode={darkMode} />

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         {/* Top Navbar */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-xl font-bold">Welcome Abdullahi!</h2>
//           <div className="flex items-center space-x-4">
//             <Moon className="cursor-pointer" onClick={toggleDarkMode} />
//             <Bell className="cursor-pointer" />
//             <img
//               src="https://via.placeholder.com/40"
//               alt="profile"
//               className="w-10 h-10 rounded-full"
//             />
//           </div>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-4 gap-4 mb-6">
//           {/* Leaderboard */}
//           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
//             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>🏆 Leaderboard</h3>
//             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
//               Caawiye mostly workers team
//             </p>
//             <Bar data={leaderboardData} options={leaderboardOptions} />
//           </div>

//           {/* Calendar */}
//           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
//             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📅 Time Opening</h3>
//             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
//               Caawiye time opening monthly
//             </p>
//             <Calendar
//               className={`${darkMode ? "bg-gray-700 text-white border border-gray-600 rounded-lg" : ""}`}
//               tileClassName={({ date, view }) =>
//                 darkMode ? "text-white hover:bg-gray-600 hover:text-white" : ""
//               }
//             />
//           </div>

//           {/* Work Stats */}
//           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
//             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📊 Work Stats</h3>
//             <p className="text-3xl font-bold text-purple-600 mb-2">99.8%</p>
//             <ul className="text-sm space-y-1">
//               <li className="text-green-500">✔ 18 works done</li>
//               <li className="text-blue-400">🔄 1 work in-progress</li>
//               <li className="text-red-500">❌ 1 work failed</li>
//             </ul>
//           </div>

//           {/* Appointment Stats */}
//           <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow`}>
//             <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📑 Appointment Stats</h3>
//             <p className="text-3xl font-bold text-purple-600 mb-2">32</p>
//             <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} text-sm`}>Total Appointments</p>
//             <ul className="text-sm space-y-1 mt-2">
//               <li className="text-purple-400">● 24 Requests</li>
//               <li className="text-green-400">● 6 Accepted</li>
//               <li className="text-red-400">● 2 Denied</li>
//             </ul>
//           </div>
//         </div>

//         {/* Recent Appointments Table */}
//         <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow p-4`}>
//           <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-4`}>Recent Appointments</h3>
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className={`${darkMode ? "bg-gray-700 text-gray-100" : "bg-purple-200"} text-left`}>
//                 <th className="p-2">Customer ID</th>
//                 <th className="p-2">Name</th>
//                 <th className="p-2">Problem</th>
//                 <th className="p-2">Device</th>
//                 <th className="p-2">Description</th>
//                 <th className="p-2">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {appointments.map((a, i) => (
//                 <tr key={i} className={`border-b ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"}`}>
//                   <td className="p-2">{a.id}</td>
//                   <td className="p-2">{a.name}</td>
//                   <td className="p-2">{a.problem}</td>
//                   <td className="p-2">{a.device}</td>
//                   <td className="p-2">{a.desc}</td>
//                   <td className="p-2 text-green-500">{a.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;


// Dashboard.jsx
import React, { useState } from "react";
import {
  Home,
  CalendarDays,
  FileText,
  Users,
  Bookmark,
  LogOut,
  Bell,
  Moon,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import Sidebar from "../components/sidebar";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  const leaderboardData = {
    labels: ["Ali", "Ahmed", "Layla", "Hodan", "Omar"],
    datasets: [
      {
        label: "Tasks",
        data: [5, 7, 9, 4, 6],
        backgroundColor: darkMode ? "rgba(255, 159, 64, 0.7)" : "rgba(108, 92, 231, 0.7)",
        borderRadius: 10,
      },
    ],
  };

  const leaderboardOptions = {
    plugins: { legend: { display: false } },
    responsive: true,
    scales: {
      x: { grid: { display: false }, ticks: { color: darkMode ? "#fff" : "#000" } },
      y: { grid: { display: false }, ticks: { stepSize: 2, color: darkMode ? "#fff" : "#000" } },
    },
  };

  const appointments = [
    {
      id: "C1230207",
      name: "Abdullahi Ismail Ali",
      problem: "Hardware",
      device: "Laptop",
      desc: "Windows 11 Installation",
      status: "Accepted",
    },
  ];

  return (
    <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"} flex min-h-screen`}>
      {/* Sidebar */}
      <Sidebar darkMode={darkMode} />

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Top Navbar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Welcome Abdullahi!</h2>
          <div className="flex items-center space-x-4">
            <Moon className="cursor-pointer" onClick={toggleDarkMode} />
            <Bell className="cursor-pointer" />
            <img
              src="https://via.placeholder.com/40"
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6 ">
          {/* Leaderboard */}
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow h-70`}>
            <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>🏆 Leaderboard</h3>
            <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
              Caawiye mostly workers team
            </p>
            <Bar data={leaderboardData} options={leaderboardOptions} />
          </div>

          {/* Calendar */}
          {/* Calendar */}
<div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow `}>
  <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📅 Time Opening</h3>
  <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} mb-3 text-sm`}>
    Caawiye time opening monthly
  </p>
  <Calendar
    className={`${darkMode ? "bg-gray-700 border h-70 border-gray-600 rounded-lg text-black" : ""}`}
    tileClassName={({ date, view }) =>
      darkMode ? "text-black hover:bg-gray-600 hover:text-white" : ""
    }
    nextLabel="➡"
    prevLabel="⬅"
    next2Label={null}
    prev2Label={null}
    formatShortWeekday={(locale, date) =>
      date.toLocaleDateString(locale, { weekday: "short" })
    }
  />
</div>


          {/* Work Stats */}
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow h-70 `}>
            <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📊 Work Stats</h3>
            <p className="text-3xl font-bold text-purple-600 mb-5">99.8%</p>
            <ul className="text-sm space-y-1">
              <li className="text-green-500 mb-4 font-bold">✔ 18 works done</li>
              <li className="text-blue-400 mb-4 font-bold">🔄 1 work in-progress</li>
              <li className="text-red-500 mb-4 font-bold">❌ 1 work failed</li>
            </ul>
          </div>

          {/* Appointment Stats */}
          <div className={`${darkMode ? "bg-gray-800" : "bg-white"} p-4 rounded-xl shadow h-70`}>
            <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-2`}>📑 Appointment Stats</h3>
            <p className="text-3xl font-bold text-purple-600 mb-2">32</p>
            <p className={`${darkMode ? "text-gray-300" : "text-gray-500"} text-sm font-bold`}>Total Appointments</p>
            <ul className="text-sm space-y-1 mt-4">
              <li className="text-purple-400 mb-4 font-bold">● 24 Requests</li>
              <li className="text-green-400 mb-4 font-bold">● 6 Accepted</li>
              <li className="text-red-400 mb-4 v">● 2 Denied</li>
            </ul>
          </div>
        </div>

        {/* Recent Appointments Table */}
        <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow p-4`}>
          <h3 className={`${darkMode ? "text-white" : ""} font-semibold mb-4`}>Recent Appointments</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className={`${darkMode ? "bg-gray-700 text-gray-100" : "bg-purple-200"} text-left`}>
                <th className="p-2">Customer ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Problem</th>
                <th className="p-2">Device</th>
                <th className="p-2">Description</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a, i) => (
                <tr key={i} className={`border-b ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"}`}>
                  <td className="p-2">{a.id}</td>
                  <td className="p-2">{a.name}</td>
                  <td className="p-2">{a.problem}</td>
                  <td className="p-2">{a.device}</td>
                  <td className="p-2">{a.desc}</td>
                  <td className="p-2 text-green-500">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
