import React, { Suspense } from 'react';
import Category from '../Components/Category/Categories/';

const LeftAside = () => {
  return (
    <div>
      <Suspense fallback={<h1>Loading.....</h1>}>
        <Category></Category>
      </Suspense>
    </div>
  );
};

export default LeftAside;