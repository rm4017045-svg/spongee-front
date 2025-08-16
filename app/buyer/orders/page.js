"use client";
import { useStateProvider } from "../../context/StateContext";
import { GET_BUYER_ORDERS_ROUTE } from "../../utils/constants";
import axios from "axios";
import { LucideMessagesSquare } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};

// Loading skeleton component for table rows
const TableRowSkeleton = () => (
  <tr className="bg-white dark:bg-gray-800 animate-pulse">
    {[...Array(9)].map((_, index) => (
      <td key={index} className="px-6 py-4">
        <div className="h-4 bg-gray-200 rounded dark:bg-gray-700"></div>
      </td>
    ))}
  </tr>
);

// Loading skeleton component for cards
const CardSkeleton = () => (
  <div className="bg-white p-4 rounded-lg shadow-md mb-4 animate-pulse">
    <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="space-y-3">
      {[...Array(7)].map((_, index) => (
        <div key={index} className="flex space-x-2">
          <div className="h-4 bg-gray-200 rounded w-20"></div>
          <div className="h-4 bg-gray-200 rounded w-32"></div>
        </div>
      ))}
    </div>
    <div className="mt-4">
      <div className="h-4 bg-gray-200 rounded w-24"></div>
    </div>
  </div>
);

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [{ userInfo }] = useStateProvider();

  useEffect(() => {
    const getOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        const {
          data: { orders },
        } = await axios.get(GET_BUYER_ORDERS_ROUTE, { withCredentials: true });
        setOrders(orders);
      } catch (err) {
        console.error(err);
        setError("An error occurred while loading orders");
      } finally {
        setLoading(false);
      }
    };

    if (userInfo) {
      getOrders();
    } else {
      setLoading(false);
    }
  }, [userInfo]);

  return (
    // <div className="min-h-[80vh] my-20  px-4 md:px-32">
    //   <h3 className="m-5 text-2xl font-semibold">
    //     All Your Orders {!loading && `(${orders.length})`}
    //   </h3>

    //   {loading ? (
    //     <>
    //       {/* Table loading skeleton for medium and larger screens */}
    //       <div className="hidden md:block">
    //         <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
    //           <table className="w-full text-sm text-center text-gray-500 dark:text-gray-400 divide-y divide-gray-200">
    //             <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
    //               <tr>
    //                 <th scope="col" className="px-6 py-3">Order ID</th>
    //                 <th scope="col" className="px-6 py-3">Name</th>
    //                 <th scope="col" className="px-6 py-3">Category</th>
    //                 <th scope="col" className="px-6 py-3">Price</th>
    //                 <th scope="col" className="px-6 py-3">Delivery Time</th>
    //                 <th scope="col" className="px-6 py-3">Order Date</th>
    //                 <th scope="col" className="px-6 py-3">Order Status</th>
    //                 <th scope="col" className="px-6 py-3">Requested Date</th>
    //                 <th scope="col" className="px-6 py-3">Send Message</th>
    //               </tr>
    //             </thead>
    //             <tbody>
    //               {[...Array(3)].map((_, index) => (
    //                 <TableRowSkeleton key={index} />
    //               ))}
    //             </tbody>
    //           </table>
    //         </div>
    //       </div>

    //       {/* Card loading skeleton for small screens */}
    //       <div className="block md:hidden">
    //         {[...Array(3)].map((_, index) => (
    //           <CardSkeleton key={index} />
    //         ))}
    //       </div>
    //     </>
    //   ) : error ? (
    //     <div className="text-center text-red-500 py-8">
    //       <p>{error}</p>
    //       <button
    //         onClick={() => window.location.reload()}
    //         className="mt-2 text-blue-600 hover:underline"
    //       >
    //         Retry
    //       </button>
    //     </div>
    //   ) : orders.length === 0 ? (
    //     <p className="text-center text-gray-500">You don&apos;t have any orders yet</p>
    //   ) : (
    //     <>
    //       {/* Table view for medium and larger screens */}
    //       <div className="hidden md:block">
    //         <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
    //           <table className="w-full text-sm text-center text-gray-500 dark:text-gray-400 divide-y divide-gray-200">
    //             <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
    //               <tr>
    //                 <th scope="col" className="px-6 py-3">Order ID</th>
    //                 <th scope="col" className="px-6 py-3">Name</th>
    //                 <th scope="col" className="px-6 py-3">Category</th>
    //                 <th scope="col" className="px-6 py-3">Price</th>
    //                 <th scope="col" className="px-6 py-3">Delivery Time</th>
    //                 <th scope="col" className="px-6 py-3">Order Date</th>
    //                 <th scope="col" className="px-6 py-3">Order Status</th>
    //                 <th scope="col" className="px-6 py-3">Requested Date</th>
    //                 <th scope="col" className="px-6 py-3">Send Message</th>
    //               </tr>
    //             </thead>
    //             <tbody>
    //               {orders.map((order) => (
    //                 <tr
    //                   className="bg-white dark:bg-gray-800 hover:bg-gray-50"
    //                   key={order.id}
    //                 >
    //                   <th scope="row" className="px-6 py-4">
    //                     {order.id}
    //                   </th>
    //                   <th scope="row" className="px-6 py-4 font-medium">
    //                     {order.gig.title}
    //                   </th>
    //                   <td className="px-6 py-4">{order.gig.category}</td>
    //                   <td className="px-6 py-4">{order.price}</td>
    //                   <td className="px-6 py-4">{order.gig.deliveryTime}</td>
    //                   <td className="px-6 py-4">
    //                     {formatDate(order.createdAt)}
    //                   </td>
    //                   <td
    //                     className={`px-6 py-4 ${
    //                       order.isCompleted
    //                         ? "text-green-600"
    //                         : "text-yellow-600"
    //                     }`}
    //                   >
    //                     {order.isCompleted ? "Completed" : "Pending"}
    //                   </td>
    //                   <td className="px-6 py-4">
    //                     {formatDate(order.requestedDate)}
    //                   </td>
    //                   <td className="px-6 py-4">
    //                     <Link
    //                       href={`/buyer/orders/messages/${order.id}`}
    //                       className="flex justify-center font-medium text-blue-600 hover:underline"
    //                     >
    //                       <LucideMessagesSquare size={18} />
    //                     </Link>
    //                   </td>
    //                 </tr>
    //               ))}
    //             </tbody>
    //           </table>
    //         </div>
    //       </div>

    //       {/* Card view for small screens */}
    //       <div className="block md:hidden">
    //         {orders.map((order) => (
    //           <div
    //             key={order.id}
    //             className="bg-white p-4 rounded-lg shadow-md mb-4"
    //           >
    //             <h4 className="text-lg font-semibold">Order #{order.id}</h4>
    //             <div className="space-y-2 mt-2">
    //               <p>
    //                 <strong>Name:</strong> {order.gig.title}
    //               </p>
    //               <p>
    //                 <strong>Category:</strong> {order.gig.category}
    //               </p>
    //               <p>
    //                 <strong>Price:</strong> {order.price}
    //               </p>
    //               <p>
    //                 <strong>Delivery Time:</strong> {order.gig.deliveryTime} days
    //               </p>
    //               <p>
    //                 <strong>Order Date:</strong> {formatDate(order.createdAt)}
    //               </p>
    //               <p>
    //                 <strong>Order Status:</strong>
    //                 <span
    //                   className={
    //                     order.isCompleted ? "text-green-600" : "text-yellow-600"
    //                   }
    //                 >
    //                   {order.isCompleted ? "Completed" : "Pending"}
    //                 </span>
    //               </p>
    //               <p>
    //                 <strong>Requested Date:</strong>{" "}
    //                 {formatDate(order.requestedDate)}
    //               </p>
    //             </div>
    //             <div className="mt-4">
    //               <Link
    //                 href={`/buyer/orders/messages/${order.id}`}
    //                 className="text-blue-600 hover:underline"
    //               >
    //                 Send Message
    //               </Link>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </>
    //   )}
    // </div>
    <div className="min-h-[80vh] my-20  px-4 md:px-32">
      <h2 className="text-2xl mt-20 font-bold text-center">Coming Soon</h2>
    </div>
  );
}

export default Orders;
