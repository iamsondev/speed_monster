import React from 'react';
import Navbar from '../Components/Header/Navbar';
import Login from '../Pages/Login';
import { Outlet } from 'react-router';

const AuthLayout = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className='w-11/12 mx-auto'>
        <Outlet></Outlet>
      </main>

    </div>
  );
};

export default AuthLayout;