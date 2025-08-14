import React, { useEffect, useState } from 'react';
import instance from './api';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaTrashAlt } from 'react-icons/fa';
import { FiChevronRight } from 'react-icons/fi';

// A dedicated Skeleton Card component for a better loading UX
const SkeletonCard = () => (
  <div className="bg-white p-6 rounded-xl shadow-md animate-pulse">
    <div className="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>
    <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
    <div className="h-4 bg-slate-200 rounded w-5/6 mb-6"></div>
    <div className="flex justify-between items-center">
      <div className="h-5 bg-slate-200 rounded w-1/4"></div>
      <div className="h-10 bg-slate-200 rounded-lg w-1/3"></div>
    </div>
  </div>
);

const Dashboard = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Combine fetch calls for efficiency
    const fetchData = async () => {
      try {
        const [userResponse, problemsResponse] = await Promise.all([
          instance.get('/api/user', { withCredentials: true }),
          instance.get('/api/problems', { withCredentials: true })
        ]);
        setUserRole(userResponse.data.role);
        setProblems(problemsResponse.data.problems);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Handle navigation or error display if needed, e.g., navigate('/login')
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDeleteProblem = async (problemId, e) => {
    e.stopPropagation(); // Prevent card's click event from firing
    if (window.confirm('Are you sure you want to delete this problem?')) {
        try {
          await instance.delete(`/api/problems/${problemId}`, { withCredentials: true });
          setProblems(problems.filter(problem => problem._id !== problemId));
        } catch (error) {
          console.error('Error deleting problem:', error);
        }
    }
  };

  const handleCardClick = (problemId) => {
    navigate(`/problems/${problemId}`);
  };

  // Helper to get badge color based on difficulty
  // Note: Assumes a 'difficulty' property exists on your problem object
  const getDifficultyClass = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-slate-100">
        <div className="h-9 w-1/4 bg-slate-200 rounded-lg mb-8 animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-slate-100">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-4 sm:mb-0">Problems</h1>
        {userRole === 'Admin' && (
          <button
            onClick={() => navigate('/add-problem')}
            className="flex items-center bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold 
                       hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <FaPlus className="mr-2" />
            Add Problem
          </button>
        )}
      </header>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {problems.map((problem) => (
          <div
            key={problem._id}
            onClick={() => handleCardClick(problem._id)}
            className="group bg-white p-6 rounded-xl shadow-md flex flex-col h-full
                       border border-transparent hover:shadow-xl hover:border-indigo-500 
                       transition-all duration-300 cursor-pointer"
          >
            {/* Card Header with Title and Admin Delete Button */}
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                {problem.problemName}
              </h2>
              {userRole === 'Admin' && (
                <button
                  onClick={(e) => handleDeleteProblem(problem._id, e)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors"
                  title="Delete Problem"
                >
                  <FaTrashAlt />
                </button>
              )}
            </div>

            {/* Badges for Difficulty and Solved Status */}
            <div className="flex items-center space-x-2 mb-4">
              <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getDifficultyClass(problem.difficulty)}`}>
                {problem.difficulty || 'N/A'}
              </span>
              <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${problem.solved ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'}`}>
                {problem.solved ? 'Solved' : 'Unsolved'}
              </span>
            </div>

            {/* Truncated Problem Statement */}
            <p className="text-slate-600 mb-6 text-sm line-clamp-3 flex-grow">
              {problem.problemStatement}
            </p>

            {/* Card Footer with Action Button */}
            <div className="mt-auto pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center text-indigo-600 font-semibold">
                    <span>Solve Problem</span>
                    <FiChevronRight className="transform group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;