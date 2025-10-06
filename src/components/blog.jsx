// // 

// import React, { useState } from 'react';
// import { Moon, Sun, Bell, Plus, Upload, X} from 'lucide-react';
// import Sidebar from './sidebar';
// import { Link } from 'react-router-dom';
// const BlogPosts = () => {
//   const [isDark, setIsDark] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     image: null
//   });

//   const themeStyles = {
//     container: {
//       backgroundColor: isDark ? '#1F2937' : '#F5F1FF',
//     },
//     card: {
//       backgroundColor: isDark ? '#374151' : '#FFFFFF',
//       color: isDark ? '#FFFFFF' : '#000000',
//     },
//     input: {
//       backgroundColor: isDark ? '#374151' : '#FFFFFF',
//       color: isDark ? '#FFFFFF' : '#000000',
//     }
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) setFormData({ ...formData, image: file });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     setIsModalOpen(false);
//   };

//   const blogPosts = [
//     { id: 1, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
//     { id: 2, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
//     { id: 3, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
//     { id: 4, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
//     { id: 5, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
//     { id: 6, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' }
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />
      
//       {/* Main content */}
//       <div className={`min-h-screen w-full transition-all duration-300 ${isModalOpen ? 'blur-sm' : ''}`} style={themeStyles.container}>
//         {/* Header */}
//         <div className="h-[72px] px-6 flex items-center justify-between border-b" 
//           style={{ backgroundColor: isDark ? '#374151' : '#FFFFFF' }}>
//           <h1 className="text-xl font-semibold" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Blog Posts</h1>
//           <div className="flex items-center gap-4">
//             <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 rounded-full flex items-center justify-center"
//               style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}>
//               {isDark ? <Sun className="w-5 h-5" style={{ color: '#FFFFFF' }} /> : <Moon className="w-5 h-5" style={{ color: '#000000' }} />}
//             </button>
//             <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}>
//               <Bell className="w-5 h-5" style={{ color: isDark ? '#FFFFFF' : '#000000' }} />
//             </button>
//             <div className="w-10 h-10 rounded-full overflow-hidden">
//               <img src="/profile-placeholder.jpg" alt="Profile" className="w-full h-full object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6">
//           <div className="flex justify-end mb-6">
//             <button onClick={() => setIsModalOpen(true)} className="bg-[#6A37E3] text-white px-4 py-2 rounded-lg flex items-center gap-2">
//               <Plus className="w-5 h-5" /> New Post
//             </button>
//           </div>

//           {/* Blog Posts Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {blogPosts.map(post => (
//               <div key={post.id} className="rounded-xl overflow-hidden" style={themeStyles.card}>
//                 <div className="aspect-video relative">
//                   <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
//                 </div>
//                 <div className="p-4">
//                   <div className="flex justify-between items-center mb-3">
//                     <span className="bg-[#6A37E3] text-white px-3 py-1 rounded-full text-sm">{post.category}</span>
//                     <span className="text-sm opacity-70" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>{post.date}</span>
//                   </div>
//                   <h3 className="text-lg font-semibold mb-4" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>{post.title}</h3>
//                   <div className="flex items-center gap-2">
//                     <div className="w-8 h-8 rounded-full overflow-hidden">
//                       <img src="/author-placeholder.jpg" alt={post.author} className="w-full h-full object-cover" />
//                     </div>
//                     <span className="text-sm" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Author: {post.author}</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Add New Post Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
//           <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>
//           <div className="relative pointer-events-auto w-[600px] h-[650px] mt-10  shadow-black bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg" style={themeStyles.card}>
//             <button onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 text-gray-500 hover:text-gray-700">
//               <X className="w-5 h-5" />
//             </button>
//             <h2 className="text-xl font-semibold mb-6 text-center" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Add New Post</h2>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="flex flex-col items-center gap-3">
//                 <div className="w-48 h-48 rounded-lg border-2 border-dashed border-[#6A37E3] flex items-center justify-center overflow-hidden" style={{ backgroundColor: isDark ? '#374151' : '#F5F1FF' }}>
//                   {formData.image ? <img src={URL.createObjectURL(formData.image)} alt="Preview" className="w-full h-full object-cover" /> :
//                     <div className="text-center">
//                       <Upload className="w-8 h-8 mx-auto mb-2 text-[#6A37E3]" />
//                       <span className="text-sm text-[#6A37E3]">Upload Photo</span>
//                     </div>
//                   }
//                 </div>
//                 <input type="file" accept="image/*" className="hidden" id="image-upload" onChange={handleImageUpload} />
//                 <button type="button" onClick={() => document.getElementById('image-upload').click()} className="bg-[#F5F1FF] text-[#6A37E3] px-4 py-2 rounded-lg text-sm">Upload Photo</button>
//               </div>
//               <input type="text" placeholder="Post Title" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]" style={themeStyles.input} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
//               <textarea placeholder="Post Description" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3] h-32 resize-none" style={themeStyles.input} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
//               <div className="flex justify-center pt-4">
//                <Link to={"/blogs"}><button type="submit" className="bg-[#6A37E3] text-white px-8 py-2 rounded-lg hover:bg-[#5925d1]">Add Post</button></Link> 
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default BlogPosts;


import React, { useState } from 'react';
import { Moon, Sun, Bell, Plus, Upload, X } from 'lucide-react';
import Sidebar from './sidebar';
import { useNavigate } from 'react-router-dom';

const BlogPosts = () => {
  const [isDark, setIsDark] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null
  });

  const navigate = useNavigate(); // added for navigation

  const themeStyles = {
    container: {
      backgroundColor: isDark ? '#1F2937' : '#F5F1FF',
    },
    card: {
      backgroundColor: isDark ? '#374151' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
    },
    input: {
      backgroundColor: isDark ? '#374151' : '#FFFFFF',
      color: isDark ? '#FFFFFF' : '#000000',
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFormData({ ...formData, image: file });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setIsModalOpen(false); // close modal
    navigate('/blogs'); // navigate to blog posts page
  };

  const blogPosts = [
    { id: 1, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
    { id: 2, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
    { id: 3, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
    { id: 4, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
    { id: 5, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' },
    { id: 6, title: 'How To Install Windows 11 On Your Laptop ?', category: 'Software', date: '12/07/2025', author: 'Abdullahi Ismail', image: '/blog-placeholder.jpg' }
  ];

  return (
    <div className="flex">
      <Sidebar />

      {/* Main content */}
      <div className={`min-h-screen w-full transition-all duration-300 ${isModalOpen ? 'blur-sm' : ''}`} style={themeStyles.container}>
        {/* Header */}
        <div className="h-[72px] px-6 flex items-center justify-between border-b" 
          style={{ backgroundColor: isDark ? '#374151' : '#FFFFFF' }}>
          <h1 className="text-xl font-semibold" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Blog Posts</h1>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}>
              {isDark ? <Sun className="w-5 h-5" style={{ color: '#FFFFFF' }} /> : <Moon className="w-5 h-5" style={{ color: '#000000' }} />}
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: isDark ? '#4B5563' : '#F3F4F6' }}>
              <Bell className="w-5 h-5" style={{ color: isDark ? '#FFFFFF' : '#000000' }} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img src="/profile-placeholder.jpg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex justify-end mb-6">
            <button onClick={() => setIsModalOpen(true)} className="bg-[#6A37E3] text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus className="w-5 h-5" /> New Post
            </button>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map(post => (
              <div key={post.id} className="rounded-xl overflow-hidden" style={themeStyles.card}>
                <div className="aspect-video relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="bg-[#6A37E3] text-white px-3 py-1 rounded-full text-sm">{post.category}</span>
                    <span className="text-sm opacity-70" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>{post.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-4" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>{post.title}</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <img src="/author-placeholder.jpg" alt={post.author} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-sm" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Author: {post.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add New Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative pointer-events-auto w-[600px] h-[650px] mt-10  shadow-black bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg" style={themeStyles.card}>
            <button onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold mb-6 text-center" style={{ color: isDark ? '#FFFFFF' : '#000000' }}>Add New Post</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center gap-3">
                <div className="w-48 h-48 rounded-lg border-2 border-dashed border-[#6A37E3] flex items-center justify-center overflow-hidden" style={{ backgroundColor: isDark ? '#374151' : '#F5F1FF' }}>
                  {formData.image ? <img src={URL.createObjectURL(formData.image)} alt="Preview" className="w-full h-full object-cover" /> :
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-[#6A37E3]" />
                      <span className="text-sm text-[#6A37E3]">Upload Photo</span>
                    </div>
                  }
                </div>
                <input type="file" accept="image/*" className="hidden" id="image-upload" onChange={handleImageUpload} />
                <button type="button" onClick={() => document.getElementById('image-upload').click()} className="bg-[#F5F1FF] text-[#6A37E3] px-4 py-2 rounded-lg text-sm">Upload Photo</button>
              </div>
              <input type="text" placeholder="Post Title" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3]" style={themeStyles.input} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              <textarea placeholder="Post Description" className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-[#6A37E3] h-32 resize-none" style={themeStyles.input} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              <div className="flex justify-center pt-4">
                <button type="submit" className="bg-[#6A37E3] text-white px-8 py-2 rounded-lg hover:bg-[#5925d1]">Add Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPosts;
