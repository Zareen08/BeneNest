import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';
import { AuthContext } from '../../Provider/AuthContext';
import { toast } from 'react-toastify';
import Lottie from 'lottie-react';
import LoginAnimation from '../../assets/loginScholarship.json'; 

const Login = () => {
  const { user, signInUser, signInWithG } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGSign = () => {
    signInWithG()
      .then(() => {
        toast.success('Signed in with Google!');
        navigate('/');
      })
      .catch((error) => {
        console.error(error);
        toast.error('Google Sign-in failed');
      });
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then(() => {
        toast.success('Logged in successfully!');
        navigate('/');
      })
      .catch((error) => {
        console.error(error);
        toast.error(error.message || 'Login failed');
      });
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col">
      <header className="py-6 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-teal-900">Welcome to BeneNest Scholar</h1>
        <p className="text-teal-800">Login to explore global scholarship opportunities</p>
      </header>

      <main className="flex-grow flex flex-col md:flex-row items-center justify-center px-4 pb-12">
        <div className='w-80 md:w-[500px]'>
          <Lottie animationData={LoginAnimation} loop={true} />
        </div>

        {!user && (
          <div className="card w-full max-w-md bg-base-100 shadow-lg">
            <div className="card-body p-8">
              <form onSubmit={handleSignIn} className="space-y-6">
                <div className="form-control">
                  <label className="label" htmlFor="email">
                    <span className="label-text flex items-center gap-2">
                      <FaEnvelope className="text-[#254453]" />
                      Email Address
                    </span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="input input-bordered w-full"
                    placeholder="your@email.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="form-control">
                  <label className="label" htmlFor="password">
                    <span className="label-text flex items-center gap-2">
                      <FaLock className="text-[#254453]" />
                      Password
                    </span>
                  </label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    className="input input-bordered w-full"
                    placeholder="********"
                    required
                    autoComplete="current-password"
                  />
                  <label className="label">
                    <Link to="/forgot-password" className="label-text-alt link link-hover text-sm">
                      Forgot password?
                    </Link>
                  </label>
                </div>

                <button type="submit" className="btn bg-[#254453] text-white btn-block">
                  Sign In
                </button>

                <div className="divider">OR</div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleGSign}
                    className="btn w-full bg-[#254453] text-white hover:bg-[#1b3240]"
                  >
                    Sign in with Google
                  </button>
                </div>

                <div className="text-center mt-6">
                  <p className="text-sm">
                    New to BeneNest Scholar?{' '}
                    <Link
                      to="/register"
                      className="link text-[#254453] font-semibold flex justify-center items-center gap-1"
                    >
                      <FaUserPlus size={14} />
                      Create Account
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer className="py-4 text-center text-sm text-teal-800">
        <p>
          By continuing, you agree to our{' '}
          <Link to="/terms" className="link link-hover">Terms</Link> and{' '}
          <Link to="/privacy" className="link link-hover">Privacy Policy</Link>.
        </p>
      </footer>
    </div>
  );
};

export default Login;
