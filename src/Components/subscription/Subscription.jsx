import React from 'react';
import { useParams } from 'react-router';

const Subscription = () => {
  const {id} = useParams();
  console.log(id)
  return <div>Subscription - {id}</div>
  
};

export default Subscription;