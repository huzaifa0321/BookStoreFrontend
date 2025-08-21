import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useRef } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import Loader from '../Loader';
const Setting = () => {
  const address = useRef();
  const [userData, setdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/userinfo`, { headers });
        setdata(response.data.user);  // Ensure this matches your API response structure
        setLoading(false);
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchProfile();
  }, [userData]);

  const handleUpdateAddress = async (e) => {
    const updateaddress = address.current.value;
    const headers = {
      id: localStorage.getItem('id'),
      authorization: `Bearer ${localStorage.getItem('token')}`,
    }
    if(updateaddress == "" ){
     toast.error("Please enter a valid address for updating")
    }
    else{
      try {
        await axios.put(`${import.meta.env.VITE_API_URL}/book/updateAddress`, { address: updateaddress }, { headers })
        toast.success("Updated address successfully")
        address.current.value = "";
      }
      catch (error) {
        console.error('Error updating address:', error);
      }
    }
  }

  return (
    <>
    <Toaster />
    {
      loading ? <Loader/>
      :
      <div className="flex flex-col items-center justify-center h-[65vh] md:h-[80vh]  p-6">
      <div className="bg-white rounded-lg shadow-lg w-full h-full md:h-auto max-w-lg p-6">
        <div className="flex items-center space-x-4">
          <img
            src={userData.avater}
            alt="User Avatar"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className=' flex-col text-black ' >
            <h2 className="text-xl font-semibold">{userData.name}</h2>
          </div>

        </div>
        <p className="text-black mt-3 text-sm ">{userData.email}</p>
        <p className='text-black text-sm flex  justify-between mt-2' > <span className='text-orange-600 ' >Acount Create :</span>  {new Date(userData.createdAt).toLocaleString()} </p>
        <p className='text-black text-sm flex  justify-between mt-2' > <span className='text-orange-600 ' >Current Address :</span>  {userData.address} </p>
        <p className='text-black text-sm flex  justify-between mt-2' > <span className='text-orange-600 ' >Role :</span>  {userData.role} </p>
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700">Address</label>
          <input
            type="text"
            ref={address}
            required
            className="mt-1 block w-full p-2 border border-gray-300 text-black rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
            placeholder={userData.address}
          />
        </div>

        <div className=" mt-4 flex justify-end">
          <button
            onClick={handleUpdateAddress}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-500 focus:outline-none focus:ring focus:ring-orange-300"
          >
            Update Address
          </button>
        </div>
      </div>
    </div>
    }

    </>
  )
}

export default Setting