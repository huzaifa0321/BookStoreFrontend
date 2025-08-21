import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Allorder = () => {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState({});
  
  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  const statusOptions = ["Pending", "Returned", "Canceled", "Delivered"," On way "];

  useEffect(() => {
    const getorderdata = async () => {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/book/getorders`, { headers });
      setOrders(response.data.data);
      setLoading(false);
    };
    getorderdata();
  }, [orders]);



  const handleChangeStatus = (orderId, value) => {
    setSelectedStatus((prevStatus) => ({
      ...prevStatus,
      [orderId]: value, // Keep track of selected status for each order
    }));
  };

  const updateOrderStatus = async (id) => {
    const selectedValue = selectedStatus[id] || 'Pending'; // Default to "Pending" if no value is selected
    console.log(id, selectedValue);
     const headers = {
      id: localStorage.getItem('id'),
      authorization: `Bearer ${localStorage.getItem('token')}`,
      orderid : id
     }
    const response = await axios.put(
      `${import.meta.env.VITE_API_URL}/book/updateorderstatus`,
      { status: selectedValue },  // Send the status in the body
      { headers }
    );
    console.log(response);
  };
  

  return (
    <>
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold text-white text-center mb-6">My Orders</h1>
        <div className={ orders.length > 0 ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex ' }>
          {orders.length > 0 ? (
            orders.map((order) => (
              <div key={order._id} className="bg-gray-800 p-4 rounded-lg shadow-lg">
                <h2 className="font-semibold text-orange-500 mb-2">
                  <span className="text-xl text-gray-300">Customer: </span> {order.user.name}
                </h2>
                <h2 className="font-semibold text-orange-500 mb-2">
                  <span className="text-xl text-gray-300">Email: </span> {order.user.email}
                </h2>
                <h2 className="font-semibold text-orange-500 mb-2">
                  <span className="text-xl text-gray-300">Address: </span> {order.user.address}
                </h2>
                <h2 className="font-semibold text-orange-500 mb-2">
                  <span className="text-xl text-gray-300">Book Name: </span> {order.book?.title || 'N/A'}
                </h2>
                <h2 className="font-semibold text-orange-500 mb-2">
                  <span className="text-xl text-gray-300">Price: </span> {order.book?.price || 'N/A'}
                </h2>
                <p className="text-gray-300 mb-2">
                  Status: <span className="text-orange-500">{order.status =='' ? 'Pending' : order.status }</span>
                </p>
                <select
                  className="text-orange-500 px-3 py-1 rounded-md outline-none h-[37px] my-2"
                  value={selectedStatus[order._id] || order.status}
                  onChange={(e) => handleChangeStatus(order._id, e.target.value)}
                >
                  {statusOptions.map((status, index) => (
                    <option key={index} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button
                  className="p-2 px-4 bg-orange-500 mx-2 rounded-lg"
                  onClick={() => updateOrderStatus(order._id)}
                >
                  Update
                </button>
                <p className="text-gray-300">
                  Created at: <span className="text-orange-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                </p>
              </div>
            ))
          ) : (
           <>
            <div className=' flex-col items-center justify-center w-full mt-6 ' >
            <img  className=' m-auto ' src="https://cdni.iconscout.com/illustration/premium/thumb/boy-with-no-goods-in-shopping-cart-illustration-download-svg-png-gif-file-formats--empty-order-data-basket-pack-e-commerce-illustrations-10018100.png?f=webp" alt="" />
            <h2 className="text-white text-center mt-6">No orders found.</h2>
            </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Allorder;
