import React, { useState } from 'react';

const Coverage = () => {
  const [area, setArea] = useState('');
  const [result, setResult] = useState(null);

  const handleCheck = () => {
    if (area.trim()) {
      setResult(`✅ Yes! Speed Monster is available in ${area}. Enjoy super-fast internet!`);
    } else {
      setResult(null);
    }
  };

  return (
    <div className="w-11/12 max-w-4xl mx-auto my-16 p-10 bg-gradient-to-br from-sky-100 via-indigo-100 to-purple-100 rounded-3xl shadow-xl border border-blue-200">
      <h2 className="lg:text-4xl font-extrabold text-center text-indigo-700 mb-4">
        Check Coverage in Bangladesh
      </h2>
      <p className="text-center text-lg text-gray-600 mb-8">
        Speed Monster proudly offers high-speed internet all across Bangladesh — from cities to villages.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter your area (e.g., Dinajpur, Bogura, Comilla)"
          className="input input-bordered input-primary w-full"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <button onClick={handleCheck} className="btn btn-primary font-bold px-6">
          Check
        </button>
      </div>

      {result && (
        <div className="bg-green-100 text-green-800 p-4 rounded-lg border border-green-300 font-medium mb-8">
          {result}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-center font-semibold">
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-4 rounded-xl shadow-md">Dhaka</div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 rounded-xl shadow-md">Chittagong</div>
        <div className="bg-gradient-to-r from-green-500 to-green-700 text-white py-4 rounded-xl shadow-md">Sylhet</div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-4 rounded-xl shadow-md">Khulna</div>
        <div className="bg-gradient-to-r from-pink-500 to-pink-700 text-white py-4 rounded-xl shadow-md">Rajshahi</div>
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white py-4 rounded-xl shadow-md">Barisal</div>
        <div className="bg-gradient-to-r from-rose-500 to-rose-700 text-white py-4 rounded-xl shadow-md">Rangpur</div>
        <div className="bg-gradient-to-r from-cyan-500 to-teal-600 text-white py-4 rounded-xl shadow-md">Mymensingh</div>
      </div>

      <p className="mt-10 text-center text-sm text-gray-500">
        Need help confirming your address? <span className="text-indigo-600 font-semibold">Contact our team</span> anytime!
      </p>
    </div>
  );
};

export default Coverage;
