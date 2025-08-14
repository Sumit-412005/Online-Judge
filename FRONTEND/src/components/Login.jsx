import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiMail, FiLock, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import instance from './api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    toast.success('Successfully logged in');
  };

  const handleLoginError = () => {
    toast.error('Invalid credentials, please try again.');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await instance.post('/api/v1/login', { email, password });

      if (response.data.success) {
        const { token, user } = response.data;
        localStorage.setItem('token', token);

        if (user.role === 'Admin') {
          navigate('/adminDashboard');
        } else {
          navigate('/userDashboard');
        }
        handleLoginSuccess();
      }
    } catch (error) {
      console.log(error);
      handleLoginError();
    } finally {
      setIsLoading(false);
    }
  };

  // Consistent input styling for a modern look
  const inputStyle = `w-full pl-12 pr-4 py-3 bg-white/60 border border-slate-300 rounded-lg 
                      focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800
                      focus:border-indigo-500 transition-colors duration-300 placeholder:text-slate-500`;

  return (
    // Main container with a vibrant, welcoming background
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
            <h2 className="text-3xl font-bold text-slate-800">Welcome Back!</h2>
            <p className="text-slate-500 mt-2">Log in to access your dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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

          {/* Submit Button with Loading Spinner */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg 
                       hover:bg-indigo-700 disabled:bg-indigo-400 transition-all duration-300 shadow-md 
                       hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {isLoading ? <FiLoader className="animate-spin" size={24} /> : 'Login'}
          </button>
        </form>

        {/* Link to Signup Page for better user flow */}
        <p className="text-center text-slate-600 text-sm mt-8">
          Don't have an account?{' '}
          <Link to="/signup" className="font-semibold text-indigo-600 hover:text-indigo-800">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;