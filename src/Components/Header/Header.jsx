import React, { useContext } from 'react';
import { NavLink } from 'react-router'; 
import { AuthContext } from '../../Provider/AuthContext';

const Header = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => console.log('Signed out user'))
      .catch((error) => console.log(error));
  };

  const menuItems = (
    <>
      <li><NavLink to="/" className={({ isActive }) => isActive ? 'font-bold text-[#254453]' : ''}>Home</NavLink></li>
      <li><NavLink to="/scholarships" className={({ isActive }) => isActive ? 'font-bold text-[#254453]' : ''}>All Scholarship</NavLink></li>
      <li><NavLink to="/about" className={({ isActive }) => isActive ? 'font-bold text-[#254453]' : ''}>About</NavLink></li>
      <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'font-bold text-[#254453]' : ''}>Contact</NavLink></li>
      {user && (
        <li><NavLink to="/dashboard" className={({ isActive }) => isActive ? 'font-bold text-[#254453]' : ''}>Dashboard</NavLink></li>
      )}
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-base-100 border-b border-[#254453] px-4 lg:px-10">
     
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow bg-base-100 rounded-box w-52 border">
            {menuItems}
          </ul>
        </div>

          <NavLink to="/" className="btn btn-ghost normal-case ">
          <img src="/bene.png" alt="BeneNest Scholar" className="w-28 h-12 object-contain" /> 
        </NavLink>
      </div>
      
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">{menuItems}</ul>
      </div>

     
      <div className="navbar-end space-x-2">
        {user ? (
          <>
            <div className="tooltip tooltip-bottom" data-tip={user.displayName || 'User'}>
              <img
                src={user.photoURL}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-[#254453] cursor-pointer object-cover"
              />
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-sm bg-gradient-to-r from-[#254453] to-[#3c6477] text-white border-none hover:opacity-90"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn btn-outline btn-sm border-[#254453] text-[#254453] hover:bg-[#254453] hover:text-white">
              Login
            </NavLink>
            <NavLink to="/register" className="btn btn-outline btn-sm border-[#254453] text-[#254453] hover:bg-[#254453] hover:text-white">
              Register
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
