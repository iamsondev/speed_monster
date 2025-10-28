import React from 'react';
import { FaCheck, FaMarkdown } from 'react-icons/fa';
import { Link } from 'react-router';

const SubscriptionDetailsCard = ({ plan }) => {
  // console.log(plan);
  return (
    <div>
      <h1 className='text-3xl text-center font-bold'>Plan Details</h1>
      <div className='text-center flex flex-col items-center justify-center py-10 m-10 space-y-3 bg-gradient-to-b from-[#1CB5E0] to-[#000046] rounded-2xl'>
        <p className='text-2xl text-yellow-300 font-bold'>{plan.title}</p>
        <p className='animate-pulse'><span className='text-7xl font-bold text-white'>{plan.mbps}</span> <span className='text-4xl font-semibold text-yellow-300'>mbps</span></p>
        <p className='text-xl font-semibold text-white'>UNLIMITED TRAFFIC</p>
        <p className='text-xl text-red-500 bg-white w-60 font-bold rounded-2xl'> {plan.youtube_speed} <span className='text-red-500 font-bold'>YouTube </span></p>
        <p className='text-xl text-amber-50 bg-amber-400 w-60 font-bold rounded-2xl'>{plan.facebook_speed}  <span className='text-blue-500 font-bold'>Facebook</span></p>
        <p className='text-xl text-white bg-red-500 w-60 font-bold rounded-2xl'>{plan.bdix_speed} <span className='font-bold text-white'> BDIX</span></p>
        <br />

        <p className='text-3xl font-bold text-yellow-300 animate-bounce'>{plan.price} Tk/month</p>
        <br />


        <p className='bg-red-600 text-white font-semibold w-60 rounded-xl'>{plan.vat} VAT included</p>
        <p className='text-white bg-green-600 w-60 rounded-md font-semibold'> Installation Charge: {plan.installation_fee}</p>
        <p className='text-white'>Description : {plan.details}</p>
      </div>
       <div>
           <Link to="/"><button className='btn btn-primary mb-5'>Back</button></Link>
       </div>
    </div>
  );
};

export default SubscriptionDetailsCard;