// // Homepage.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import Footer from './Footer';

// const Homepage = () => {
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-100">
//       <div className="flex flex-col items-center justify-center flex-grow">
//         <h1 className="text-5xl font-bold text-gray-800 mb-8">Welcome to the Online Judge</h1>
//         <div className="space-x-4">
//           <Link
//             to="/login"
//             className="bg-blue-600 hover:bg-blue-700 focus:bg-blue-700 text-white px-6 py-3 rounded-md shadow-md transition-colors duration-300"
//           >
//             Login
//           </Link>
//           <Link
//             to="/signup"
//             className="bg-green-600 hover:bg-green-700 focus:bg-green-700 text-white px-6 py-3 rounded-md shadow-md transition-colors duration-300"
//           >
//             Signup
//           </Link>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Homepage;



// Homepage.jsx
import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Homepage = () => {
  return (
    // Main container with a richer, more vibrant background gradient
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-sky-100 via-rose-50 to-purple-200 relative overflow-hidden">
      
      {/* Animated background blobs - more subtle and with smoother, slower animation */}
      {/* To enable the custom 'animate-blob', you need to add keyframes to tailwind.config.js (see explanation below) */}
      <div className="absolute top-0 -left-12 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
      <div className="absolute top-0 -right-12 w-96 h-96 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-16 left-20 w-96 h-96 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-4000"></div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-grow text-center px-4 relative z-10">
        
        {/* Main Heading: Bolder text, more impactful gradient, and tighter letter spacing */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 mb-4 tracking-tighter animate-fade-in-down">
          Welcome to {" "}
          <span className="bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
            CodeQuest
          </span>
        </h1>

        {/* Subtitle: Improved readability with a modern slate color */}
        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl leading-relaxed animate-fade-in-down animation-delay-300">
          Solve coding problems, test your skills, and compete with others — all in one place.
        </p>

        {/* Buttons: Enhanced with deeper shadows, refined colors, and smoother hover effects */}
        <div className="flex flex-wrap justify-center gap-5 animate-fade-in-up animation-delay-600">
          <Link
            to="/login"
            className="px-8 py-3 rounded-full font-semibold text-white bg-indigo-600 shadow-lg shadow-indigo-500/30
                       transform transition-all duration-500 ease-in-out 
                       hover:scale-110 hover:shadow-2xl hover:bg-indigo-700
                       focus:outline-none focus:ring-4 focus:ring-indigo-400/50"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-8 py-3 rounded-full font-semibold text-white bg-teal-500 shadow-lg shadow-teal-500/30
                       transform transition-all duration-500 ease-in-out 
                       hover:scale-110 hover:shadow-2xl hover:bg-teal-600
                       focus:outline-none focus:ring-4 focus:ring-teal-400/50"
          >
            Signup
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Homepage;