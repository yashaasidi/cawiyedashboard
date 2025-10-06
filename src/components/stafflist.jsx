

import React, { useState } from 'react';
import { Plus, Bell, Moon, Sun } from 'lucide-react';
import Sidebar from './sidebar';
import { Link } from "react-router-dom";


const StaffList = () => {
  const [isDark, setIsDark] = useState(false);

  const themeStyles = {
    container: {
      backgroundColor: isDark ? '#1F2937' : '#F5F1FF',
    },
    text: {
      color: isDark ? '#FFFFFF' : '#000000',
    },
    card: {
      backgroundColor: isDark ? '#374151' : '#FFFFFF',
    },
    button: {
      backgroundColor: isDark ? '#374151' : '#F5F1FF',
    },
    tableRow: {
      borderColor: isDark ? '#4B5563' : '#E5E7EB',
    }
  };

  const staffMembers = [
    {
      id: 1,
      fullName: "Faraska Madow",
      email: "faraskamadow@gmail.com",
      phoneNo: "+252619480686",
      position: "Web Developer",
      status: "Active Staff",
      avatar: "/path-to-avatar.jpg"
    },
  ];

  return (
    <div className='flex'>
      <Sidebar />
      <div className="min-h-screen p-6 w-full" style={themeStyles.container}>
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-semibold" style={themeStyles.text}>
            Staff List
          </h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full"
              style={themeStyles.button}
            >
              {isDark ? (
                <Sun className="w-5 h-5" style={themeStyles.text} />
              ) : (
                <Moon className="w-5 h-5" style={themeStyles.text} />
              )}
            </button>
            <button 
              className="p-2 rounded-full"
              style={themeStyles.button}
            >
              <Bell className="w-5 h-5" style={themeStyles.text} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-200">
              {/* Profile picture placeholder */}
            </div>
          </div>
        </div>

        {/* New Staff Button */}
        <div className="flex justify-end mb-6">
        <Link to={"/newstaff"}> <button className="bg-[#6A37E3] text-white px-4 py-2 rounded-lg flex items-center gap-2">
            <Plus className="w-5 h-5" />
            New Staff
          </button>
          </Link> 
        </div>

        {/* Staff Table */}
        <div className="rounded-xl overflow-hidden" style={themeStyles.card}>
          <table className="w-full">
            <thead className="bg-[#6A37E3] text-white">
              <tr>
                <th className="py-4 px-6 text-left">ID</th>
                <th className="py-4 px-6 text-left">Full Name</th>
                <th className="py-4 px-6 text-left">Email</th>
                <th className="py-4 px-6 text-left">Phone No.</th>
                <th className="py-4 px-6 text-left">Position</th>
                <th className="py-4 px-6 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {staffMembers.map((staff) => (
                <tr 
                  key={staff.id} 
                  className="border-b" 
                  style={{
                    ...themeStyles.tableRow,
                    ...themeStyles.text
                  }}
                >
                  <td className="py-4 px-6">{staff.id}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                        <img src={staff.avatar} alt={staff.fullName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium">{staff.fullName}</div>
                        <div className="text-sm text-green-500">{staff.status}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">{staff.email}</td>
                  <td className="py-4 px-6">{staff.phoneNo}</td>
                  <td className="py-4 px-6">{staff.position}</td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button className="px-4 py-1 bg-[#6A37E3] text-white rounded-md hover:bg-[#5925d1]">
                        Update
                      </button>
                      <button className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffList;