import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FaHeart, FaEdit, FaShoppingCart } from 'react-icons/fa';
import { RiDeleteBin4Fill } from "react-icons/ri";
import { useSelector } from 'react-redux';
import toast, { Toaster } from 'react-hot-toast';
import Loader from '../Loader';

const Bookdetails = () => {
    const isloogedin = useSelector((state) => state.auth.isloggedIn);
    const role = useSelector((state) => state.auth.role);
    const { id } = useParams();
    const [data, setData] = useState();
    const [isModalOpen, setModalOpen] = useState(false); // Modal open state
    const [editedBook, setEditedBook] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBook = async () => {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/getbookbyid/${id}`);
            setData(response.data.data);
            setEditedBook(response.data.data); // Set initial book data in the form
        }
        fetchBook();
    }, [id]);

    const headers = {
        id: localStorage.getItem('id'),
        bookid: id,
        authorization: `Bearer ${localStorage.getItem('token')}`,
    };

    const handleChange = (e) => {
        setEditedBook({
            ...editedBook,
            [e.target.name]: e.target.value,
        });
    };

    const updateBook = async () => {
        console.log(editedBook)
        try {
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/book/admin/updatebook`,
                editedBook,
                { headers }
            );

            toast.success('Book updated successfully');
            setModalOpen(false); // Close the modal after successful update
            setData(editedBook);  // Update the displayed book data

        } catch (error) {
            toast.error('Failed to update the book');
        }
    };


    const addtofav = async () => {
        try {
            const res = await axios.put(`${import.meta.env.VITE_API_URL}/book/addtofaviourt`, {}, { headers });
            if (res) {
                toast.success('Book Added in Favourites successfully');
            }
        } catch (error) {
            toast.error(' Book is already in the favorites');
        }
    };

    const addtocart = async () => {
        try {
            await axios.put(`${import.meta.env.VITE_API_URL}/book/addtocart`, {}, { headers });
            toast.success('Book added successfully in Cart');
        } catch (error) {
            toast.error(' Book is already in the Cart');
        }
    };

    return (
        <>
            <Toaster />
            {
                !data ? <Loader /> :
                    <div className='flex-row lg:flex rounded-lg p-3 h-auto lg:h-[83vh] py-4'>
                        <div className='px-4 rounded-2xl w-full flex items-cen ter justify-center lg:w-3/6 h-auto md:h-full'>
                            <img src={data.url} className='object-fill rounded-md' alt="Image Not Found" />
                        </div>
                        <div className='px-4 w-full lg:w-3/6 text-white mt-4 lg:ml-2 relative'>
                            <h2 className='relative w-full lg:w-[80%]'>
                                {data.title}
                                {isloogedin === true && role === 'user' && (
                                    <FaHeart onClick={() => addtofav()} className='text-orange-600 absolute top-0 right-0 text-3xl hover:animate-pulse' />
                                )}
                            </h2>
                            <span className='text-gray-400 mt-2'>By {data.author}</span>
                            <span className='text-gray-400 mt-4'><br /> {data.language} <br /> Price :  {data.price} </span>
                            <p className='w-full lg:w-[94%] mt-4'>{data.des}</p>

                            {isloogedin === true && role === 'user' ? (
                                <button onClick={() => addtocart()} className='border-orange-600 border-2 px-4 py-2 rounded hover:bg-orange-600 transition-all duration-500 mt-7 flex items-center gap-2'>
                                    <span className='flex items-center gap-2' >Add to Cart <FaShoppingCart /></span>
                                </button>
                            ) : role === 'admin' ? (
                                <>   <button onClick={() => setModalOpen(true)} className='border-orange-600 border-2 px-4 py-2 rounded hover:bg-orange-600 transition-all duration-500 mt-7 flex items-center gap-2'>
                                    <div className='flex items-center gap-2' >Edit Book <FaEdit /></div>
                                    {/* <RiDeleteBin4Fill className='absolute top-0 right-5 md:right-40 text-3xl text-orange-600' onClick={deleteBook} /> */}
                                </button>
                                </>
                            ) : (
                                <Link to={'/login'} className='border-orange-600 border-2 px-4 py-2 rounded hover:bg-orange-600 transition-all duration-500 mt-7 flex items-center gap-2   w-48  '>
                                    <button>Need login for buy book</button>
                                </Link>
                            )}



                            {/* Edit Book Modal */}
                            {isModalOpen && (
                                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 text-black ">
                                    <div className="bg-white p-6 rounded-lg w-[90%] max-w-lg max-h-[100vh]  ">
                                        <h2 className="text-2xl font-bold mb-4">Edit Book</h2>
                                        <form>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Image Url</label>
                                                <input
                                                    type="text"
                                                    name="url"
                                                    value={editedBook.url}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    value={editedBook.title}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Author</label>
                                                <input
                                                    type="text"
                                                    name="author"
                                                    value={editedBook.author}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Price</label>
                                                <input
                                                    type="text"
                                                    name="price"
                                                    value={editedBook.price}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Language</label>
                                                <input
                                                    type="text"
                                                    name="language"
                                                    value={editedBook.language}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                                <textarea

                                                    name="des"
                                                    value={editedBook.des}
                                                    onChange={handleChange}
                                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md  resize-none "
                                                ></textarea>
                                            </div>
                                            <button
                                                type="button"
                                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                                                onClick={() => { updateBook() }}
                                            >
                                                Update Book
                                            </button>
                                            <button
                                                type="button"
                                                className="ml-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                                                onClick={() => setModalOpen(false)}
                                            >
                                                Cancel
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
            }
        </>
    );
};

export default Bookdetails;