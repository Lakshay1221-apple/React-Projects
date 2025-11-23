import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const { navigate , isEducator} = useContext(AppContext);
  const location = useLocation();

  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();
  const { isSignedIn } = useUser();

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-300 py-4 transition-all duration-300 ${
        // keep a subtle translucent background + blur on the course list page
        isCourseListPage
          ? "bg-white/75 backdrop-blur-md shadow-sm"
          : "bg-transparent backdrop-blur-md"
      }`}
    >
     
      <Link to="/" onClick={() => navigate("/")}>
        <img
          src={assets.logo}
          alt="Logo"
          className="w-28 lg:w-32 cursor-pointer hover:opacity-80 transition-opacity"
        />
      </Link>

      
      <div className="flex items-center gap-6 text-gray-700">
        
        {isSignedIn && (
          <div className="flex items-center gap-6">
            <button className="hover:text-blue-600 transition-colors duration-200" onClick = {() => {navigate("/educator")}}>
              {isEducator ? "Educator Dashoard" : "Become Educator"}
            </button>
            |
            <Link
              to="/my-enrollments"
              className="hover:text-blue-600 transition-colors duration-200"
            >
              My Enrollments
            </Link>
          </div>
        )}

       
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Create Account
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
