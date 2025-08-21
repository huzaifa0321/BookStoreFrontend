import React, { useState } from 'react';
import axios from 'axios';
import toast,{Toaster} from 'react-hot-toast';
const AddBook = () => {

  const [book, setBook] = useState({
    url: '',
    title: '',
    author: '',
    language: '',
    price: '',
    des: ''
  });

  // Handle input change
  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit =  async(e) => {
    e.preventDefault();
    const headers = {
      id: localStorage.getItem('id'),
      authorization: `Bearer ${localStorage.getItem('token')}`,
    }
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/book/admin/addbook`,book,{headers})
    toast.success("Book added successfully")
    setBook({
      url: '',
      title: '',
      author: '',
      language: '',
      price: '',
      des: ''
    })

    // Handle book submission here
  };


  return (
    <> <Toaster/> 
    <div className="flex items-center justify-center ">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-orange-500">Add New Book</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Image URL */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Image URL</label>
            <input
              type="text"
              name="url"
              value={book.url}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter image URL"
            />
          </div>

          {/* Book Title */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Book Title</label>
            <input
              type="text"
              name="title"
              value={book.title}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter book title"
            />
          </div>

          {/* Author Name */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Author Name</label>
            <input
              type="text"
              name="author"
              value={book.author}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter author's name"
            />
          </div>

          {/* Language */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Language</label>
            <input
              type="text"
              name="language"
              value={book.language}
              onChange={handleChange}
              required
             className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter book language"
            />
          </div>

          {/* Price */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              type="number"
              name="price"
              value={book.price}
              onChange={handleChange}
              required
className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter book price"
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="des"
              value={book.des}
              onChange={handleChange}
              required
           className="mt-1 block w-full px-3 py-2 border text-black border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              placeholder="Enter book description"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 px-4 rounded-md shadow focus:outline-none focus:ring-2 focus:ring-offset-2 transition duration-200"
            >
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
    </>
  );
};

export default AddBook;
