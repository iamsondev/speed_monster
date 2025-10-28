import React, { use } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa6';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Provider/AuthProvider';


const Navbar = () => {
  const {user, logout} = use(AuthContext);
  const handleLogout = () => {
    // console.log("log out");
    logout().then(()=>{
      alert("You logged out!!")
    })
    .catch((error)=> {
        console.log(error)
    });
  }
  return (
    <div className="navbar bg-base-100 shadow-sm flex justify-between w-11/12 mx-auto my-2">
      <div>
        <a className="lg:text-2xl"><span className='text-cyan-500'>S p e e d </span></a><span className='text-amber-400 lg:text-2xl'>Mo n s t e r</span>
      </div>
   
      <div>
           <ul  className='flex flex-row gap-5'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/">Services</NavLink>
               
           </ul>
      </div>
    <div className='flex items-center justify-around gap-3'>
    <div className='text-black'> {user && user.email}</div>

    <div>
          {user && user.photoURL ? (
            <img className="w-10 h-10 rounded-full" src={user.photoURL} alt="User" />
          ) : (
            <img
              className="w-10 h-10 rounded-full"
              src="https://i.ibb.co/Jw9VB1T/download.png"
              alt="Default User"
            />
          )}
        </div>
      {
         user ? (<button onClick={handleLogout} className='btn bg-amber-500 text-white'>Logout</button>) :(<Link to="/auth/login"><button className='btn bg-amber-500 text-white'>Login</button></Link>)
      }
         
    </div>
    </div>
  );
};

export default Navbar;