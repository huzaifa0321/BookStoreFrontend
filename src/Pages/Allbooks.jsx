import React,{useState,useEffect} from 'react';
import axios from 'axios';
import Bcard from '../Components/BookCard/Bcard';
import load from '.././assets/logo.jpg'
const Allbooks = () => {
  const [books, setBooks] = useState([]);
  const [Loding ,setloading] = useState(true);
  useEffect(() => {
    const headers = {
      id: localStorage.getItem('id'),
      authorization: `Bearer ${localStorage.getItem('token')}`,
    }
    const fetchBooks = async () => {
      try{
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/getallbooks`,{headers});
        setBooks(response.data.data);
        setloading(false);
      }
      catch(err){

      }
    }
    fetchBooks();
  },[books]);
  console.log(books)
  return (
    <>

    <div className=' w-[95%] m-auto  ' >
    <h1 className=' text-center text-orange-600 text-3xl mt-5 '> Welcome To Our Books Shops </h1>
    </div>
    <div className='w-[95%] m-auto '>
      { !Loding == true ?   
      <>
              {books && books.length == '' ? (
            <div className=' w-full h-[60vh] flex-col m-auto text-center items-center justify-center ' >
              <img src="https://cdni.iconscout.com/illustration/premium/thumb/people-reading-together-illustration-download-in-svg-png-gif-file-formats--swapping-books-sharing-recommending-book-exchange-and-reuse-pack-nature-illustrations-6588546.png" className=' m-auto ' alt="" />
              <h1 className=' text-white ' > NO BOOK YET </h1>
            </div>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6 '>
          {books.map((item) => (
             <div key={item._id} className=' py-1   rounded-lg   transform hover:scale-105 transition duration-300 ease-in-out border-b-2 border-t-2 border-orange-600 '>
             <Bcard data={item} />
          </div>
          ))}
        </div>
      )} 
      </>
      :
      <>
                <div className=' w-full h-[70vh] flex items-center justify-center  ' > 
              <img src={load} className=' m-auto animate-spin  w-[200px] flex items-center  ' alt="" />
              </div>  
              <h1 className=' text-white text-center  -mt-2  ' >Loding...</h1>

      </>

      }
     
    </div>
    
    </>
  )
}

export default Allbooks