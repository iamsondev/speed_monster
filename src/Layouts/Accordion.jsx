import React from 'react';

const FaqAccordion = () => {
  return (
    <div className="w-11/12 max-w-3xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-10">Frequently Asked Questions</h2>

      <div className="join join-vertical bg-white rounded-2xl shadow-lg">
        <div className="collapse collapse-arrow join-item border border-blue-300 bg-blue-50">
          <input type="radio" name="faq-accordion" defaultChecked />
          <div className="collapse-title font-semibold text-blue-800">
            What makes Speed Monster different from others?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            Speed Monster provides ultra-fast, affordable, and user-focused internet packages for everyone, from casual users to pro gamers.
          </div>
        </div>

        <div className="collapse collapse-arrow join-item border border-green-300 bg-green-50">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title font-semibold text-green-800">
            How fast is the internet speed?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            All plans include up to 100Mbps for YouTube, Facebook, and BDIX for a smooth and seamless experience.
          </div>
        </div>

        <div className="collapse collapse-arrow join-item border border-yellow-300 bg-yellow-50">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title font-semibold text-yellow-800">
            Do I need to pay for installation?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            Yes, a one-time installation fee of ৳500 applies to all packages.
          </div>
        </div>

        <div className="collapse collapse-arrow join-item border border-pink-300 bg-pink-50">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title font-semibold text-pink-800">
            Can I upgrade or downgrade my plan?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            Yes! Contact our customer support anytime to switch your plan according to your current needs.
          </div>
        </div>

        <div className="collapse collapse-arrow join-item border border-purple-300 bg-purple-50">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title font-semibold text-purple-800">
            Is customer support available 24/7?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            Absolutely. Our friendly support team is ready to help you anytime, day or night.
          </div>
        </div>

        <div className="collapse collapse-arrow join-item border border-indigo-300 bg-indigo-50">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title font-semibold text-indigo-800">
            What is BDIX and why is it important?
          </div>
          <div className="collapse-content text-gray-700 text-sm">
            BDIX ensures blazing-fast access to local content. Speed Monster offers up to 100Mbps BDIX speeds in every package.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqAccordion;
