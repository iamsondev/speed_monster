import React from 'react';
import { Rocket, Wifi, ShieldCheck, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen px-6 py-12 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-extrabold text-blue-700 text-center mb-10">About Speed Monster</h1>

        <p className="text-lg text-gray-700 text-center mb-14">
          <strong>Speed Monster</strong> is your trusted internet service provider, delivering high-speed, secure, and reliable broadband solutions 
          for homes, gamers, students, and businesses across the country.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
            <div className="flex items-center gap-4 mb-4">
              <Users className="text-blue-600 w-8 h-8" />
              <h2 className="text-2xl font-semibold text-gray-800">Who We Are</h2>
            </div>
            <p className="text-gray-600">
              Speed Monster was founded with a bold mission: to close the digital divide and connect people to the power of the internet.
              Our commitment is to deliver fast, fair, and flexible internet to everyone—from casual browsers to tech-savvy professionals.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
            <div className="flex items-center gap-4 mb-4">
              <Rocket className="text-blue-600 w-8 h-8" />
              <h2 className="text-2xl font-semibold text-gray-800">Why Choose Us</h2>
            </div>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Diverse packages tailored for every lifestyle</li>
              <li>Up to <strong>100Mbps</strong> on all major platforms</li>
              <li>Transparent pricing with no hidden fees</li>
              <li>Responsive customer support, always available</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
            <div className="flex items-center gap-4 mb-4">
              <ShieldCheck className="text-blue-600 w-8 h-8" />
              <h2 className="text-2xl font-semibold text-gray-800">Our Promise</h2>
            </div>
            <p className="text-gray-600">
              We don’t just provide internet—we provide peace of mind. With Speed Monster, expect <strong>speed without limits</strong>,
              <strong> support without delay</strong>, and <strong>service without compromise</strong>.
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
            <div className="flex items-center gap-4 mb-4">
              <Wifi className="text-blue-600 w-8 h-8" />
              <h2 className="text-2xl font-semibold text-gray-800">Our Services</h2>
            </div>
            <p className="text-gray-600 mb-2">
              We offer a wide range of Wi-Fi plans:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li><strong>Home Lite</strong> – for everyday browsing</li>
              <li><strong>Gaming Storm</strong> – for zero-lag play</li>
              <li><strong>Startup Speed</strong> – for entrepreneurs</li>
              <li><strong>Campus Connect</strong> – for students & teachers</li>
              <li><strong>Infinity Max</strong> – for heavy users</li>
              <li><strong>Weekend Flex</strong> – for short-term needs</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-12">
          <h3 className="text-2xl font-semibold text-blue-700 mb-2">Join the Speed Revolution</h3>
          <p className="text-gray-600 text-lg">
            Switch to Speed Monster today and experience the internet like never before.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
