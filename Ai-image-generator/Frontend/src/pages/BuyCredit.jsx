// import React, { useContext } from 'react'
// import {assets, plans} from '../assets/assets'
// import { AppContext } from '../context/AppContext'
// import { loadStripe } from '@stripe/stripe-js';
// import { motion } from 'framer-motion'

// const stripePromise = loadStripe('pk_test_51RpnzMEHsIpzq9UcFoVQKOedMph9b3hS7QOtv53AtqlzgsMr6ck344hUMAtFkZIiMFId3FIldIbYVT7GRM3pFRrq00PnC7CdBZ');

// const BuyCredit = () => {

// const handleBuy = async (price) => {
//     const stripe = await stripePromise;

//     const response = await axios.post('http://localhost:5000/api/payment/create-checkout-session', {
//       price,
//     });

//     const session = response.data;

//     await stripe.redirectToCheckout({ sessionId: session.id });
//   };

//   const {user} = useContext(AppContext)

//   return (
//     <motion.div 
//     initial={{opacity:0.2, y:100}}
//     transition={{duration:1}}
//     whileInView={{opacity:1, y:0 }}
//     viewport={{once: true}}

//     className='min-h-[80vh] text-center pt-14 mb-10'>
//         <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
//         <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>Choose the Plan</h1>

// <div className='flex flex-wrap justify-center gap-6 text-left'>
//   {plans.map((item, index)=>(
// <div   key={index} 
// className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all'>
// <img width={40}  src={assets.logo_icon} alt="" />
// <p className=' mt-3 mb-1 font-semibold'>{item.id}</p>
// <p className=' text-sm'>{item.desc}</p>
// <p className='mt-6'>
//   <span className='text-3xl font-medium'>${item.price} </span>/ {item.credits} credits</p>
//   <button className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52'>{user ? 'Purchase' : 'Get Started'}</button>
// </div>
//   ))}
// </div>


//     </motion.div>
//   )
// }

// export default BuyCredit


import React, { useContext } from 'react';
import { assets, plans } from '../assets/assets';
import { AppContext } from '../context/AppContext';
import { loadStripe } from '@stripe/stripe-js';
import axios from 'axios'; // ✅ Add this import
import { motion } from 'framer-motion';

const stripePromise = loadStripe('pk_test_51RpnzMEHsIpzq9UcFoVQKOedMph9b3hS7QOtv53AtqlzgsMr6ck344hUMAtFkZIiMFId3FIldIbYVT7GRM3pFRrq00PnC7CdBZ');

const BuyCredit = () => {
  const { user } = useContext(AppContext);

  const handleBuy = async (price) => {
    if (!user) {
      alert("Please log in first.");
      return;
    }

    try {
      const stripe = await stripePromise;

      const response = await axios.post('http://localhost:4000/api/payment/create-checkout-session', {
        price,
      });

      const session = response.data;

      await stripe.redirectToCheckout({ sessionId: session.id });
    } catch (error) {
      console.error('Stripe checkout error:', error);
      alert("Payment error. Try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className='min-h-[80vh] text-center pt-14 mb-10'
    >
      <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
      <h1 className='text-center text-3xl font-medium mb-6 sm:mb-10'>Choose the Plan</h1>

      <div className='flex flex-wrap justify-center gap-6 text-left'>
        {plans.map((item, index) => (
          <div
            key={index}
            className='bg-white drop-shadow-sm border rounded-lg py-12 px-8 text-gray-600 hover:scale-105 transition-all'
          >
            <img width={40} src={assets.logo_icon} alt="" />
            <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'>
              <span className='text-3xl font-medium'>${item.price}</span> / {item.credits} credits
            </p>
            <button
              onClick={() => handleBuy(item.price)} // ✅ Bind button to handler
              className='w-full bg-gray-800 text-white mt-8 text-sm rounded-md py-2.5 min-w-52'
            >
              {user ? 'Purchase' : 'Get Started'}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default BuyCredit;
