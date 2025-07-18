import { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaGoogle, FaUser, FaEnvelope, FaLock, FaCamera } from 'react-icons/fa';
import Lottie from 'lottie-react';
import LoginAnimation from '../../assets/loginScholarship.json'; 
import { AuthContext } from '../../Provider/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const { createUser, signInWithG } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGSign = () => {
    signInWithG()
      .then(() => {
        toast.success('Signed in with Google');
        navigate('/');
      })
      .catch(error => {
        console.error(error);
        toast.error('Google sign-in failed');
      });
  };

  
    const handleReg = (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const photoURL = form.photo.value;
  const password = form.password.value;

  
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordRegex.test(password)) {
    toast.error('Password must be at least 8 characters, include one uppercase letter and one number');
    return;
  }

 
  createUser(email, password)
    .then(() => {
    
      const newUser = {
        name,
        email,
        photoURL,
        role: 'user', 
        createdAt: new Date(),
      };

      fetch('https://scholarship-server-tan.vercel.app/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.insertedId) {
            toast.success('Account created & saved to database');
          } else {
            toast.info('Account created, user already exists in DB');
          }
          navigate('/');
        })
        .catch((err) => {
          console.error('Error saving user in DB:', err);
          toast.error('Account created but failed to save in DB');
        });
    })
    .catch((error) => {
      console.error('Registration error:', error);
      toast.error(error.message || 'Registration failed');
    });
};


  return (
    <div className="min-h-screen bg-base flex flex-col">
      <header className="py-12 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-teal-900">Join BeneNest Scholar</h1>
        <p className="mt-2 text-teal-800">Create your account to access global scholarship opportunities</p>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row items-center justify-center gap-6 px-4 pb-12">
        <div className='w-80 lg:w-[500px]'>
          <Lottie animationData={LoginAnimation} loop={true} />
        </div>

        <div className="card bg-base-100 w-full max-w-md shadow-2xl">
          <div className="card-body p-8">
            <form onSubmit={handleReg} className="space-y-5">

              <div className="form-control">
                <label className="label" htmlFor="name">
                  <span className="label-text flex items-center gap-2">
                    <FaUser className="text-[#254453]" />
                    Full Name
                  </span>
                </label>
                <input id="name" type="text" name="name" className="input input-bordered w-full" placeholder="John Doe" required />
              </div>

              <div className="form-control">
                <label className="label" htmlFor="email">
                  <span className="label-text flex items-center gap-2">
                    <FaEnvelope className="text-[#254453]" />
                    Email Address
                  </span>
                </label>
                <input id="email" type="email" name="email" className="input input-bordered w-full" placeholder="your@email.com" required />
              </div>

              <div className="form-control">
                <label className="label" htmlFor="photo">
                  <span className="label-text flex items-center gap-2">
                    <FaCamera className="text-[#254453]" />
                    Profile Photo URL
                  </span>
                </label>
                <input id="photo" type="text" name="photo" className="input input-bordered w-full" placeholder="https://example.com/photo.jpg" required />
              </div>

              <div className="form-control">
                <label className="label" htmlFor="password">
                  <span className="label-text flex items-center gap-2">
                    <FaLock className="text-[#254453]" />
                    Password
                  </span>
                </label>
                <input id="password" type="password" name="password" className="input input-bordered w-full" placeholder="********" required />
                <label className="label">
                  <span className="label-text-alt">Minimum 8 characters with 1 uppercase & number</span>
                </label>
              </div>

              <button type="submit" className="btn bg-[#254453] text-white btn-block mt-2">
                Create Account
              </button>

              <div className="divider">OR</div>

              <button onClick={handleGSign} type="button" className="btn btn-outline border-[#254453] btn-block gap-2">
                <FaGoogle className="text-[#254453]" />
                Sign up with Google
              </button>

              <div className="text-center mt-6">
                <p className="text-sm text-base-content/80">
                  Already have an account?{' '}
                  <Link to="/login" className="link text-[#254453] font-medium">
                    Sign In
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-sm text-teal-800">
        <p>
          By signing up, you agree to our{' '}
          <Link to="/terms" className="link link-hover">Terms</Link> and{' '}
          <Link to="/privacy" className="link link-hover">Privacy Policy</Link>
        </p>
      </footer>
    </div>
  );
};

export default Register;
