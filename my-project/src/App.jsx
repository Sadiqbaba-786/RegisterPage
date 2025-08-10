// import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Registration from "./components/Registration";
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import PrivateRoute from './utils/PrivateRoute';

function App() {
  return (
    <Router>
      <div className="p-4 flex justify-center gap-6 bg-gray-100 shadow">
        <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
        <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        <Link to="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link>
      </div>

      <Routes>
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/dashboard" element={<PrivateRoute> <Dashboard /> </PrivateRoute>} />
        <Route path="*" element={<LoginForm />} />
      </Routes>
    </Router>
  );
}

export default App;
