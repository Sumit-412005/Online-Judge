// // Footer.jsx
// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-800 text-white text-center py-4">
//       <p>&copy; 2025 Online Judge. All rights reserved.</p>
//       <p>Made by Sumit Singha Roy</p>
//     </footer>
//   );
// };

// export default Footer;


// Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    // The main footer container with a modern, dark background and a subtle top border.
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="container mx-auto px-6 py-5">
        
        {/* A flex container ensures the layout is responsive.
            - On small screens (mobile), items are stacked vertically and centered.
            - On larger screens (sm and up), items are spaced out horizontally. */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm">

          {/* Copyright notice. The bottom margin is only applied on small screens. */}
          <p className="mb-2 sm:mb-0">
            {/* Dynamically gets the current year for the copyright. */}
            &copy; {new Date().getFullYear()} Online Judge. All rights reserved.
          </p>
          
          {/* "Made by" credit. The name is highlighted for better visibility. */}
          <p>
            Made with <span className="text-red-500">♡</span> by <span className="font-semibold text-slate-300">Sumit Singha Roy</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
