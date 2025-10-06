



import React, { useState } from 'react';
import { X, Upload, Moon, Sun, Bell } from 'lucide-react';
import Sidebar from './sidebar';
import { Link } from 'react-router';

const AddNewStaff = () => {
  const [isDark, setIsDark] = useState(false); // Dark mode state
  const [isModalOpen, setIsModalOpen] = useState(true); // Show modal by default
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    position: '',
    staffRole: '',
    photo: null
  });

  const themeStyles = {
    container: { backgroundColor: isDark ? '#1F2937' : '#F5F1FF' },
    modal: { backgroundColor: isDark ? '#374151' : '#FFFFFF', color: isDark ? '#FFFFFF' : '#000000' },
    input: {
      backgroundColor: isDark ? '#4B5563' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
      borderColor: isDark ? '#6B7280' : '#E5E7EB'
    },
    text: { color: isDark ? '#FFFFFF' : '#000000' }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setIsModalOpen(false); // Close modal on submit
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="h-screen w-full" style={themeStyles.container}>
        {/* Header */}
        <div
          className="h-[72px] px-6 flex items-center justify-between border-b"
          style={{ borderColor: isDark ? '#374151' : '#E5E7EB' }}
        >
          <h1 className="text-xl font-semibold" style={themeStyles.text}>Solutions</h1>
          <div className="flex items-center gap-4">
            {/* Dark/Light toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
            >
              {isDark ? <Sun className="w-5 h-5" style={themeStyles.text} /> : <Moon className="w-5 h-5" style={themeStyles.text} />}
            </button>

            <button
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#374151' : '#F3F4F6' }}
            >
              <Bell className="w-5 h-5" style={themeStyles.text} />
            </button>

            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src="/profile-placeholder.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div
              className="relative w-[800px] h-[640px] mt-20 rounded-2xl p-8 shadow-lg"
              style={themeStyles.modal}
            >
              {/* Close button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 text-red-500 hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-semibold mb-8 text-center">Register New Staff</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Photo Upload */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-24 h-24 rounded-full border-2 border-[#6A37E3] flex items-center justify-center overflow-hidden">
                    {formData.photo ? (
                      <img src={URL.createObjectURL(formData.photo)} alt="Staff" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#F5F1FF] flex items-center justify-center">
                        <Upload className="w-8 h-8 text-[#6A37E3]" />
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="bg-[#F5F1FF] text-[#6A37E3] px-4 py-1 rounded-md text-sm"
                    onClick={() => document.getElementById('photo-upload').click()}
                  >
                    Upload Photo
                  </button>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })}
                  />
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Enter Full Name"
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                    style={themeStyles.input}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                    style={themeStyles.input}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <input
                    type="tel"
                    placeholder="Enter Phone Number"
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                    style={themeStyles.input}
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Position/Title"
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]"
                    style={themeStyles.input}
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  />
                  <select
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3] appearance-none"
                    style={themeStyles.input}
                    value={formData.staffRole}
                    onChange={(e) => setFormData({ ...formData, staffRole: e.target.value })}
                  >
                    <option value="">Staff Role</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-1">
               <Link to={"/staff/list"}>   <button
                    type="submit"
                    className="bg-[#6A37E3] text-white px-8 py-2 rounded-lg hover:bg-[#5925d1]"
                  >
                    Add Staff
                  </button></Link>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddNewStaff;
