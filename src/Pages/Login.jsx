import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link,useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { login } from '../Store/Auth';
import { changerole } from '../Store/Auth';
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/book/login`, formData);
      localStorage.setItem("id", response.data.id); 
      localStorage.setItem("role", response.data.role); 
      localStorage.setItem("token", response.data.token);
      dispatch(changerole(response.data.role))
      dispatch(login());
      console.log(localStorage.getItem("id"), localStorage.getItem("role"), localStorage.getItem("token"));
      navigate('/');
    } catch (error) {
      toast.error('Invalid username or password');
      console.error(error);
    }
  };

  return (
    <>
    <Toaster />
    <div className="flex justify-center  items-center p-3 mb-10 h-[70vh]  ">
      <div className="  rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center ">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-400 font-semibold mb-2">Username</label>
            <input
              type="text"
              id="username"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border text-black border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your username"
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
              className="w-full px-3 py-2 border text-black  border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-600"
              placeholder="Enter your password"
              required
            />
          </div>


          <button
            type="submit"
            className="w-full  text-white py-2 rounded-md  hover:bg-orange-600 border-2 border-orange-600  transition duration-400"
          >
            Login
          </button>

          <p className="mt-4 text-center text-gray-600">
            Not Yet have an account?{' '}
            <Link to={"/singup"} className="text-orange-600 hover:underline  ">
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </div>
    </>
  );
};

export default Login;
