import React from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
const Bcard = ({ data, fav }) => {

    const remove = async () => {
        const headers = {
            id: localStorage.getItem('id'),
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            bookid: data._id
        }
        try {
            const response = await axios.put(`${import.meta.env.VITE_API_URL}/book/removetofaviourt`, {}, {
             headers
            });
        } catch (err) {
            console.error(err);
        }
    };


    return (
        <>
            <Link to={`/view-book-details/${data._id}`} className=' px-2 rounded-md hover:scale-[1.05] transition-all duration-500 ' >
                <img className='w-full h-60 object-cover  rounded-2xl p-2 -mt-5  ' src={data.url} alt='book' />
                <div className=' flex data-center justify-between mt-4  px-2 ' >
                    <div className='text-lg font-semibold text-orange-600'>
                        {data.title}
                    </div>
                    <h5 className=' text-white p-2  ' > {data.price}$ </h5>
                </div>
                <div className='mt-2 text-sm text-gray-600 px-2 '>
                    by {data.author}
                </div>
            </Link>
            {
                fav && (
                    <button className=' border-2 border-orange-600 text-white p-3 mt-5 rounded-md hover:bg-orange-600 transition-all duration-500    ' onClick={() => {
                        remove()
                    }} >Remove From Faviourt</button>
                )
            }

        </>

    )
}

export default Bcard