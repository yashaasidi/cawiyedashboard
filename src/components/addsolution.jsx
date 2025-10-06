import React, { useState } from 'react';
import { Moon, Sun, Bell } from 'lucide-react';
import Sidebar from './sidebar';
import { Link } from 'react-router-dom';

const AddSolution = () => {
  const [isDark, setIsDark] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const themeStyles = {
    container: {
      backgroundColor: isDark ? '#1F2937' : '#F5F1FF',
    },
    header: {
      backgroundColor: isDark ? '#374151' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
    },
    form: {
      backgroundColor: isDark ? '#374151' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
    },
    input: {
      backgroundColor: isDark ? '#4B5563' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
      borderColor: isDark ? '#6B7280' : '#E5E7EB',
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="min-h-screen w-full" style={themeStyles.container}>
        {/* Header */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b" 
          style={themeStyles.header}>
          <h1 className="text-xl font-semibold" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>
            Solutions
          </h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}
            >
              {isDark ? (
                <Sun className="w-5 h-5" style={{ color: '#FFFFFF' }} />
              ) : (
                <Moon className="w-5 h-5" style={{ color: '#000000' }} />
              )}
            </button>
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}
            >
              <Bell className="w-5 h-5" style={{ color: isDark ? '#FFFFFF' : '#000000' }} />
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
        

        {/* Form Container */}
        <div className="max-w-4xl mx-auto p-6">
          <div 
            className="bg-white rounded-xl p-8 mt-20 shadow-lg"
            style={themeStyles.form}
          >
            <h2 className="text-2xl font-semibold mb-8 text-center" 
              style={{ color: isDark ? '#FFFFFF' : '#000000' }}>
              Add New Solution Document
            </h2>

            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Solution Name"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                  style={themeStyles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <textarea
                  placeholder="Description"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3] h-48 resize-none"
                  style={themeStyles.input}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="flex justify-center pt-4">
            <Link to={"/solutions"}>   <button
                  type="submit"
                  className="bg-[#6A37E3] text-white px-8 py-2.5 rounded-lg hover:bg-[#5925d1] transition-colors"
                >
                  Add Document
                </button>
                </Link> 
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSolution;
