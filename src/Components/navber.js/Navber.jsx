import React, { useState, useEffect, useRef } from 'react';
import booklogo from '../../assets/logo.jpg';
import { FaBars, FaTimes } from 'react-icons/fa'; // Import icons for menu toggle
import { gsap } from 'gsap'; // Import GSAP
import { Link, useLocation } from 'react-router-dom'; // Import useLocation from react-router-dom
import { useSelector } from 'react-redux';
import { FaSignOutAlt } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { logout, changerole } from '../../Store/Auth';
import { useNavigate } from 'react-router-dom';
const Navber = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isloogedin = useSelector((state) => state.auth.isloggedIn);
  const userrole = useSelector((state) => state.auth.role)
  console.log(userrole);
  const pages = [
    { title: "Home", path: "/" },
    { title: "Allbooks", path: "/allbooks" }

  ];

  const [isOpen, setIsOpen] = useState(false); // State to toggle menu
  const menuRef = useRef(null); // Ref for the mobile menu
  const location = useLocation(); // Get the current route

  const toggleMenu = () => {
    setIsOpen(!isOpen); // Toggle menu state
  };

  useEffect(() => {
    if (isOpen) {
      // Simple fade-in animation when the menu opens
      gsap.to(menuRef.current, {
        duration: 0.5,
        opacity: 1,
        height: 'auto',
        ease: 'power2.out',
      });
    } else {
      // Simple fade-out animation when the menu closes
      gsap.to(menuRef.current, {
        duration: 0.5,
        opacity: 0,
        height: 0,
        ease: 'power2.in',
      });
    }
  }, [isOpen]);

  const log = () => {
    dispatch(logout());
    dispatch(changerole("user"));
    localStorage.clear('token');
    localStorage.clear('role');
    localStorage.clear('id');
    // navigate('/cart')
  }
  // Close the menu automatically on route change
  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  }, [location]); // Dependency on location to detect route change

  return (
    <>
      <div className='w-full bg-black flex justify-between items-center px-4 h-[70px]'>
        <div className='flex items-center'>
          <img width={70} src={booklogo} alt="Img Not Found" />
          <Link to={"/"} className='ml-2 text-white'>MRBOOKMART</Link>
        </div>
        {/* Menu for larger screens */}
        <div className='hidden md:flex gap-4 text-white items-center'>
          {
            pages.map((page, index) => (
              <Link key={index} to={page.path} className='text-white hover:text-orange-500 transition-all'>
                {page.title}
              </Link>
            ))
          }

          {isloogedin && userrole === "admin" ?
            <>
              <Link to={'/admin/profile'} className='text-white transition-all border-2 border-orange-600 p-2 rounded-md hover:bg-orange-600 hover:text-white '> Admin Profile </Link>
            </>
            :
            isloogedin && userrole === "user" ? 
            <>
            <Link to={'/cart'} className='text-white hover:text-orange-500 transition-all'> Cart </Link>
            <Link to={'/profile'} className='text-white hover:text-orange-500 transition-all'> Profile </Link>
            </>
            :
            <></>
          }
          {isloogedin ? 
            <Link to={'/'} > <button className='bg-orange-500 px-4 py-2 rounded flex items-center gap-3  ' onClick={() => { log() }}  >logout <FaSignOutAlt /> </button> </Link>
          :
            <>
              <Link className='text-center' to={'/login'}><button className=' w-[95%] border-orange-500 border-2 px-4 py-2 rounded hover:bg-orange-500 transition-all'>Login</button></Link>
              <Link className='text-center' to={'/singup'}>
                <button className='w-[95%] m-auto bg-orange-500 px-4 py-2 rounded'>Signup</button>
              </Link>
            </>
          }
        </div>
        {/* Hamburger icon for mobile */}
        <div className='md:hidden text-white' onClick={toggleMenu}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />} {/* Toggle between icons */}
        </div>
      </div>

      {/* Mobile menu with simple GSAP animation */}
      <div
        ref={menuRef}
        className='overflow-hidden bg-black text-white md:hidden sm:hidden flex flex-col gap-4 opacity-0 h-0'
      >
        {
          pages.map((page, index) => (
            <Link key={index} to={page.path} className='text-white hover:text-orange-500 transition-all px-3'>
              {page.title}
            </Link>
          ))
        }
          {isloogedin && userrole === "admin" ?
            <>
              <Link to={'/admin/profile'} className='text-white transition-all border-2 border-orange-600 p-2 rounded-md hover:bg-orange-600 hover:text-white '> Admin Profile </Link>
            </>
            :
            isloogedin && userrole === "user" ? 
            <>
            <Link to={'/cart'} className='text-white hover:text-orange-500 transition-all ml-3'> Cart </Link>
            <Link to={'/profile'} className='text-white hover:text-orange-500 transition-all ml-3'> Profile </Link>
            </>
            :
            <></>
          }
          {isloogedin ? 
            <Link to={'/'} > <button className='bg-orange-500 px-4 py-2 rounded flex items-center gap-3 m w-[95%]  m-auto mb-3  ' onClick={() => { log() }}  >logout <FaSignOutAlt /> </button> </Link>
          :
            <>
              <Link className='text-center' to={'/login'}><button className=' w-[95%] border-orange-500 border-2 px-4 py-2 rounded hover:bg-orange-500 transition-all'>Login</button></Link>
              <Link className='text-center' to={'/singup'}>
                <button className='w-[95%] m-auto bg-orange-500 px-4 py-2 rounded mb-4'>Signup</button>
              </Link>
            </>

          }
      </div>
    </>
  );
};

export default Navber;
