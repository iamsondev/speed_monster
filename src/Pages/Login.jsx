import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
  const [error, setError] = useState("");
  const [resetMsg, setResetMsg] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { signIn, signInWithGoogle, resetPassword } = useContext(AuthContext);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setResetMsg("");

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then(() => {
        navigate(location.state || "/");
      })
      .catch((err) => {
        setError(err.code);
      });
  };

  const handleResetPassword = () => {
    const emailInput = document.querySelector("input[name='email']");
    const email = emailInput?.value;

    if (!email) {
      setError("Please enter your email to reset password.");
      return;
    }

    resetPassword(email)
      .then(() => {
        setResetMsg("Password reset email sent!");
        setError("");
      })
      .catch((err) => {
        setResetMsg("");
        setError(err.code);
      });
  };

  return (
    <div className="hero min-h-screen">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold mb-10 text-cyan-500">Please Login now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleLogin} className="card-body">
            <fieldset className="fieldset space-y-2">
              <label className="label">Email</label>
              <input type="email" name='email' className="input input-bordered" placeholder="Email" required />
              <label className="label">Password</label>
              <input type="password" name='password' className="input input-bordered" placeholder="Password" required />

              <div className="mt-2">
                <button type="button" onClick={handleResetPassword} className="link link-hover text-sm text-blue-600">
                  Forgot password?
                </button>
              </div>

              {error && <p className='text-red-500 mt-2'>{error}</p>}
              {resetMsg && <p className='text-green-500 mt-2'>{resetMsg}</p>}

              <button type="submit" className="btn btn-neutral mt-4">Login</button>
              <button type="button" onClick={signInWithGoogle} className="btn btn-accent mt-2">Login with Google</button>

              <p className="text-sm mt-2 text-center">
                Don't have an account? Please{" "}
                <Link to="/auth/register">
                  <span className="link text-blue-500 font-semibold">Register</span>
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
