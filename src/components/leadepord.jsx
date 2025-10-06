

// // import React, { useState } from 'react';
// // import { Star, Moon, Sun, Bell } from 'lucide-react';
// // import Sidebar from './sidebar';

// // const Leaderboard = () => {
// //   const [isDark, setIsDark] = useState(false);

// //   const leaderboardData = [
// //     { id: 1, name: 'Faraska Madow', position: 'The Best Staff This Month', rating: 5, rank: '1st', image: '/path/to/staff-image.jpg', isTopPerformer: true },
// //     { id: 2, name: 'Faraska Madow', position: 'Competitor', rating: 4, rank: '2nd', image: '/path/to/staff-image.jpg' },
// //     { id: 3, name: 'Faraska Madow', position: 'Competitor', rating: 3, rank: '3rd', image: '/path/to/staff-image.jpg' },
// //     { id: 4, name: 'Faraska Madow', position: 'Competitor', rating: 2, rank: '4th', image: '/path/to/staff-image.jpg' },
// //     { id: 5, name: 'Faraska Madow', position: 'Competitor', rating: 1, rank: '5th', image: '/path/to/staff-image.jpg' },
// //   ];

// //   // Inline theme styles for dark/light mode
// //   const themeStyles = {
// //     container: { backgroundColor: isDark ? '#1F2937' : '#F5F1FF' },
// //     header: { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#E5E7EB', color: isDark ? '#FFFFFF' : '#000000' },
// //     card: (top) => ({ backgroundColor: top ? '#6A37E3' : isDark ? '#4B5563' : '#FFFFFF', color: top ? '#FFFFFF' : isDark ? '#FFFFFF' : '#000000' }),
// //     text: { color: isDark ? '#FFFFFF' : '#000000' },
// //     star: (active) => ({ color: active ? '#FBBF24' : isDark ? '#9CA3AF' : '#D1D5DB' }),
// //   };

// //   return (
// //     <div className="flex">
// //       <Sidebar />
// //       <div className="min-h-screen w-full" style={themeStyles.container}>
// //         {/* Header */}
// //         <div
// //           className="h-[72px] px-6 flex items-center justify-between border-b"
// //           style={themeStyles.header}
// //         >
// //           <h1 className="text-xl font-semibold" style={themeStyles.text}>
// //             Leaderboard
// //           </h1>
// //           <div className="flex items-center gap-4">
// //             {/* Dark/Light Toggle */}
// //             <button
// //               onClick={() => setIsDark(!isDark)}
// //               className="w-10 h-10 rounded-full flex items-center justify-center"
// //               style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
// //             >
// //               {isDark ? (
// //                 <Sun className="w-5 h-5" style={themeStyles.text} />
// //               ) : (
// //                 <Moon className="w-5 h-5" style={themeStyles.text} />
// //               )}
// //             </button>

// //             <button
// //               className="w-10 h-10 rounded-full flex items-center justify-center"
// //               style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
// //             >
// //               <Bell className="w-5 h-5" style={themeStyles.text} />
// //             </button>

// //             <div className="w-10 h-10 rounded-full overflow-hidden">
// //               <img
// //                 src="/profile-placeholder.jpg"
// //                 alt="Profile"
// //                 className="w-full h-full object-cover"
// //               />
// //             </div>
// //           </div>
// //         </div>

// //         {/* Leaderboard Content */}
// //         <div className="p-6 space-y-4">
// //           {leaderboardData.map((staff) => (
// //             <div
// //               key={staff.id}
// //               className="relative rounded-xl p-4 flex items-center justify-between"
// //               style={themeStyles.card(staff.isTopPerformer)}
// //             >
// //               <div className="flex items-center gap-4">
// //                 <img
// //                   src={staff.image}
// //                   alt={staff.name}
// //                   className="w-16 h-16 rounded-full object-cover"
// //                 />
// //                 <div>
// //                   <h3
// //                     className="text-lg font-semibold"
// //                     style={{ color: themeStyles.card(staff.isTopPerformer).color }}
// //                   >
// //                     {staff.name}
// //                   </h3>
// //                   <p
// //                     className="text-sm"
// //                     style={{
// //                       color: staff.isTopPerformer
// //                         ? 'rgba(255,255,255,0.8)'
// //                         : themeStyles.text.color,
// //                     }}
// //                   >
// //                     {staff.position}
// //                   </p>
// //                   <div className="flex gap-1 mt-1">
// //                     {[...Array(5)].map((_, index) => (
// //                       <Star key={index} style={themeStyles.star(index < staff.rating)} />
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //               <span
// //                 className="text-4xl font-bold"
// //                 style={{ color: themeStyles.card(staff.isTopPerformer).color }}
// //               >
// //                 {staff.rank}
// //               </span>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Leaderboard;


// import React, { useState } from 'react';
// import { Star, Moon, Sun, Bell } from 'lucide-react';
// import Sidebar from './sidebar';

// const Leaderboard = () => {
//   const [isDark, setIsDark] = useState(false);

//   const leaderboardData = [
//     { id: 1, name: 'Faraska Madow', position: 'The Best Staff This Month', rating: 5, rank: '1st', image: '/path/to/staff-image.jpg', isTopPerformer: true },
//     { id: 2, name: 'Faraska Madow', position: 'Competitor', rating: 4, rank: '2nd', image: '/path/to/staff-image.jpg' },
//     { id: 3, name: 'Faraska Madow', position: 'Competitor', rating: 3, rank: '3rd', image: '/path/to/staff-image.jpg' },
//     { id: 4, name: 'Faraska Madow', position: 'Competitor', rating: 2, rank: '4th', image: '/path/to/staff-image.jpg' },
//     { id: 5, name: 'Faraska Madow', position: 'Competitor', rating: 1, rank: '5th', image: '/path/to/staff-image.jpg' },
//   ];

//   // Inline theme styles for dark/light mode
//   const themeStyles = {
//     container: { backgroundColor: isDark ? '#1F2937' : '#F5F1FF' },
//     header: { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#E5E7EB', color: isDark ? '#FFFFFF' : '#000000' },
//     card: (top) => ({ backgroundColor: top ? '#6A37E3' : isDark ? '#4B5563' : '#FFFFFF', color: top ? '#FFFFFF' : isDark ? '#FFFFFF' : '#000000' }),
//     text: { color: isDark ? '#FFFFFF' : '#000000' },
//     star: (active) => ({ color: active ? '#FBBF24' : isDark ? '#9CA3AF' : '#D1D5DB' }),
//   };

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="min-h-screen w-full" style={themeStyles.container}>
//         {/* Header */}
//         <div
//           className="h-[72px] px-6 flex items-center justify-between border-b"
//           style={themeStyles.header}
//         >
//           <h1 className="text-xl font-semibold" style={themeStyles.text}>
//             Leaderboard
//           </h1>
//           <div className="flex items-center gap-4">
//             {/* Dark/Light Toggle */}
//             <button
//               onClick={() => setIsDark(!isDark)}
//               className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
//               style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
//             >
//               {isDark ? (
//                 <Sun className="w-5 h-5" style={themeStyles.text} />
//               ) : (
//                 <Moon className="w-5 h-5" style={themeStyles.text} />
//               )}
//             </button>

//             <button
//               className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
//               style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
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

//         {/* Leaderboard Content */}
//         <div className="p-6 space-y-4">
//           {leaderboardData.map((staff) => (
//             <div
//               key={staff.id}
//               className={`relative rounded-xl p-4 flex items-center justify-between cursor-pointer transition-transform duration-200
//                 hover:scale-[1.02] hover:shadow-lg
//                 ${!staff.isTopPerformer ? 'hover:bg-gray-200 dark:hover:bg-gray-700' : ''}`}
//               style={themeStyles.card(staff.isTopPerformer)}
//             >
//               <div className="flex items-center gap-4">
//                 <img
//                   src={staff.image}
//                   alt={staff.name}
//                   className="w-16 h-16 rounded-full object-cover"
//                 />
//                 <div>
//                   <h3
//                     className="text-lg font-semibold"
//                     style={{ color: themeStyles.card(staff.isTopPerformer).color }}
//                   >
//                     {staff.name}
//                   </h3>
//                   <p
//                     className="text-sm"
//                     style={{
//                       color: staff.isTopPerformer
//                         ? 'rgba(255,255,255,0.8)'
//                         : themeStyles.text.color,
//                     }}
//                   >
//                     {staff.position}
//                   </p>
//                   <div className="flex gap-1 mt-1">
//                     {[...Array(5)].map((_, index) => (
//                       <Star key={index} style={themeStyles.star(index < staff.rating)} />
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               <span
//                 className="text-4xl font-bold"
//                 style={{ color: themeStyles.card(staff.isTopPerformer).color }}
//               >
//                 {staff.rank}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Leaderboard;

import React, { useState } from 'react';
import { Star, Moon, Sun, Bell, Info } from 'lucide-react';
import Sidebar from './sidebar';

const Leaderboard = () => {
  const [isDark, setIsDark] = useState(false);

  const leaderboardData = [
    { id: 1, name: 'Faraska Madow', position: 'The Best Staff This Month', rating: 5, rank: '1st', image: '/path/to/staff-image.jpg', isTopPerformer: true },
    { id: 2, name: 'Faraska Madow', position: 'Competitor', rating: 4, rank: '2nd', image: '/path/to/staff-image.jpg' },
    { id: 3, name: 'Faraska Madow', position: 'Competitor', rating: 3, rank: '3rd', image: '/path/to/staff-image.jpg' },
    { id: 4, name: 'Faraska Madow', position: 'Competitor', rating: 2, rank: '4th', image: '/path/to/staff-image.jpg' },
    { id: 5, name: 'Faraska Madow', position: 'Competitor', rating: 1, rank: '5th', image: '/path/to/staff-image.jpg' },
  ];

  const themeStyles = {
    container: { backgroundColor: isDark ? '#1F2937' : '#F5F1FF' },
    header: { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#E5E7EB', color: isDark ? '#FFFFFF' : '#000000' },
    card: (top) => ({ backgroundColor: top ? '#6A37E3' : isDark ? '#4B5563' : '#FFFFFF', color: top ? '#FFFFFF' : isDark ? '#FFFFFF' : '#000000' }),
    text: { color: isDark ? '#FFFFFF' : '#000000' },
    star: (active) => ({ color: active ? '#FBBF24' : isDark ? '#9CA3AF' : '#D1D5DB' }),
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen w-full" style={themeStyles.container}>
        {/* Header */}
        <div
          className="h-[72px] px-6 flex items-center justify-between border-b"
          style={themeStyles.header}
        >
          <h1 className="text-xl font-semibold" style={themeStyles.text}>
            Leaderboard
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
            >
              {isDark ? (
                <Sun className="w-5 h-5" style={themeStyles.text} />
              ) : (
                <Moon className="w-5 h-5" style={themeStyles.text} />
              )}
            </button>

            <button
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
            >
              <Bell className="w-5 h-5" style={themeStyles.text} />
            </button>

            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img
                src="/profile-placeholder.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Leaderboard Content */}
        <div className="p-6 space-y-4">
          {leaderboardData.map((staff) => (
            <div
              key={staff.id}
              className="relative rounded-xl p-4 flex items-center justify-between"
              style={themeStyles.card(staff.isTopPerformer)}
            >
              <div className="flex items-center gap-4">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3
                    className="text-lg font-semibold flex items-center gap-1"
                    style={{ color: themeStyles.card(staff.isTopPerformer).color }}
                  >
                    {staff.name}
                    <Info className="w-4 h-4" style={{ color: themeStyles.card(staff.isTopPerformer).color }} />
                  </h3>
                  <p
                    className="text-sm flex items-center gap-1"
                    style={{
                      color: staff.isTopPerformer
                        ? 'rgba(255,255,255,0.8)'
                        : themeStyles.text.color,
                    }}
                  >
                    {staff.position}
                    <Info className="w-4 h-4" style={{ color: staff.isTopPerformer ? 'rgba(255,255,255,0.6)' : '#6B7280' }} />
                  </p>
                  <div className="flex gap-1 mt-1 items-center">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} style={themeStyles.star(index < staff.rating)} />
                    ))}
                    <Info className="w-4 h-4" style={{ color: '#9CA3AF' }} />
                  </div>
                </div>
              </div>
              <span
                className="text-4xl font-bold"
                style={{ color: themeStyles.card(staff.isTopPerformer).color }}
              >
                {staff.rank}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
