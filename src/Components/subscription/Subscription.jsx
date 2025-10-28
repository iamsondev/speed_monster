import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import SubscriptionCard from '../SubscriptionCard/SubscriptionCard';

const Subscription = () => {
  const [subscription, setSubscription] = useState([]);
  const { id } = useParams();
  const data = useLoaderData();
  // console.log(id, data)
  useEffect(() => {
    if (id == "0") {
      setSubscription(data);
      return;
    }
    else {
      const filteredSub = data.filter((plan) => plan.category_id == id);
      setSubscription(filteredSub);
    }

  }, [data, id])
  return (
    <div>
      <h2>Total - {subscription.length}plan found</h2>
      <div className='grid md:grid-col-1 lg:grid-cols-3'>
          {
            subscription.map((plan) => <SubscriptionCard key={plan.id} plan={plan}></SubscriptionCard>)
          }
      </div>

    </div>
  )

};

export default Subscription;