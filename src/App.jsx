import React from 'react'
import Navber from './Components/navber.js/Navber'
import Footer from './Components/Footer/Footer'
import Home from './Pages/Home'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Cart from './Pages/Cart';
import Allbooks from './Pages/Allbooks';
import Profile from './Pages/Profile';
import Bookdetails from './Components/ViewBookDetails/Bookdetails';
import { useSelector,useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { changerole, login } from './Store/Auth';
import Faviourts from './Components/Profile/Faviourts';
import Orderhistory from './Components/Profile/Orderhistory';
// import Allbooks from './Pages/Allbooks';
import Addbook from './Components/Admin/Addbook'
import Allorder from './Components/Admin/Allorder'
import Setting from './Components/Profile/Setting';
const App = () => {
  const dispatch = useDispatch();
  const isloggedin = useSelector((state)=>state.auth.isloggedIn) 
  const userrole = useSelector((state)=>state.auth.role) 
  useEffect(() => {
    if(localStorage.getItem('id')&&localStorage.getItem('role')&&localStorage.getItem('token')){
      dispatch(login());
      dispatch(changerole(localStorage.getItem("role")));
    }
  }, [])
  console.log(userrole)
  return (
    <>
    <BrowserRouter  >
    <Navber/>
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/singup" element={<Signup />} />

             { isloggedin &&  userrole == "admin" ?  
              <Route path="/admin/profile" element={<Profile />}> 
               <Route path="/admin/profile/Addbooks" element={<Addbook />} />
               <Route index  element={<Allorder />} />
              </Route>  : 
              <>
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />}>
              <Route index element={<Faviourts/>} />
              <Route path='/profile/Orderhistory' element={<Orderhistory/>} />
              <Route path='/profile/Setting' element={<Setting/>} />
              </Route>
              </>
              }

      <Route path="/allbooks" element={<Allbooks />} />
      <Route path="/view-book-details/:id" element={<Bookdetails />} />
      <Route path="*" element={ <h1 className='text-white' > Page Not Found </h1> } />
    </Routes>  {/* This is for nested routes */}
    <div className='  sticky w-full  bg-transparent  ' >
    {/* <Footer/> */}
    </div>
    </BrowserRouter>

    </>
  )
}

export default App