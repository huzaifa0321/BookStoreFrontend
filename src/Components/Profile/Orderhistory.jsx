import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import Loader from '../Loader';
import { MdDeleteSweep } from "react-icons/md";
import toast, { Toaster } from 'react-hot-toast';

const Orderhistory = () => {
  const [load, setload] = useState(true);
  const [data, setData] = useState([]);
  useEffect(() => {
    const headers = {
      id: localStorage.getItem('id'),
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
    const run = async () => {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/getorderhistory`, { headers });
      setData(response.data.data);
      setload(false);
    }
    run();
  }, [data]);

  const delhis = async (id) => {
    try {
      const response = await axios.delete(`${import.meta.env.VITE_API_URL}/book/deletorder/${id}`, {
        headers: {
          id: localStorage.getItem('id'),
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        }
      });
      toast.success(' Delete Succesfully ')
      console.log(response.data.message);
    } catch (err) {
      console.error(err);
    }
  }

  const deleteAllOrders = async (id) => {
    try {
      const headers = {
        id: localStorage.getItem('id'),
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      };
      await axios.delete(`${import.meta.env.VITE_API_URL}/book/delete-all-orders/${id}`, { headers });
      alert("All orders deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Failed to delete orders.");
    }
  };


  return (
    <>
      <Toaster />
      {
        load == true ?
          <Loader /> :
          <>
            {data && !data.length > 0 ?
              <div className=' w-full text-white h-[70vh] flex items-center  justify-center ' >
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/boy-with-online-empty-shopping-cart-illustration-download-in-svg-png-gif-file-formats--basket-state-area-trolley-no-purchase-history-pack-e-commerce-illustrations-10018101.png?f=webp" alt="" />
              </div> : <>
              <button className=' float-right m-auto mr-8 relative bottom-2 ' 
              onClick={()=>deleteAllOrders(data[0].user)}
              > Delet all history  </button> 
              {
                 data.map((items) => {
                  return (
                    <div className='md:flex justify-between items-center gap-6 py-4 text-white border-b-2 border-orange-600  mt-5 hover:bg-orange-700 transition duration-300 ease-in-out rounded-lg w-[95%] m-auto relative  top-4 '
                      key={items._id}
                    >
                                          <button
                        className=" hover:bg-orange-600  rounded-lg  absolute right-2  top-1 p-2 text-2xl "
                        onClick={() => delhis(items._id)}
                      >
                        <MdDeleteSweep/>
                      </button>
                      <Link to={`/view-book-details/${items.book._id}`} className='flex items-center gap-6'>
                        {/* Book Image */}
                        <div>
                          <img
                            className='w-28 h-28 md:w-32 md:h-32 object-cover rounded-md shadow-lg ml-2 '
                            src={items.book.url}
                            alt='book'
                          />
                        </div>
  
                        {/* Book Details */}
                        <div>
                          <h3 className='text-lg font-semibold md:text-xl w-[90%] '>{items.book.title}</h3>
                          <p className='text-sm md:text-md text-gray-300 my-2'>by {items.book.author}</p>
                          <p className='text-sm md:text-md mt-1 text-orange-400 font-medium'>
                            Price : <span className='text-white'>{items.book.price}$</span>
                          </p>
                        </div>
                      </Link>
  
                      {/* Order Details */}
  
                      <div className='text-center md:text-left mt-4 md:mt-0 mr-2  relative '>
                        <p className='text-sm md:text-md'>
                          <span className='font-semibold text-orange-400 mx-2 '>Order Date :</span>
                          <span className='text-white'> {new Date(items.createdAt).toLocaleString()}</span>
                        </p>
                        <p className='text-sm md:text-md mt-2 gap-2 flex items-center justify-between'>
                          <span className='font-semibold text-orange-400 mx-2 '>Status :</span>
                          <span> {items.status == '' ? <> Pending </> : <> {items.status}  </>} </span>
                        </p>
                      </div>
                    </div>
                 )}
                )
                
              }
              </>

            }

          </>
      }



    </>
  )
}

export default Orderhistory