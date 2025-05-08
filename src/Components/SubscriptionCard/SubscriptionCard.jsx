import React from 'react';

const SubscriptionCard = ({ plan }) => {
  return (
    <div
    className="hero w-[370px] m-2"
    style={{
      backgroundImage: `url(${plan.thumbnail_url})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="hero-overlay bg-opacity-100"></div>
    <div className="hero-content text-neutral-content text-center">
      <div className="max-w-md">
        <h1 className="mb-5 text-xl font-bold text-yellow-400">{plan.title}</h1>
        <p className='text-4xl text-emerald-300 font-bold'>{plan.price}</p>
        <p className="mb-5 text-4xl font-bold text-yellow-300 ">
          {plan.mbps}Mbps
        </p>
        <button className="btn btn-primary bg-[]">Get Started</button>
      </div>
    </div>
  </div>
  );
};

export default SubscriptionCard;