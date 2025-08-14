// // src/components/AddProblem.js
// import React, { useState } from 'react';
// import instance from './api';
// import { useNavigate } from 'react-router-dom';

// const AddProblem = () => {
//   const [problemName, setProblemName] = useState('');
//   const [problemStatement, setProblemStatement] = useState('');
//   const [code, setCode] = useState('');
//   const [difficulty, setDifficulty] = useState('Easy');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await instance.post('/api/problems', {
//         problemName,
//         problemStatement,
//         code,
//         difficulty,
//       }, {
//         withCredentials: true,
//       });
//       navigate('/dashboard');
//     } catch (error) {
//       console.error('Error adding problem:', error);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form className="bg-white p-8 rounded shadow-md" onSubmit={handleSubmit}>
//         <h2 className="text-2xl font-bold mb-6">Add Problem</h2>
//         <div className="mb-4">
//           <label className="block text-gray-700">Problem Name:</label>
//           <input
//             type="text"
//             value={problemName}
//             onChange={(e) => setProblemName(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           />
//         </div>
//         <div className="mb-4">
//           <label className="block text-gray-700">Problem Statement:</label>
//           <textarea
//             value={problemStatement}
//             onChange={(e) => setProblemStatement(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           ></textarea>
//         </div>
//         <div className="mb-4">
//           <label className="block text-gray-700">Code:</label>
//           <input
//             type="text"
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//             required
//           />
//         </div>
//         <div className="mb-4">
//           <label className="block text-gray-700">Difficulty:</label>
//           <select
//             value={difficulty}
//             onChange={(e) => setDifficulty(e.target.value)}
//             className="w-full px-3 py-2 border rounded"
//           >
//             <option value="Easy">Easy</option>
//             <option value="Medium">Medium</option>
//             <option value="Hard">Hard</option>
//           </select>
//         </div>
//         <button type="submit" className="w-full bg-green-500 text-white px-3 py-2 rounded">
//           Add Problem
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AddProblem;



// src/components/AddProblem.js
import React, { useState } from 'react';
import instance from './api';
import { useNavigate } from 'react-router-dom';

const AddProblem = () => {
  const [problemName, setProblemName] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [code, setCode] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await instance.post('/api/problems', {
        problemName,
        problemStatement,
        code,
        difficulty,
      }, {
        withCredentials: true,
      });
      navigate('/dashboard');
    } catch (error) {
      console.error('Error adding problem:', error);
      // You could add user-facing error handling here, e.g., a state for an error message
    }
  };

  // A base style for all input fields for consistency and easier maintenance
  const inputStyle = `w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-lg 
                      focus:outline-none focus:ring-2 focus:ring-indigo-500 
                      focus:border-indigo-500 transition-colors duration-300`;

  return (
    // Main container with a subtle gradient background
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-slate-200 p-4">
      
      {/* Form container with enhanced styling */}
      <form 
        className="bg-white w-full max-w-2xl p-8 md:p-10 rounded-xl shadow-2xl border border-slate-200" 
        onSubmit={handleSubmit}
      >
        
        {/* Form header */}
        <h2 className="text-3xl font-bold text-slate-700 mb-8 text-center">
          Create a New Problem
        </h2>

        {/* Problem Name Field */}
        <div className="mb-6">
          <label className="block font-medium text-slate-600 mb-2">Problem Name</label>
          <input
            type="text"
            value={problemName}
            onChange={(e) => setProblemName(e.target.value)}
            className={inputStyle}
            placeholder="e.g., Two Sum"
            required
          />
        </div>

        {/* Problem Statement Field */}
        <div className="mb-6">
          <label className="block font-medium text-slate-600 mb-2">Problem Statement</label>
          <textarea
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            className={`${inputStyle} min-h-[120px]`}
            placeholder="Describe the problem in detail..."
            required
          ></textarea>
        </div>

        {/* Code Field - Changed to a textarea for better usability with code snippets */}
        <div className="mb-6">
          <label className="block font-medium text-slate-600 mb-2">Boilerplate Code</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`${inputStyle} min-h-[150px] font-mono text-sm`}
            placeholder="function solve() { ... }"
            required
          ></textarea>
        </div>
        
        {/* Difficulty Field */}
        <div className="mb-8">
          <label className="block font-medium text-slate-600 mb-2">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className={inputStyle}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
        
        {/* Submit Button */}
        <button 
          type="submit" 
          className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg 
                     hover:bg-indigo-700 transition-all duration-300 shadow-md 
                     hover:shadow-lg focus:outline-none focus:ring-2 
                     focus:ring-offset-2 focus:ring-indigo-500"
        >
          Add Problem
        </button>
      </form>
    </div>
  );
};

export default AddProblem;
