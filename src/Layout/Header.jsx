import { useState, useEffect, useContext, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { enablePageScroll, disablePageScroll } from "scroll-lock";
import { User, Menu, X } from "lucide-react";

// Components
import IconButton from "../General/IconButton";
import useScroll from "../hooks/use-scroll";
import useWindowSize from "../hooks/use-window-size";
import { AuthContext } from "../context/AuthContext"; 
import Logo from "/logo.png";

const Header = () => {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext); 
  const scrolled = useScroll(40);
  const size = useWindowSize();

  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const hideLinks =
    location.pathname === "/contact" ||
    location.pathname === "/team" ||
    location.pathname === "/about";

  // Toggle Mobile Menu
  const toggleMenu = () => {
    if (isOpen) {
      setIsOpen(false);
      enablePageScroll();
    } else {
      setIsOpen(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    const timeoutId = setTimeout(() => {
      setIsOpen(false);
      enablePageScroll();
      clearTimeout(timeoutId);
    }, 500);
  };

  // Close menus on window resize
  useEffect(() => {
    if (size.width > 849 && isOpen) {
      setIsOpen(false);
      enablePageScroll();
    }
  }, [isOpen, size]);

  // Close profile menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      className={`${
        scrolled
          ? "border-neutral-200 bg-white/50 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      } fixed top-0 z-30 w-full border-b`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="RentWheel Logo" className="w-[11rem] lg:w-[13rem]" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 md:flex">
          <ul className="flex items-center gap-5 lg:gap-6">
            {!hideLinks && (
              <>
                <li>
                  <a href="#car-models" className="text-base font-medium hover:text-color-50">Car Models</a>
                </li>
                <li>
                  <a href="#testimonial-section" className="text-base font-medium hover:text-color-50">Testimonial</a>
                </li>
              </>
            )}
            <li><Link to="/team" className="text-base font-medium hover:text-color-50">Team</Link></li>
            <li><Link to="/about" className="text-base font-medium hover:text-color-50">About</Link></li>
            <li><Link to="/contact" className="text-base font-medium hover:text-color-50">Contact</Link></li>
          </ul>
        </nav>

        {/* Auth Desktop */}
        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                <User className="w-5 h-5" />
                <span>{user.name}</span>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    My Profile
                  </Link>
                  <button
                    onClick={() => { logout(); setIsProfileOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-color-100 hover:underline">Sign In</Link>
              <Link to="/signup" className="px-4 py-2 bg-color-50 text-white rounded-lg hover:opacity-90">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <IconButton className="md:hidden" onClick={toggleMenu}>
          <Menu />
        </IconButton>

        {/* Mobile Navigation */}
        <div className={`${isOpen ? "left-0 bg-white/75" : "left-full"} fixed top-0 z-[100] h-screen w-full backdrop-blur-sm transition-all duration-500 ease-in-out`}>
          <nav className="inset-0">
            <IconButton className="!fixed right-5 top-4" onClick={toggleMenu}>
              <X className="!size-7" />
            </IconButton>

            <ul className="flex h-screen flex-col items-center justify-center gap-5">
              {!hideLinks && (
                <>
                  <li><a href="#car-models" className="text-xl font-medium" onClick={handleClick}>Car Models</a></li>
                  <li><a href="#testimonial-section" className="text-xl font-medium" onClick={handleClick}>Testimonial</a></li>
                </>
              )}
              <li><Link className="text-xl font-medium" to="/team" onClick={handleClick}>Team</Link></li>
              <li><Link className="text-xl font-medium" to="/about" onClick={handleClick}>About</Link></li>
              <li><Link className="text-xl font-medium" to="/contact" onClick={handleClick}>Contact</Link></li>

              {/* Auth Mobile */}
              <li className="mt-6">
                {user ? (
                  <div className="flex flex-col items-center gap-2">
                    <Link to="/profile" onClick={() => { toggleMenu(); }} className="text-lg font-medium flex items-center gap-2">
                      <User className="w-5 h-5" /> My Profile
                    </Link>
                    <button
                      onClick={() => { logout(); toggleMenu(); }}
                      className="px-6 py-2 bg-red-500 text-white rounded-lg"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <Link to="/login" onClick={handleClick} className="block text-lg font-medium text-color-50">Sign In</Link>
                    <Link to="/signup" onClick={handleClick} className="block text-lg font-medium text-color-50">Sign Up</Link>
                  </>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
