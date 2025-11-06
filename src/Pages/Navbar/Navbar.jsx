import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Auth/AuthContext";

const Navbar = () => {
  const { logOut, user } = use(AuthContext);
  const links = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-black font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-black font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
          to="/books"
        >
          All Books
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-black font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
          to="/profile"
        >
          Profile
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-black font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
          to="/creatBook"
        >
          Creat Book
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "text-black font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
          to="/myBids"
        >
          My Bids
        </NavLink>
      </li>
    </>
  );
  const handleLogOut = (event) => {
    event.preventDefault();
    logOut()
      .then((result) => {
        console.log(result.user);
      })
      .catch((err) => {
        console.log(err.message);
      });
  };
  return (
    <div className="w-full shadow-sm">
      <div className="navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Books Collection</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end gap-2">
          {user ? (
            <button onClick={handleLogOut} className="btn">
              LogOut
            </button>
          ) : (
            <Link to="/auth/login">Login</Link>
          )}
          <Link to="/auth/signUp">Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
