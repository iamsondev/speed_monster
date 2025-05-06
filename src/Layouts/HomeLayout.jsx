import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Header/Navbar';
import Footer from '../Components/Footer/Footer';


const HomeLayout = () => {
  return (
    <div>
        <header>
           <Navbar></Navbar>
        </header>
         <Outlet></Outlet>
        <footer>
             <Footer></Footer>
        </footer>
    </div>
  );
};

export default HomeLayout;