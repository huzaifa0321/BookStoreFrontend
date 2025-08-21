import React from 'react';
import axios from 'axios';
import { useEffect,useState } from 'react';
import Bcard from '../BookCard/Bcard';
import Loader from '../Loader';
const Faviourts = () => {
  const [fav, setfav] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
      const faviourts = async()=>{
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/allofaviourt`, {
          headers: {
            id: localStorage.getItem('id'),
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        setLoading(false);
         setfav(response.data.data);
      }

      faviourts();
  },[fav]);
  return (
    <>
          
            {
                loading ? <Loader/> :   
                 <div className={`${ !fav.length > 0 ? '  ' : 'my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6  m-auto' }`} >
                { fav && fav.length == '' ?   <div className='  flex items-center  text-center h-[70vh] ' >  <h1 className=' text-white   text-3xl w-full text-center ' >
                   <img className=' m-auto ' src="https://cdni.iconscout.com/illustration/premium/thumb/no-products-and-favorite-in-folder-illustration-download-svg-png-gif-file-formats--empty-states-pack-network-communication-illustrations-3309934.png" alt="" /> 
                    NO BOOk IN FAVIOURTS </h1>  </div>  : fav && fav.map((items, i) => {
                    return (
                        <div key={i} className=' mx-3 p-6  rounded-lg   transform hover:scale-105 transition duration-300 ease-in-out border-b-2 border-t-2 border-orange-600 '>
                           <Bcard data={items} fav={fav} />
                        </div>
                    );
                })}
            </div>
            }
    
    </>
  )
}

export default Faviourts