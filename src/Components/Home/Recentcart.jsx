import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Bcard from '../BookCard/Bcard';
import load from '../../assets/logo.jpg'
const Recentcart = () => {
    const [data, setdata] = useState();
    useEffect(() => {
        const fetch = async () => {
            const responsave = await axios.get(`${import.meta.env.VITE_API_URL}/book/getrecentbooks`);
            setdata(responsave.data.recentbooks);
        }
        fetch();
    }, [data])
    
    return (
        <> 
            <div className='  text-3xl text-orange-600 px-7  mt-5  '  >
                Recently Added Books
            </div>
            {
                !data ? 
                <>
                 <div className=' w-full h-[40vh] flex-col items-center  justify-center ' > 
                <img src={load} className=' m-auto animate-spin  -z-2 w-[200px] flex items-center  ' alt="" /> </div>
                <h1 className=' text-white text-center  mb-2    -mt-6 ' >Loding...</h1>  
                </>
                :   
                 <div className={ data && data.length == '' ? ' flex  ' : 'my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 w-[96%] m-auto   text-center ' } >
                {data && data.length == '' ?  
                 
                    <div className=' w-full flex-col justify-center items-center text-center ' > 
                    <img className=' rounded-lg m-auto ' src="https://cdni.iconscout.com/illustration/premium/thumb/people-learning-from-audio-book-illustration-download-in-svg-png-gif-file-formats--online-education-study-music-various-themes-set-118-pack-miscellaneous-illustrations-8738785.png" alt="" /> <h1 className='text-white' > NO BOOK YET </h1> </div> 
                 
                    : data && data.map((items, i) => {
                    return (
                        <div key={i} className=' mx-3 p-6  rounded-lg   transform hover:scale-105 transition duration-300 ease-in-out border-b-2 border-t-2 border-orange-600 '>
                           <Bcard data={items} />
                        </div>
                    );
                })}
            </div>
            }




        </>
    )
}

export default Recentcart