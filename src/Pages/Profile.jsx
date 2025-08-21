import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Components/Profile/Sidebar';
import axios from 'axios';
import Loader from '../Components/Loader';
const Profile = () => {
  const [Profile, setProfile] = useState(null); 

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/userinfo`, {headers});
        setProfile(response.data.user);  // Ensure this matches your API response structure
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className='px-2  h-[84vh] py-0 md:py-8 gap-4 block  md:flex  '>
      {!Profile ? (
              <Loader/>
      ) : (
        <>
          <div className=' w-full md:w-3/12  md:h-full rounded-md  mt-3  flex mb-4 md:mb-0  '>
            <Sidebar data={Profile} />
          </div>
          <div className=' w-full md:w-5/6 text-white h-[86.3vh] md:overflow-y-auto md:overflow-x-hidden md:no-scrollbar '>
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
