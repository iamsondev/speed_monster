import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../Components/Header/Navbar';
import Footer from '../Components/Footer/Footer';
import Slider from '../Components/Banner/Slider';
import Subscription from '../Components/subscription/Subscription';
import LeftAside from './LeftAside';
import RightAside from './RightAside';
import Loading from '../Pages/Loading';
import Accordion from './Accordion';
import Coverage from './Coverage';


const HomeLayout = () => {
  const { state } = useNavigation();
  return (
    <div>
      <div className='bg-gradient-to-t from-[#536976] to[#292E49]'>
        <header>
          <Navbar></Navbar>
          <Slider></Slider>
        </header>
        <main className='w-11/12 mx-auto grid grid-cols-12 gap-4'>
          <aside className='col-span-2'>
            <LeftAside></LeftAside>
          </aside>
          <section className='col-span-10'>
            {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
          </section>


        </main>
        <section className='grid grid-cols-10'>
          <section className='col-span-6'>
            <Accordion></Accordion>
          </section>
          <aside className='col-span-4'>
            <Coverage></Coverage>
          </aside>

        </section>
      </div>


      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;