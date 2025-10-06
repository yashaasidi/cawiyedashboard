// // // // I'll help you create a React component that matches the Figma design. I'll break this down into a responsive component using Tailwind CSS.


// // // import React from 'react'
// // // import Sidebar from './sidebar';

// // // const Appointment = () => {
// // //   return (
     


// // //     <div className=" flex " >
// // //  <Sidebar active="appointments" onNavigate={(to) => console.log("navigate", to)} />
  
// // //     <div className="h-screen  ml-8 w-full bg-[#F1F1F1] p-6">
       
// // //       {/* Header */}
// // //       <div className="flex justify-between items-center mb-8 ">
// // //         <h1 className="text-2xl font-semibold">Appointments</h1>
// // //         <div className="flex gap-4">
// // //           <button className="p-2 rounded-full bg-purple-200">
// // //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
// // //             </svg>
// // //           </button>
// // //           <button className="p-2 rounded-full bg-purple-200">
// // //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
// // //             </svg>
// // //           </button>
// // //           <button className="p-2 rounded-full bg-purple-200">
// // //             <img src="/profile-placeholder.png" alt="Profile" className="w-6 h-6 rounded-full" />
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* Tab Navigation */}
// // //       <div className="flex gap-4 mb-6">
// // //         <button className="px-6 py-2 bg-purple-600 text-white rounded-md">Requests</button>
// // //         <button className="px-6 py-2 bg-purple-200 rounded-md">Accepted</button>
// // //         <button className="px-6 py-2 bg-purple-200 rounded-md">Denied</button>
// // //       </div>

// // //       {/* Search and Filter Section */}
// // //       <div className="bg-white p-4 rounded-lg mb-6">
// // //         <div className="flex flex-wrap gap-4 items-center justify-between">
// // //           <div className="relative">
// // //             <input
// // //               type="text"
// // //               placeholder="Search Appointment"
// // //               className="pl-10 pr-4 py-2 border rounded-md w-64"
// // //             />
// // //             <svg className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
// // //             </svg>
// // //           </div>
          
// // //           <div className="flex gap-4">
// // //             <select className="border rounded-md px-4 py-2">
// // //               <option>All Appointments</option>
// // //             </select>
// // //             <select className="border rounded-md px-4 py-2">
// // //               <option>Default</option>
// // //             </select>
// // //             <button className="flex items-center gap-2 px-4 py-2 border rounded-md">
// // //               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
// // //               </svg>
// // //               Filter
// // //             </button>
// // //             <button className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
// // //               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
// // //               </svg>
// // //               Add Appointment
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Appointments Table */}
// // //       <div className="bg-white rounded-lg overflow-x-auto">
// // //         <table className="w-full">
// // //           <thead className="bg-purple-100">
// // //             <tr>
// // //               <th className="px-6 py-3 text-left">Student ID</th>
// // //               <th className="px-6 py-3 text-left">Student Name</th>
// // //               <th className="px-6 py-3 text-left">Device</th>
// // //               <th className="px-6 py-3 text-left">Problem</th>
// // //               <th className="px-6 py-3 text-left">Description</th>
// // //               <th className="px-6 py-3 text-left">Status</th>
// // //               <th className="px-6 py-3 text-left">Action</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             <tr className="border-b">
// // //               <td className="px-6 py-4">C1230207</td>
// // //               <td className="px-6 py-4">Abdullahi Ismail</td>
// // //               <td className="px-6 py-4">Laptop</td>
// // //               <td className="px-6 py-4">Software</td>
// // //               <td className="px-6 py-4">Windows 11 Pro</td>
// // //               <td className="px-6 py-4">Pending</td>
// // //               <td className="px-6 py-4">
// // //                 <div className="flex gap-2">
// // //                   <button className="px-4 py-1 bg-green-500 text-white rounded-md">Accept</button>
// // //                   <button className="px-4 py-1 bg-red-500 text-white rounded-md">Deny</button>
// // //                 </div>
// // //               </td>
// // //             </tr>
// // //             {/* More rows can be added here */}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //       </div>
// // //   );
// // // };

// // // export default Appointment;
// // // // ```

// // // // // This component includes:

// // // // // 1. A responsive layout that matches the Figma design
// // // // // 2. Header with title and action buttons
// // // // // 3. Tab navigation for Requests/Accepted/Denied
// // // // // 4. Search and filter section with all controls
// // // // // 5. A responsive table for appointments
// // // // // 6. Proper spacing and colors as shown in the design
// // // // // 7. Mobile-responsive design using Tailwind's utility classes

// // // // // To use this component, you'll need to:

// // // // // 1. Make sure Tailwind CSS is properly configured in your project
// // // // // 2. Add any necessary icons or images
// // // // // 3. Later connect it with your backend data
// // // // // 4. Add any click handlers or form submission logic as needed

// // // // // The component is structured to easily accept props for dynamic data and event handlers when you're ready to add functionality. All the styling matches the Figma design while maintaining responsiveness across different screen sizes.
// // import React, { useState } from "react";
// // import Sidebar from "./sidebar";
// // import { Link } from "react-router-dom";

// // const Appointment = () => {
// //   const [darkMode, setDarkMode] = useState(false); // default: light mode

// //   // Conditional classes
// //   const pageBg = darkMode ? "bg-gray-900 text-white" : "bg-[#F1F1F1] text-black";
// //   const cardBg = darkMode ? "bg-gray-800 text-white" : "bg-white text-black";
// //   const headerBg = darkMode ? "bg-gray-800 text-white" : "bg-[#F1F1F1] text-black";
// //   const tabActive = darkMode ? "bg-purple-700 text-white" : "bg-purple-600 text-white";
// //   const tabInactive = darkMode ? "bg-gray-700 text-white" : "bg-purple-200 text-black";
// //   const tableHeaderBg = darkMode ? "bg-gray-700 text-white" : "bg-purple-100 text-black";
// //   const tableRowBg = darkMode ? "bg-gray-800 text-white border-gray-600" : "bg-white text-black border-gray-200";

// //   return (
// //     <div className={`flex ${pageBg} min-h-screen`}>
// //       <Sidebar active="appointments" onNavigate={(to) => console.log("navigate", to)} />

// //       <div className="ml-8 w-full p-6">
// //         {/* Header */}
// //         <div className={`flex justify-between items-center mb-8 ${headerBg} p-4 rounded-md`}>
// //           <h1 className="text-2xl font-semibold">Appointments</h1>

// //           {/* Dark/Light Toggle */}
// //           <div className="flex gap-4">
// //             <button
// //               onClick={() => setDarkMode(!darkMode)}
// //               className="p-2 rounded-full bg-purple-200"
// //             >
// //               {darkMode ? (
// //                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth={2}
// //                     d="M12 3v1m0 16v1m8.66-9h-1M4.34 12h-1m15.36 5.36l-.71-.71M6.34 6.34l-.71-.71m12.02 12.02l-.71-.71M6.34 17.66l-.71-.71M12 5a7 7 0 100 14 7 7 0 000-14z"
// //                   />
// //                 </svg>
// //               ) : (
// //                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path
// //                     strokeLinecap="round"
// //                     strokeLinejoin="round"
// //                     strokeWidth={2}
// //                     d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
// //                   />
// //                 </svg>
// //               )}
// //             </button>

// //             {/* Other header buttons */}
// //             <button className="p-2 rounded-full bg-purple-200">
// //               <svg
// //                 className="w-6 h-6"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
// //                 />
// //               </svg>
// //             </button>

// //             <button className="p-2 rounded-full bg-purple-200">
// //               <img
// //                 src="/profile-placeholder.png"
// //                 alt="Profile"
// //                 className="w-6 h-6 rounded-full"
// //               />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Tab Navigation */}
// //         <div className="flex gap-4 mb-6">
// //           <button className={`${tabActive} px-6 py-2 rounded-md`}>Requests</button>
// //           <button className={`${tabInactive} px-6 py-2 rounded-md`}>Accepted</button>
// //           <button className={`${tabInactive} px-6 py-2 rounded-md`}>Denied</button>
// //         </div>

// //         {/* Search and Filter Section */}
// //         <div className={`${cardBg} p-4 rounded-lg mb-6`}>
// //           <div className="flex flex-wrap gap-4 items-center justify-between">
// //             <div className="relative">
// //               <input
// //                 type="text"
// //                 placeholder="Search Appointment"
// //                 className={`pl-10 pr-4 py-2 border rounded-md w-64 ${
// //                   darkMode ? "bg-gray-700 text-white border-gray-600 placeholder-gray-300" : ""
// //                 }`}
// //               />
// //               <svg
// //                 className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path
// //                   strokeLinecap="round"
// //                   strokeLinejoin="round"
// //                   strokeWidth={2}
// //                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
// //                 />
// //               </svg>
// //             </div>

// //             <div className="flex gap-4">
// //               <select className={`border rounded-md px-4 py-2 ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}>
// //                 <option>All Appointments</option>
// //               </select>
// //               <select className={`border rounded-md px-4 py-2 ${darkMode ? "bg-gray-700 text-white border-gray-600" : ""}`}>
// //                 <option>Default</option>
// //               </select>
// //               <button className="flex items-center gap-2 px-4 py-2 border rounded-md">
// //                 Filter
// //               </button>
// //            <Link to={"/addappointment"}>  <button className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2">
// //                 Add Appointment
// //               </button>
// //               </Link> 
// //             </div>
// //           </div>
// //         </div>

// //         {/* Appointments Table */}
// //         <div className={`${cardBg} rounded-lg overflow-x-auto`}>
// //           <table className="w-full">
// //             <thead className={`${tableHeaderBg}`}>
// //               <tr>
// //                 <th className="px-6 py-3 text-left">Student ID</th>
// //                 <th className="px-6 py-3 text-left">Student Name</th>
// //                 <th className="px-6 py-3 text-left">Device</th>
// //                 <th className="px-6 py-3 text-left">Problem</th>
// //                 <th className="px-6 py-3 text-left">Description</th>
// //                 <th className="px-6 py-3 text-left">Status</th>
// //                 <th className="px-6 py-3 text-left">Action</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <tr className={`${tableRowBg} border-b`}>
// //                 <td className="px-6 py-4">C1230207</td>
// //                 <td className="px-6 py-4">Abdullahi Ismail</td>
// //                 <td className="px-6 py-4">Laptop</td>
// //                 <td className="px-6 py-4">Software</td>
// //                 <td className="px-6 py-4">Windows 11 Pro</td>
// //                 <td className="px-6 py-4">Pending</td>
// //                 <td className="px-6 py-4">
// //                   <div className="flex gap-2">
// //                     <button className="px-4 py-1 bg-green-500 text-white rounded-md">Accept</button>
// //                     <button className="px-4 py-1 bg-red-500 text-white rounded-md">Deny</button>
// //                   </div>
// //                 </td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Appointment;


// import React, { useState } from "react";
// import Sidebar from "./sidebar";
// import { useForm } from "react-hook-form";
// import { Link } from "react-router";

// // AppointmentForm Component
// const AppointmentForm = ({ onClose }) => {
//   const { register, handleSubmit, formState: { errors } } = useForm();
//   const statusOptions = ['Pending', 'In Progress', 'Completed'];

//   const onSubmit = (data) => {
//     console.log('Form data:', data);
//     onClose(); // Close modal after submit
//   };

//   return (
//     <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
//       <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl w-full relative">
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
//         >
//           &times;
//         </button>
//         <h2 className="text-2xl font-semibold mb-6 text-center">Register an Appointment</h2>
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           <input
//             type="text"
//             placeholder="Student ID"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('studentId', { required: true })}
//           />
//           <input
//             type="text"
//             placeholder="Student Name"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('studentName', { required: true })}
//           />
//           <input
//             type="text"
//             placeholder="Device"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('device', { required: true })}
//           />
//           <input
//             type="text"
//             placeholder="Problem"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('problem', { required: true })}
//           />
//           <textarea
//             placeholder="Description"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none resize-none"
//             rows={4}
//             {...register('description', { required: true })}
//           />
//           <select
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('status', { required: true })}
//           >
//             {statusOptions.map((status) => (
//               <option key={status} value={status}>{status}</option>
//             ))}
//           </select>
//      <Link to={"/appointments"}>    <button
//             type="submit"
//             className="w-full bg-[#7E3AF2] text-white py-2.5 px-4 rounded-md hover:bg-[#6E2AD2] active:bg-purple-800 transition-colors duration-200 mt-4"
//           >
//             Register
//           </button></Link> 
//         </form>
//       </div>
//     </div>
//   );
// };

// // Appointment Page Component
// const Appointment = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   const [showForm, setShowForm] = useState(false);

//   // Conditional classes
//   const pageBg = darkMode ? "bg-gray-900 text-white" : "bg-[#F1F1F1] text-black";
//   const cardBg = darkMode ? "bg-gray-800 text-white" : "bg-white text-black";
//   const headerBg = darkMode ? "bg-gray-800 text-white" : "bg-[#F1F1F1] text-black";
//   const tabActive = darkMode ? "bg-purple-700 text-white" : "bg-purple-600 text-white";
//   const tabInactive = darkMode ? "bg-gray-700 text-white" : "bg-purple-200 text-black";
//   const tableHeaderBg = darkMode ? "bg-gray-700 text-white" : "bg-purple-100 text-black";
//   const tableRowBg = darkMode ? "bg-gray-800 text-white border-gray-600" : "bg-white text-black border-gray-200";

//   return (
//     <div className={`flex relative ${pageBg} min-h-screen`}>
//       <Sidebar active="appointments" onNavigate={(to) => console.log("navigate", to)} />

//       <div className={`ml-8 w-full p-6 ${showForm ? "blur-sm pointer-events-none" : ""}`}>
//         {/* Header */}
//         <div className={`flex justify-between items-center mb-8 ${headerBg} p-4 rounded-md`}>
//           <h1 className="text-2xl font-semibold">Appointments</h1>

//           <div className="flex gap-4">
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className="p-2 rounded-full bg-purple-200 hover:bg-purple-300 active:bg-purple-400 transition-colors duration-200"
//             >
//               {darkMode ? (
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-9h-1M4.34 12h-1m15.36 5.36l-.71-.71M6.34 6.34l-.71-.71m12.02 12.02l-.71-.71M6.34 17.66l-.71-.71M12 5a7 7 0 100 14 7 7 0 000-14z" />
//                 </svg>
//               ) : (
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
//                 </svg>
//               )}
//             </button>
//             <button className="p-2 rounded-full bg-purple-200 hover:bg-purple-300 active:bg-purple-400 transition-colors duration-200">
//               <img src="/profile-placeholder.png" alt="Profile" className="w-6 h-6 rounded-full" />
//             </button>
//           </div>
//         </div>

//         {/* Tab Navigation */}
//         <div className="flex gap-4 mb-6">
//           <button className={`${tabActive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>Requests</button>
//           <button className={`${tabInactive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>Accepted</button>
//           <button className={`${tabInactive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>Denied</button>
//         </div>

//         {/* Search and Filter Section */}
//         <div className={`${cardBg} p-4 rounded-lg mb-6`}>
//           <div className="flex flex-wrap gap-4 items-center justify-between">
//             <input type="text" placeholder="Search Appointment" className="pl-10 pr-4 py-2 border rounded-md w-64" />
//             <div className="flex gap-4">
//               <button
//                 onClick={() => setShowForm(true)}
//                 className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-purple-700 active:bg-purple-800 transition-colors duration-200"
//               >
//                 Add Appointment
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Appointments Table */}
//         <div className={`${cardBg} rounded-lg overflow-x-auto`}>
//           <table className="w-full">
//             <thead className={`${tableHeaderBg}`}>
//               <tr>
//                 <th className="px-6 py-3 text-left">Student ID</th>
//                 <th className="px-6 py-3 text-left">Student Name</th>
//                 <th className="px-6 py-3 text-left">Device</th>
//                 <th className="px-6 py-3 text-left">Problem</th>
//                 <th className="px-6 py-3 text-left">Description</th>
//                 <th className="px-6 py-3 text-left">Status</th>
//                 <th className="px-6 py-3 text-left">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr className={`${tableRowBg} border-b`}>
//                 <td className="px-6 py-4">C1230207</td>
//                 <td className="px-6 py-4">Abdullahi Ismail</td>
//                 <td className="px-6 py-4">Laptop</td>
//                 <td className="px-6 py-4">Software</td>
//                 <td className="px-6 py-4">Windows 11 Pro</td>
//                 <td className="px-6 py-4">Pending</td>
//                 <td className="px-6 py-4 flex gap-2">
//                   <button className="px-4 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 active:bg-green-700 transition duration-150">Accept</button>
//                   <button className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 active:bg-red-700 transition duration-150">Deny</button>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Appointment Form Modal */}
//       {showForm && <AppointmentForm onClose={() => setShowForm(false)} />}
//     </div>
//   );
// };

// export default Appointment;


import React, { useState } from "react";
import Sidebar from "./sidebar";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

// AppointmentForm Component
const AppointmentForm = ({ onClose }) => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const statusOptions = ["Pending", "In Progress", "Completed"];

  const onSubmit = (data) => {
    console.log("Form data:", data);
    onClose(); // Close modal
    navigate("/appointments"); // Navigate to appointments page
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg p-8 shadow-lg max-w-2xl w-full relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Register an Appointment
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <input
            type="text"
            placeholder="Student ID"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register("studentId", { required: true })}
          />
          <input
            type="text"
            placeholder="Student Name"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register("studentName", { required: true })}
          />
          <input
            type="text"
            placeholder="Device"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register("device", { required: true })}
          />
          <input
            type="text"
            placeholder="Problem"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register("problem", { required: true })}
          />
          <textarea
            placeholder="Description"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none resize-none"
            rows={4}
            {...register("description", { required: true })}
          />
          <select
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register("status", { required: true })}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full bg-[#7E3AF2] text-white py-2.5 px-4 rounded-md hover:bg-[#6E2AD2] active:bg-purple-800 transition-colors duration-200 mt-4"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

// Main Appointment Page Component
const Appointment = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Conditional classes
  const pageBg = darkMode ? "bg-gray-900 text-white" : "bg-[#F1F1F1] text-black";
  const cardBg = darkMode ? "bg-gray-800 text-white" : "bg-white text-black";
  const headerBg = darkMode ? "bg-gray-800 text-white" : "bg-[#F1F1F1] text-black";
  const tabActive = darkMode ? "bg-purple-700 text-white" : "bg-purple-600 text-white";
  const tabInactive = darkMode ? "bg-gray-700 text-white" : "bg-purple-200 text-black";
  const tableHeaderBg = darkMode ? "bg-gray-700 text-white" : "bg-purple-100 text-black";
  const tableRowBg = darkMode ? "bg-gray-800 text-white border-gray-600" : "bg-white text-black border-gray-200";

  return (
    <div className={`flex relative ${pageBg} min-h-screen`}>
      <Sidebar active="appointments" onNavigate={(to) => console.log("navigate", to)} />

      <div className={`ml-8 w-full p-6 ${showForm ? "blur-sm pointer-events-none" : ""}`}>
        {/* Header */}
        <div className={`flex justify-between items-center mb-8 ${headerBg} p-4 rounded-md`}>
          <h1 className="text-2xl font-semibold">Appointments</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-purple-200 hover:bg-purple-300 active:bg-purple-400 transition-colors duration-200"
            >
              {darkMode ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m8.66-9h-1M4.34 12h-1m15.36 5.36l-.71-.71M6.34 6.34l-.71-.71m12.02 12.02l-.71-.71M6.34 17.66l-.71-.71M12 5a7 7 0 100 14 7 7 0 000-14z"
                  />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
            <button className="p-2 rounded-full bg-purple-200 hover:bg-purple-300 active:bg-purple-400 transition-colors duration-200">
              <img src="/profile-placeholder.png" alt="Profile" className="w-6 h-6 rounded-full" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6">
          <button className={`${tabActive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>
            Requests
          </button>
          <button className={`${tabInactive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>
            Accepted
          </button>
          <button className={`${tabInactive} px-6 py-2 rounded-md hover:opacity-90 active:scale-95 transition duration-150`}>
            Denied
          </button>
        </div>

        {/* Search and Filter Section */}
        <div className={`${cardBg} p-4 rounded-lg mb-6`}>
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <input type="text" placeholder="Search Appointment" className="pl-10 pr-4 py-2 border rounded-md w-64" />
            <div className="flex gap-4">
              <button
                onClick={() => setShowForm(true)}
                className="bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-purple-700 active:bg-purple-800 transition-colors duration-200"
              >
                Add Appointment
              </button>
            </div>
          </div>
        </div>

        {/* Appointments Table */}
        <div className={`${cardBg} rounded-lg overflow-x-auto`}>
          <table className="w-full">
            <thead className={`${tableHeaderBg}`}>
              <tr>
                <th className="px-6 py-3 text-left">Student ID</th>
                <th className="px-6 py-3 text-left">Student Name</th>
                <th className="px-6 py-3 text-left">Device</th>
                <th className="px-6 py-3 text-left">Problem</th>
                <th className="px-6 py-3 text-left">Description</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className={`${tableRowBg} border-b`}>
                <td className="px-6 py-4">C1230207</td>
                <td className="px-6 py-4">Abdullahi Ismail</td>
                <td className="px-6 py-4">Laptop</td>
                <td className="px-6 py-4">Software</td>
                <td className="px-6 py-4">Windows 11 Pro</td>
                <td className="px-6 py-4">Pending</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="px-4 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 active:bg-green-700 transition duration-150">
                    Accept
                  </button>
                  <button className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 active:bg-red-700 transition duration-150">
                    Deny
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Form Modal */}
      {showForm && <AppointmentForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Appointment;
