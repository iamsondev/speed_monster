import React from 'react';
import { Link } from 'react-router';

const Register = () => {
  return (
    <div className="hero">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold mb-10 text-cyan-500">Please Register!</h1>

        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body">
            <fieldset className="fieldset">
              {/* name */}
              <label className="label text-md font-semibold">Name</label>
              <input type="text" name='name' className="input" placeholder="your name" />
              {/* photo url */}
              <label className="label text-md font-semibold">Photo URL</label>
              <input type="text" name='photo' className="input" placeholder="photo url" />
              {/* email */}
              <label className="label text-md font-semibold">Email</label>
              <input type="email" name='email' className="input" placeholder="Email" />
              {/* password */}
              <label className="label text-md font-semibold">Password</label>
              <input type="password" name='password' className="input" placeholder="Password" />
              <button className="btn btn-neutral mt-4">Login</button>
              <p className='text-sm'>Already have an account? Please <Link to="/auth/login"><span className='link link:hover text-blue-500 font-semibold'>Login</span></Link></p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;