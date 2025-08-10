import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      //on the backend we have to create a new user
      //we have to send the form data to the backend
      //On submit ,POST request we have to send the form data to the backend
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/auth/register`, formData);
      setMessage(res.data.message);
      navigate('/login');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Welcom To Registration</h2>
      {/* {message && <p className="mb-4 text-red-500">{message}</p>} */}
      <p className="mb-4 font-bold text-red-500">{message}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Enter Your Name" className="w-full border px-3 py-2 rounded" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" className="w-full border px-3 py-2 rounded" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" className="w-full border px-3 py-2 rounded" onChange={handleChange} required />
        <button type="submit" className="bg-blue-600  text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;
