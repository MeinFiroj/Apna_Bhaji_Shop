import React from "react";
import { useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "pending",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9ssfdsfdfd8f8fdf",
      Customer_Name: "Firoj Ashpak Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "delivered",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "confirmed",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
    {
      orderId: "sdf9sd8f8fdf",
      Customer_Name: "Firoj Shaikh",
      Phone: "8767876787",
      Total_Amount: "455",
      Status: "cancelled",
      Date: "20-5-2026",
      address: "Vallabh nagar",
      // order: {
      //   tomato: "2kg",
      //   potato: "3kg",
      // },
    },
  ]);

  const viewOrder = (orderId) =>{
    console.log(orderId, 'from Orders.jsx')
  }

  return (
    <section id="orders" className="page overflow-hidden">
      <h2>Orders</h2>
      <p className="text-sm leading-3 text-(--text-clr)">Manage all customers orders</p>
      <div className="mt-5 mb-3 border border-gray-300 px-2 py-1 rounded shadow-lg md:py-4 md:px-3">
        <span className="font-medium text-sm md:text-[16px] text-(--text-clr)">All Orders ({orders.length})</span>
      </div>
      <div className="overflow-auto pb-10">
        <table className="w-full">
          <thead className="">
            <tr className="text-nowrap ">
              <th>Order ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => {
              return (
                <tr key={index}>
                  <td>{order.orderId}</td>
                  <td>{order.Customer_Name}</td>
                  <td>{order.Phone}</td>
                  <td>₹ {order.Total_Amount}</td>
                  <td className={order.Status}>{order.Status}</td>
                  <td>{order.Date}</td>
                  <td className="cursor-pointer" onClick={()=> viewOrder(order.orderId)}>View</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Orders;
