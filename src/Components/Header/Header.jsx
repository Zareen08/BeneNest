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
      <li>
        <NavLink to="/" className={({ isActive }) => isActive ? 'font-bold text-teal-600' : ''}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/scholarships" className={({ isActive }) => isActive ? 'font-bold text-teal-600' : ''}>
          All Scholarship
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'font-bold text-teal-600' : ''}>
          About
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={({ isActive }) => isActive ? 'font-bold text-teal-600' : ''}>
          Contact
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'font-bold text-teal-600' : ''}>
            Dashboard
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm border-b-2 border-teal-600">
      <div className="navbar-start">
        <img src="/bene.png" alt="BeneNest Scholar" className="btn btn-ghost text-xl w-28 h-16" />
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">
          {menuItems}
        </ul>
      </div>

      <div className="navbar-end space-x-2 pr-4">
        {user ? (
          <>
            <div className="tooltip tooltip-bottom" data-tip={user.displayName || 'User'}>
              <img
                src={user.photoURL}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-teal-600 cursor-pointer"
              />
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-sm bg-gradient-to-r from-teal-600 to-teal-400 text-white hover:bg-teal-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="btn border-teal-600 btn-xs lg:btn-md">Login</NavLink>
            <NavLink to="/register" className="btn border-teal-600 btn-xs lg:btn-md">Register</NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
