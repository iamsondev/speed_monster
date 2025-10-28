import React, { use, } from 'react';
import { Link, useNavigate, } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
  const navigate = useNavigate();
  const {createUser, setUser, updateUser} = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    // console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    // console.log({name, photo, email, password});

    createUser(email, password)
     .then((result) => {
      const user = result.user;
      // console.log(user)

      updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        navigate("/");
      })
      .catch((error) => {
        // console.log(error);
        setUser(user);
      });
  })
  .catch((error) => {
    alert(error.message);
  });
};

  return (
    <div className="hero">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold mb-10 text-cyan-500">Please Register!</h1>

        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleRegister} className="card-body">
            <fieldset className="fieldset">
              {/* name */}
              <label className="label text-md font-semibold">Name</label>
              <input type="text" name='name' className="input" placeholder="your name" required/>
              {/* photo url */}
              <label className="label text-md font-semibold">Photo URL</label>
              <input type="text" name='photo' className="input" placeholder="photo url" required />
              {/* email */}
              <label className="label text-md font-semibold">Email</label>
              <input type="email" name='email' className="input" placeholder="Email" required/>
              {/* password */}
              <label className="label text-md font-semibold">Password</label>
              <input type="password" name='password' className="input" placeholder="Password" required/>
              <button type='submit' className="btn btn-neutral mt-4">Register</button>
              <p className='text-sm'>Already have an account? Please <Link to="/auth/login"><span className='link link:hover text-blue-500 font-semibold'>Login</span></Link></p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;