


import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";


const PlaneIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M21.432 3.518a1.5 1.5 0 0 0-1.94-1.94L2.029 7.421a.5.5 0 0 0 .149.932l6.883 2.151 2.151 6.883a.5.5 0 0 0 .932.149l5.843-17.463Z" />
    <path
      d="M10.5 13.5 15 9"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);




const userPicture = (
  <svg  xmlns="http://www.w3.org/2000/svg" 
  className="h-10 w-10"
    viewBox="0 0 488 488" 
    fill="none">
      
<path fill="#FFFFFF" opacity="1.000000" stroke="none" 
	d="
M332.000000,468.000000 
	C221.333328,468.000000 111.166664,468.000000 1.000000,468.000000 
	C1.000000,312.333344 1.000000,156.666672 1.000000,1.000000 
	C163.333328,1.000000 325.666656,1.000000 488.000000,1.000000 
	C488.000000,156.666672 488.000000,312.333344 488.000000,468.000000 
	C436.166656,468.000000 384.333344,468.000000 332.000000,468.000000 
M260.323303,442.917938 
	C265.752319,442.130524 271.232758,441.598328 276.602264,440.515656 
	C323.020416,431.156311 361.593231,408.499664 391.674988,371.836182 
	C419.079926,338.435181 433.605499,299.894165 435.728668,256.852509 
	C437.227203,226.473129 431.689667,197.250519 419.351135,169.329910 
	C403.349152,133.119324 378.806763,104.144829 345.473175,82.957535 
	C308.494415,59.453320 267.983490,49.157444 224.151978,52.874226 
	C174.068558,57.121151 131.284729,77.194382 97.344215,114.196701 
	C49.036690,166.862106 33.715431,228.670105 50.728748,297.958069 
	C59.936096,335.455719 79.818459,367.037811 108.431030,393.051819 
	C128.418732,411.224274 151.170319,424.720703 176.748016,433.393860 
	C203.603622,442.500366 231.156631,445.795959 260.323303,442.917938 
z"/>
<path fill="#9A9A9A" opacity="1.000000" stroke="none" 
	d="
M259.864990,442.949219 
	C231.156631,445.795959 203.603622,442.500366 176.748016,433.393860 
	C151.170319,424.720703 128.418732,411.224274 108.431030,393.051819 
	C79.818459,367.037811 59.936096,335.455719 50.728748,297.958069 
	C33.715431,228.670105 49.036690,166.862106 97.344215,114.196701 
	C131.284729,77.194382 174.068558,57.121151 224.151978,52.874226 
	C267.983490,49.157444 308.494415,59.453320 345.473175,82.957535 
	C378.806763,104.144829 403.349152,133.119324 419.351135,169.329910 
	C431.689667,197.250519 437.227203,226.473129 435.728668,256.852509 
	C433.605499,299.894165 419.079926,338.435181 391.674988,371.836182 
	C361.593231,408.499664 323.020416,431.156311 276.602264,440.515656 
	C271.232758,441.598328 265.752319,442.130524 259.864990,442.949219 
M138.578110,308.136688 
	C127.209366,327.158997 124.479874,347.861267 126.267151,369.645203 
	C202.309464,369.645203 277.975922,369.645203 354.532501,369.645203 
	C354.052887,360.159973 354.187531,350.995209 353.029816,341.996765 
	C348.300964,305.241394 320.563293,274.034210 284.566376,265.008362 
	C277.217804,263.165802 269.491455,262.150543 261.917664,262.021484 
	C243.944656,261.715271 225.792191,260.672668 208.015305,262.650879 
	C177.994339,265.991638 154.931030,281.702911 138.578110,308.136688 
M237.600235,126.032303 
	C205.201309,127.104881 178.688965,154.188629 178.089600,186.388535 
	C177.423477,222.173996 207.991928,252.267044 244.864594,249.255142 
	C275.909637,246.719269 301.183289,220.777588 301.847351,190.078339 
	C302.629364,153.925552 275.192169,126.155998 237.600235,126.032303 
z"/>
<path fill="#FEFEFE" opacity="1.000000" stroke="none" 
	d="
M138.774200,307.828857 
	C154.931030,281.702911 177.994339,265.991638 208.015305,262.650879 
	C225.792191,260.672668 243.944656,261.715271 261.917664,262.021484 
	C269.491455,262.150543 277.217804,263.165802 284.566376,265.008362 
	C320.563293,274.034210 348.300964,305.241394 353.029816,341.996765 
	C354.187531,350.995209 354.052887,360.159973 354.532501,369.645203 
	C277.975922,369.645203 202.309464,369.645203 126.267151,369.645203 
	C124.479874,347.861267 127.209366,327.158997 138.774200,307.828857 
z"/>
<path fill="#FEFEFE" opacity="1.000000" stroke="none" 
	d="
M238.076233,126.024429 
	C275.192169,126.155998 302.629364,153.925552 301.847351,190.078339 
	C301.183289,220.777588 275.909637,246.719269 244.864594,249.255142 
	C207.991928,252.267044 177.423477,222.173996 178.089600,186.388535 
	C178.688965,154.188629 205.201309,127.104881 238.076233,126.024429 
z"/>
</svg>
)

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <PlaneIcon className="h-8 w-8 text-brand-primary" />
            <span className="text-2xl font-bold text-brand-dark">Travel App</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-600 hover:text-brand-primary transition duration-150"
            >
              Home
            </Link>

            {!user && (
              <>
                <Link
                  to="/register"
                  className="text-gray-600 hover:text-brand-primary transition duration-150"
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-brand-primary transition duration-150"
                >
                  Login
                </Link>
              </>
            )}

            {user && user.isAdmin && (
              <Link
                to="/admin"
                className="text-gray-600 hover:text-brand-primary transition duration-150"
              >
                Admin
              </Link>
            )}

            {user && (
              <div className="flex items-center space-x-4 bg-slate-50  rounded-lg">


                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-brand-primary transition duration-150"
                >
                  Logout
                </button>
                
<div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                {user.picture ? (
                  <img
                  src="{user.picture}"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
                ) : (
                  userPicture
                )}
                </div>
                <div className="font-medium text-gray-700">
                <span>{user.name.split(" ")[0]}</span>
                </div>
              </div>

            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-brand-primary focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-2 space-y-2 px-2 pb-4">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            {!user && (
              <>
                <Link
                  to="/register"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
              </>
            )}

            {user && user.isAdmin && (
              <Link
                to="/admin"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Admin
              </Link>
            )}

            {user && (
              <button
                onClick={handleLogout}
                className="w-full bg-brand-secondary hover:bg-brand-primary text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
              >
                Logout
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
