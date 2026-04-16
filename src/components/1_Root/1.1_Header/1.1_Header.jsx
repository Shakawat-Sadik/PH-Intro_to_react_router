import React from "react";
import "./1.1_Header.css";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <div className="">
      <div className="navbar bg-base-100 shadow-sm">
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/mobiles">Phones</NavLink>
                <ul className="p-2">
                  <li>
                    <NavLink to="/mobiles/PreAndroidPhones">Pre-Android Phones</NavLink>
                  </li>
                  <li>
                    <NavLink to="/mobiles/AndroidPhones">Android Phones</NavLink>
                  </li>
                </ul>
              </li>
              <li>
                <NavLink to="/laptops">Laptops</NavLink>
              </li>
              <li>
                <NavLink to="/quotes">Quotes</NavLink>
              </li>
            </ul>
          </div>
          <NavLink to="/users" className="btn btn-ghost text-xl">
            Rumbling
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <details>
                <summary>
                  <NavLink to="/mobiles">Phones</NavLink>
                </summary>
                <ul className="p-2 bg-base-100 w-40 z-1">
                  <li>
                    <NavLink to="">Pre-Android Phones</NavLink>
                  </li>
                  <li>
                    <NavLink to="">Android Phones</NavLink>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <NavLink to="/laptops">Laptops</NavLink>
            </li>
            <li>
              <NavLink to="/quotes">Quotes</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <NavLink to={`/cart`} className="btn btn-soft">
            Cart for users
          </NavLink>
        </div>
      </div>
      <h1>We'll be headstarting about my life from here</h1>
    </div>
  );
};

export default Header;
