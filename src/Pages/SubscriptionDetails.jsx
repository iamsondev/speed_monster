import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Header/Navbar';
import SubscriptionDetailsCard from './SubscriptionDetailsCard';
import { useLoaderData, useParams } from 'react-router';
import RightAside from '../Layouts/RightAside';

const SubscriptionDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [plan, setPlan] = useState({});
  // console.log(data,id,plan)

  useEffect(() => {
    const planDetails = data.find((singlePlan) => singlePlan.id == id);
    setPlan(planDetails);
  }, [data, id])
  return (
    <div>
      <header>
        <Navbar />
      </header>

      <main className="w-11/12 mx-auto grid grid-cols-12 gap-4 mt-6">
        {/* Left Side */}
        <section className="col-span-12 md:col-span-8">
          <SubscriptionDetailsCard plan={plan} />
        </section>

        {/* Right Side */}
        <aside className="col-span-12 md:col-span-4">
          <RightAside />
        </aside>
      </main>
    </div>
  );
};

export default SubscriptionDetails;