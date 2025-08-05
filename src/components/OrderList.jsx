import React from "react";

const OrderList = () => {
  const orders = [
    {
      id: 1,
      user: {
        name: "Ali Khan",
        email: "ali@example.com",
        phone: "03001234567",
      },
      products: [
        { name: "Laptop", quantity: 1 },
        { name: "Mouse", quantity: 2 },
      ],
      payment: "Paid via JazzCash",
    },
    {
      id: 2,
      user: {
        name: "Sara Ahmed",
        email: "sara@example.com",
        phone: "03111234567",
      },
      products: [{ name: "Shirt", quantity: 3 }],
      payment: "Cash on Delivery",
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Order List</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders available.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border p-4 rounded shadow-sm bg-white">
              <div className="mb-2">
                <span className="font-semibold">Order ID:</span>
              </div>

              <div className="mb-2">
                <span className="font-semibold">Customer:</span> {order.user.name} <br />
                <span className="text-sm text-gray-600">{order.user.email}</span> <br />
                <span className="text-sm text-gray-600">{order.user.phone}</span>
              </div>

              <div className="mb-2">
                <span className="font-semibold">Products:</span>
                <ul className="list-disc pl-6">
                  {order.products.map((p, idx) => (
                    <li key={idx}>
                      {p.name} (x{p.quantity})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-semibold">Payment:</span> {order.payment}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderList;
