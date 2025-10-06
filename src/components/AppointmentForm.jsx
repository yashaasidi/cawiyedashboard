// import { useForm } from 'react-hook-form';
// import React from 'react';

// const AppointmentForm = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const statusOptions = [
//     'Pending',
//     'In Progress',
//     'Completed'
//   ];

//   const onSubmit = (data) => {
//     console.log('Form data:', data);
//   };

//   return (
//     <div className="bg-white rounded-lg p-8 shadow-sm max-w-2xl mx-auto">
//       <h2 className="text-2xl font-semibold mb-8 text-center">Register an Appointment</h2>
      
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//         <div>
//           <input
//             type="text"
//             placeholder="Student ID"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('studentId', { required: true })}
//           />
//         </div>

//         <div>
//           <input
//             type="text"
//             placeholder="Student Name"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('studentName', { required: true })}
//           />
//         </div>

//         <div>
//           <input
//             type="text"
//             placeholder="Device"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('device', { required: true })}
//           />
//         </div>

//         <div>
//           <input
//             type="text"
//             placeholder="Problem"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('problem', { required: true })}
//           />
//         </div>

//         <div>
//           <textarea
//             placeholder="Description"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none resize-none"
//             rows={4}
//             {...register('description', { required: true })}
//           />
//         </div>

//         <div>
//           <input
//             type="text"
//             placeholder="Status"
//             className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
//             {...register('status', { required: true })}
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-[#7E3AF2] text-white py-2.5 px-4 rounded-md hover:bg-[#6E2AD2] transition-colors duration-200 mt-4"
//         >
//           Register
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AppointmentForm;



import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const AppointmentForm = ({ onClose }) => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate(); // ✅ initialize navigation
  const statusOptions = ['Pending', 'In Progress', 'Completed'];

  const onSubmit = (data) => {
    console.log('Form data:', data);
    onClose(); // close modal
    navigate("/appointments"); // ✅ navigate after submit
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
        <h2 className="text-2xl font-semibold mb-6 text-center">Register an Appointment</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <input
            type="text"
            placeholder="Student ID"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register('studentId', { required: true })}
          />
          <input
            type="text"
            placeholder="Student Name"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register('studentName', { required: true })}
          />
          <input
            type="text"
            placeholder="Device"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register('device', { required: true })}
          />
          <input
            type="text"
            placeholder="Problem"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register('problem', { required: true })}
          />
          <textarea
            placeholder="Description"
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none resize-none"
            rows={4}
            {...register('description', { required: true })}
          />
          <select
            className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none"
            {...register('status', { required: true })}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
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

export default AppointmentForm;
