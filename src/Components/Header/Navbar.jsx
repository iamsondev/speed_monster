import React from 'react';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm flex justify-between w-11/12 mx-auto my-2">
      <div>
        <a className="text-2xl"><span className='text-cyan-500'>S p e e d </span></a><span className='text-amber-400 text-2xl'>Mo n s t e r</span>
      </div>
      <div>
           <ul  className='flex flex-row gap-5'>
               <li>Home</li>
               <li>About</li>
               <li>Services</li>
           </ul>
      </div>
    <div>
         
         <button className='btn'>Login</button>
    </div>
    </div>
  );
};

export default Navbar;