import React from 'react';
import { Link } from 'react-router';

const Login = () => {
  return (
    <div className="hero">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold mb-10 text-cyan-500">Please Login now!</h1>
          
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body">
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input type="email" name='email' className="input" placeholder="Email" />
              <label className="label">Password</label>
              <input type="password" name='password' className="input" placeholder="Password" />
              <div><a className="link link-hover">Forgot password?</a></div>
              <button className="btn btn-neutral mt-4">Login</button>
              <button className='btn btn-accent'>Login with Google</button>
              <p className='text-sm'>Don't have an account? Please <Link to="/auth/register"><span className='link link:hover text-blue-500 font-semibold'>Register</span></Link></p>
              
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;