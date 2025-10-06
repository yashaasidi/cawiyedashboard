// import React, { useState } from 'react';
// import { Moon, Sun, Bell, Plus } from 'lucide-react';
// import Sidebar from './sidebar';
// import { Link } from 'react-router-dom';

// const Solutions = () => {
//   const [isDark, setIsDark] = useState(false);

//   const themeStyles = {
//     container: {
//       backgroundColor: isDark ? '#1F2937' : '#F5F1FF',
//     },
//     header: {
//       backgroundColor: isDark ? '#374151' : '#FFFFFF',
//       color: isDark ? '#FFFFFF' : '#000000',
//     },
//     card: {
//       backgroundColor: isDark ? '#374151' : '#FFFFFF',
//       color: isDark ? '#FFFFFF' : '#000000',
//     },
//     text: {
//       color: isDark ? '#FFFFFF' : '#000000',
//     },
//     button: {
//       backgroundColor: isDark ? '#4B5563' : '#F3F4F6',
//     }
//   };

//   const solutions = [
//     {
//       id: 1,
//       title: "Windows 11 Installation",
//       description: "It feels great to conquer a tricky tech problem, and I recently had a particularly satisfying win with a Windows 11 performance issue that was really baffling the user."
//     },
//     {
//       id: 2,
//       title: "LCD Replacement",
//       description: "It feels great to conquer a tricky tech problem, and I recently had a particularly satisfying win with a Windows 11 performance issue that was really baffling the user."
//     },
//     {
//       id: 3,
//       title: "Software Installations",
//       description: "It feels great to conquer a tricky tech problem, and I recently had a particularly satisfying win with a Windows 11 performance issue that was really baffling the user."
//     }
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="min-h-screen w-full" style={themeStyles.container}>
//         {/* Header */}
//         <div className="h-[72px] px-6 flex items-center justify-between border-b" 
//           style={themeStyles.header}>
//           <h1 className="text-xl font-semibold" style={themeStyles.text}>Solutions</h1>
//           <div className="flex items-center gap-4">
//             <button 
//               onClick={() => setIsDark(!isDark)}
//               className="w-10 h-10 rounded-full flex items-center justify-center"
//               style={themeStyles.button}
//             >
//               {isDark ? (
//                 <Sun className="w-5 h-5" style={themeStyles.text} />
//               ) : (
//                 <Moon className="w-5 h-5" style={themeStyles.text} />
//               )}
//             </button>
//             <button 
//               className="w-10 h-10 rounded-full flex items-center justify-center"
//               style={themeStyles.button}
//             >
//               <Bell className="w-5 h-5" style={themeStyles.text} />
//             </button>
//             <div className="w-10 h-10 rounded-full overflow-hidden">
//               <img 
//                 src="/profile-placeholder.jpg" 
//                 alt="Profile" 
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           <div className="flex justify-end mb-6">
//           <Link to={"/add/solution"}>  <button className="bg-[#6A37E3] text-white px-4 py-2 rounded-lg flex items-center gap-2">
//               <Plus className="w-5 h-5" />
//               Add New
//             </button>
//             </Link>
//           </div>

//           <div className="space-y-4">
//             {solutions.map((solution) => (
//               <div 
//                 key={solution.id} 
//                 className="rounded-xl p-6"
//                 style={themeStyles.card}
//               >
//                 <h2 className="text-lg font-semibold mb-2" style={themeStyles.text}>
//                   {solution.title}
//                 </h2>
//                 <p className="text-sm mb-4 opacity-80" style={themeStyles.text}>
//                   {solution.description}
//                 </p>
//                 <div className="flex gap-2">
//                   <button className="bg-[#6A37E3] text-white px-6 py-2 rounded-lg">
//                     Edit
//                   </button>
//                   <button className="bg-red-500 text-white px-6 py-2 rounded-lg">
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Solutions;

import React, { useState } from 'react';
import { Moon, Sun, Bell, Plus, X } from 'lucide-react';
import Sidebar from './sidebar';
import { Link } from 'react-router-dom';


const Solutions = () => {
  const [isDark, setIsDark] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState(null);

  const themeStyles = {
    container: { backgroundColor: isDark ? '#1F2937' : '#F5F1FF' },
    header: { backgroundColor: isDark ? '#374151' : '#FFFFFF', color: isDark ? '#FFFFFF' : '#000000' },
    card: { backgroundColor: isDark ? '#374151' : '#FFFFFF', color: isDark ? '#FFFFFF' : '#000000' },
    text: { color: isDark ? '#FFFFFF' : '#000000' },
    button: { backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }
  };

  const [solutions, setSolutions] = useState([
    { id: 1, title: "Windows 11 Installation", description: "Windows 11 issue description" },
    { id: 2, title: "LCD Replacement", description: "LCD replacement description" },
    { id: 3, title: "Software Installations", description: "Software install description" }
  ]);

  const [formData, setFormData] = useState({ title: '', description: '' });

  const openEditModal = (solution) => {
    setSelectedSolution(solution);
    setFormData({ title: solution.title, description: solution.description });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    // Update solution in state
    setSolutions(solutions.map(sol => sol.id === selectedSolution.id ? { ...selectedSolution, ...formData } : sol));
    setIsEditModalOpen(false);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className={`min-h-screen w-full transition-all duration-300 ${isEditModalOpen ? 'blur-sm' : ''}`} style={themeStyles.container}>
        {/* Header */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b" style={themeStyles.header}>
          <h1 className="text-xl font-semibold" style={themeStyles.text}>Solutions</h1>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 rounded-full flex items-center justify-center" style={themeStyles.button}>
              {isDark ? <Sun className="w-5 h-5" style={themeStyles.text} /> : <Moon className="w-5 h-5" style={themeStyles.text} />}
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center" style={themeStyles.button}>
              <Bell className="w-5 h-5" style={themeStyles.text} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src="/profile-placeholder.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-end mb-6">
         <Link to={"/add/solution"}>  <button className="bg-[#6A37E3] text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New
            </button> </Link> 
          </div>

          <div className="space-y-4">
            {solutions.map(sol => (
              <div key={sol.id} className="rounded-xl p-6" style={themeStyles.card}>
                <h2 className="text-lg font-semibold mb-2" style={themeStyles.text}>{sol.title}</h2>
                <p className="text-sm mb-4 opacity-80" style={themeStyles.text}>{sol.description}</p>
                <div className="flex gap-2">
                  <button className="bg-[#6A37E3] text-white px-6 py-2 rounded-lg" onClick={() => openEditModal(sol)}>Edit</button>
                  <button className="bg-red-500 text-white px-6 py-2 rounded-lg">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-black opacity-30" onClick={() => setIsEditModalOpen(false)}></div>
          <div className="relative w-[600px] h-[500px] rounded-2xl p-8 bg-white shadow-lg">
            <button onClick={() => setIsEditModalOpen(false)} className="absolute right-4 top-4">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold mb-6 text-center">Edit Solution</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Solution Title"
                className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
              <textarea
                placeholder="Description"
                className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3] h-32 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
              <div className="flex justify-center pt-4">
                <button type="submit" className="bg-[#6A37E3] text-white px-8 py-2 rounded-lg hover:bg-[#5925d1]">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Solutions;
