// import React from 'react';
// import { Link } from 'react-router-dom';

// const Success = () => {
//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center bg-green-200 px-4">
//       <h1 className="text-4xl font-bold text-green-600 mb-4">Payment Successful 🎉</h1>
//       <p className="text-lg text-gray-700 mb-6">Thank you! Your payment has been completed.</p>
//       <Link to="/" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition">
//         Go Back Home
//       </Link>
//     </div>
//   );
// };

// export default Success;

// frontend/src/pages/Success.jsx
import { useEffect, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

const Success = () => {
  const { user, token, setUser } = useContext(AppContext)
  const location = useLocation()

  useEffect(() => {
    const updateCredits = async () => {
      try {
        const sessionId = new URLSearchParams(location.search).get('session_id')
        if (!sessionId) return

        const res = await axios.post(
          'http://localhost:5000/api/payment/verify-payment',
          { sessionId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        // Update user credits in context
        if (res.data?.credits) {
          setUser(prev => ({
            ...prev,
            credits: res.data.credits,
          }))
        }
      } catch (err) {
        console.error('Payment verification failed', err)
      }
    }

    updateCredits()
  }, [location, token, setUser])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-100 px-4 text-center">
      <h1 className="text-4xl font-bold text-green-700 mb-4">Payment Successful!</h1>
      <p className="text-gray-700 text-lg mb-6">Thank you for your purchase. Your credits have been added.</p>
      <Link
        to="/dashboard"
        className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
      >
        Go to Dashboard
      </Link>
    </div>
  )
}

export default Success
