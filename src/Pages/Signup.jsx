import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value }); // Corrected handleChange
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(formData);
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/book/signup`, formData);
      toast.success('Signup successful, you can now log in');
      setTimeout(()=>{
        navigate('/login');
      },1500)
    } catch (error) {
      toast.error('Error signing up, please try again');
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center p-3 mb-10">
      <div className="rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-400 font-semibold mb-2">Username</label>
            <input
              type="text"
              id="username"
              name="name" // Updated to match formData key
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-400 font-semibold mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-400 font-semibold mb-2">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="address" className="block text-gray-400 font-semibold mb-2">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your address"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full text-white py-2 rounded-md hover:bg-orange-600 border-2 border-orange-600 transition duration-400"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-white">
          Already have an account?{' '}
          <Link to={"/login"} className="text-orange-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
