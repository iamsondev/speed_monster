import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Header/Navbar';
import Footer from '../Components/Footer/Footer';
import Slider from '../Components/Banner/Slider';
import Subscription from '../Components/subscription/Subscription';
import LeftAside from './LeftAside';
import RightAside from './RightAside';


const HomeLayout = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
        <Slider></Slider>
      </header>
      <main className='w-11/12 mx-auto grid grid-cols-12 gap-4'>
        <aside className='col-span-2'>
          <LeftAside></LeftAside>
        </aside>
        <section className='col-span-8'>
          <Outlet></Outlet>
        </section>
        <aside className='col-span-2'>
          <RightAside></RightAside>
        </aside>
      </main>

      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;