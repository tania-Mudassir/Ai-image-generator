import React from 'react';
import { Link } from 'react-router-dom';

const Cancel = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-red-50 px-4">
      <h1 className="text-4xl font-bold text-red-600 mb-4">Payment Canceled ❌</h1>
      <p className="text-lg text-gray-700 mb-6">Your payment was not completed. Try again later.</p>
      <Link to="/" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition">
        Go Back Home
      </Link>
    </div>
  );
};

export default Cancel;
