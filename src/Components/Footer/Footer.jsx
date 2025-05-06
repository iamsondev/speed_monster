import React from 'react';
import { FaFacebook, FaGithub, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal bg-gray-100 text-neutral-content p-10 flex justify-around">
      <aside>
        <div>
          <a className="text-2xl"><span className='text-cyan-500'>S p e e d </span></a><span className='text-amber-400 text-2xl'>Mo n s t e r</span>
        </div>
      </aside>
      <nav>
        <h6 className="footer-title font-semibold text-blue-600">S o c i a l</h6>
        <div className="grid grid-flow-col gap-4">
          <a>
            <FaXTwitter size={25} color='black'/>
          </a>
          <a>
            <FaGithub size={25} color='black'/>
            
          </a>
          <a>
            <FaFacebook size={25} color='blue'/>
          </a>
        </div>
      </nav>
      <div className='text-black'>
           <p>Terms and condition</p>
            <p>Privacy policy</p>
            <p>@2025 all rights reserved by us</p>
      </div>
    </footer>
  );
};

export default Footer;