import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Loader from '../Components/Loader';
const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading,setloading] = useState(true);
  useEffect(() => {
    const fetchCart = async () => {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/allcarts`, {
        headers: {
          id: localStorage.getItem('id'),
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setCart(response.data.data); // Adjust as per your API structure
      setloading(false);
    };

    fetchCart();
  }, [cart]);
   
  useEffect(()=>{
   
        if(cart && cart.length > 0) {
          let totalprice = 0;
          cart.map((item) => {
            totalprice += item.price ;
          });
          setTotal(totalprice); // Adjust as per your needs

        }
  },[cart])
 
  const handleRemove = async (bookid) => {
    const headers = {
      id: localStorage.getItem('id'),
          bookid: bookid,
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
    }
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/book/removefromcart`, { },{headers});
      toast.success(response.data.message);
    } catch (error) {
      toast.error('Failed to remove item from cart');
      console.error('Failed to remove item from cart:', error);
    }
  };

  const placeorder =async()=>{
    const headers = {
          id: localStorage.getItem('id'),
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
    }
    try{
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/book/placeorder`,{ order : cart },{headers});
      navigate('/profile/Orderhistory')
      toast.success(response.data.message);
    }
    catch(error){
      toast.error('Failed to place order');
      console.error('Failed to place order:', error);
    }
  }
  return (
    <>

      <Toaster />
     
     { loading ?
      <Loader/> : 
      <>
      
      <h1 className="text-2xl font-bold text-center text-white  mt-14  mb-6">Your Cart</h1>
        <div className={ `${ !cart.length>0 ? '' : 'grid grid-cols-1 md-grid-cols-3 lg:grid-cols-4  gap-6'  }` }>
          {cart.length > 0 ? cart.map((item) => (
                  <div className="container mx-auto p-4 " key={item._id}>
         
            <div  className="bg-white shadow-md rounded-lg p-4">
              <img src={item.url} alt={item.title} className="w-full h-50 object-cover  rounded-md mb-4 " style={{aspectRatio:3/3}} />
              <h2 className="text-xl font-semibold text-gray-800">{item.title}</h2>
              <p className="text-gray-600">By {item.author}</p>
              <p className="text-gray-600 mt-2">{item.des.slice(0, 100)}...</p>
              <p className="text-orange-600 font-bold mt-2">Price: ${item.price}</p>
              <button
                onClick={() => handleRemove(item._id)}
                className="flex items-center justify-center mt-4 text-white bg-red-600 hover:bg-red-500 px-4 py-2 rounded-md"
              >
                <FaTrash className="mr-2" /> Remove from Cart
              </button>
            </div>
            </div>
         
          )) : (
             <div className=' h-[70vh] flex items-center justify-center ' >
             <div className=' flex-row ' >
             <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-download-in-svg-png-gif-file-formats--shopping-ecommerce-simple-error-state-pack-user-interface-illustrations-6024626.png?f=webp"  className=' animate-pulse '  alt="" />
             <p className="text-center text-white text-3xl col-span-3">Your cart is empty.</p>  
             </div> 
             </div> 
          )}
        </div>

        {cart.length > 0 && (
        <div className="   w-full backdrop-blur-sm absolute right-0 md:bottom-[-30px]  bg-[#ffa60018]  md:w-[20%] text-white p-6 rounded-lg shadow-md mb-8 ">
          <h1 className="text-2xl font-bold mb-4 text-start">Cart Summary</h1>
          <p className="text-lg text-start flex justify-between "> Total Books <span className="font-semibold">{cart.length}</span> </p>
          <p className="text-lg text-start mt-2 flex  justify-between ">Total Amount: <span className="font-semibold">${total}</span></p>
          <div className="flex justify-center mt-4">
            <button
              onClick={placeorder}
              className="text-white w-full bg-orange-600 hover:bg-orange-500 px-6 py-2 rounded-lg font-medium transition-colors duration-300"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
      </>

     }



    </>
  );
};

export default Cart;
