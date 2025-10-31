import axios from "axios";
import React from "react";

const Home = ({ products }) => {
  const handleCheckout = async (product) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/create-checkout-session",
        { product }
      );
      window.location.href = response.data.url;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Stripe Store</h1>
      <div className="grid grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow rounded-lg p-6">
            <img src={product.image} alt={product.name} />
            <h2 className="text-2xl font-semibold text-gray-800">
              {product.name}
            </h2>
            <p className="text-gray-600">${product.price}</p>
            <button
              onClick={() => handleCheckout(product)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-800"
            >
              Buy now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
