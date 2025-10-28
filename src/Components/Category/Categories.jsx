import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch("/categories.json")
 .then(res => res.json());
const Categories = () => {
  const categories = use(categoryPromise)
  // console.log(categories)
  return (
    <div>
          <p>All categories {categories.length}</p>
          <div  className='grid grid-cols-1 gap-3 mt-5 mb-10 border-0'>
            {
              categories.map((category) => <NavLink key={category.id} className={"btn border-0 hover:bg-orange-400 hover:text-white"} to={`/category/${category.id}`}>{category.name}</NavLink>)
            }
          </div>
    </div>
  );
};

export default Categories;