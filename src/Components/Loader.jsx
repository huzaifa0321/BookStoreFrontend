import React from 'react'
import load from '.././assets/logo.jpg'
const Loader = () => {
  return (
    <div className='flex-col items-center justify-center w-full' >
              <div className=' w-full h-[70vh] flex items-center justify-center  ' > 
              <img src={load} className=' m-auto animate-spin  w-[200px] flex items-center  ' alt="" />
              </div>  
              <h1 className=' text-white   -mt-2  w-full text-center ' >Loding...</h1>

    </div>
  )
}

export default Loader