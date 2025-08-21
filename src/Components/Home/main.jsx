import React from 'react'
const main = () => {
  return (
    <div className=" w-full bg-black  h-[40vh] md:h-[84.2vh]  flex flex-col lg:flex-row items-center">
        {/* Text section */}
        <div className="w-full flex-col items-center  justify-center px-5 z-10 text-center lg:text-center h-full flex ">
          <h1 className="text-4xl  items-center sm:text-5xl lg:text-6xl text-orange-500 text-center ">
            Discover Your Next Great Read
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-zinc-300 text-center ">
            Uncover captivating stories, enriching knowledge, and endless inspiration in our curated collection of books.
          </p>
        </div>

      </div>
  )
}

export default main