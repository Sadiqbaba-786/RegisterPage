import React from 'react';

const Dashboard = () => {
  const token = localStorage.getItem('token');

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      <p className="mt-2">Welcome! You are logged in.</p>
      <p className="text-sm mt-2 break-all">Your Token: {token}</p>
      <button
        onClick={() => {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
