// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiArrowLeft } from 'react-icons/fi';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import instance from './api';

// const Signup = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('User');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSignupSuccess = () => {
//     toast.success('Account created successfully');
//   };

//   const handleSignupError = (message) => {
//     toast.error(`Failed to create account: ${message}`);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await instance.post('/api/v1/signup', {
//         name,
//         email,
//         password,
//         role,
//       });
//       console.log(response);

//       if (response.data.success) {
//         handleSignupSuccess();
//         navigate('/login');
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       const errorMessage = error.response?.data?.message || 'Failed to create account, please try again';
//       setError(errorMessage);
//       handleSignupError(errorMessage);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const redirectToHomepage = () => {
//     navigate('/');
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="absolute top-4 left-4 cursor-pointer text-green-gradient" onClick={redirectToHomepage}>
//         <FiArrowLeft size={24} />
//       </div>
//       <form className="bg-white p-8 rounded shadow-md" onSubmit={handleSubmit}>
//         <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Welcome to the Signup Page</h2>
//         {error && (
//           <p className="text-red-500 mb-4 text-center">
//             {error}
//           </p>
//         )}

//         <div className="mb-4">
//           <label className="block text-gray-700">Name:</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-gray-700">Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-gray-700">Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label className="block text-gray-700">Role:</label>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//           >
//             <option value="User">User</option>
//             <option value="Admin">Admin</option>
//           </select>
//         </div>

//         <button type="submit" className="w-full bg-green-500 text-white px-3 py-2 rounded">
//           {isLoading ? 'Signing up...' : 'Signup'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiUser, FiMail, FiLock, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import instance from './api';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await instance.post('/api/v1/signup', { name, email, password, role });
      
      if (response.data.success) {
        toast.success('Account created successfully! Please log in.');
        navigate('/login');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'An unexpected error occurred.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Consistent input styling
  const inputStyle = `w-full pl-12 pr-4 py-3 bg-white/60 border border-slate-300 rounded-lg 
                      focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800
                      focus:border-indigo-500 transition-colors duration-300 placeholder:text-slate-500`;

  return (
    // Main container with the signature vibrant background from the homepage
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-rose-50 to-purple-200 p-4 relative">
      
      {/* Back button with improved styling */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center justify-center w-12 h-12 bg-white/50
                   hover:bg-white/80 backdrop-blur-sm rounded-full shadow-md transition-all"
        title="Back to Homepage"
      >
        <FiArrowLeft size={24} className="text-slate-700" />
      </button>

      {/* Main form card with a modern "glassmorphism" effect */}
      <div className="w-full max-w-md bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-8">
        
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Create Account</h2>
            <p className="text-slate-500 mt-2">Join our community of coders!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field with Icon */}
          <div className="relative">
            <FiUser className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text" value={name} onChange={(e) => setName(e.target.value)}
              className={inputStyle} placeholder="Full Name" required
            />
          </div>

          {/* Email Field with Icon */}
          <div className="relative">
            <FiMail className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className={inputStyle} placeholder="Email Address" required
            />
          </div>
          
          {/* Password Field with Icon */}
          <div className="relative">
            <FiLock className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className={inputStyle} placeholder="Password" required
            />
          </div>

          {/* Role selection - styled consistently */}
          <select
            value={role} onChange={(e) => setRole(e.target.value)}
            className={`${inputStyle} pl-4 appearance-none`}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          {/* Submit Button with Loading Spinner */}
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg 
                       hover:bg-indigo-700 disabled:bg-indigo-400 transition-all duration-300 shadow-md 
                       hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {isLoading ? <FiLoader className="animate-spin" size={24} /> : 'Create Account'}
          </button>
        </form>

        {/* Link to Login Page */}
        <p className="text-center text-slate-600 text-sm mt-8">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-800">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;