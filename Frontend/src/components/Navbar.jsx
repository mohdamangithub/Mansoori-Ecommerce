import { useContext, useEffect, useRef, useState } from "react";
import { assets } from "../assets/assests";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
const Navbar = ({ inputRef }) => {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const {
    setShowSearch,
    getCartCount,
    token,
    setToken,
    setCartItems,
    navigate,
    user,
    setUser,
  } = useContext(ShopContext);
  const handleSearchClick = () => {
    navigate("/collection");
    setShowSearch(true);
    // ❌ Focus yahan mat karo — navigation ke baad input mount hoga
  };

  //fetch userName

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken("");
    setUser("");
    setCartItems({});
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [menuOpen]);

  return (
    <div className="sticky  top-0  z-30 bg-white flex items-center justify-between py-6 font-medium">
      <Link to="/">
        <img src={assets.logo} className="w-36" alt="" />
      </Link>

      <ul className="hidden sm:flex items-center gap-5 text-sm text-gray-700">
        <NavLink to="/" className={`flex flex-col items-center gap-1`}>
          <p>HOME</p>
          <hr className="hidden w-3/4 border-none h-0.5 bg-gray-700" />
        </NavLink>
        <NavLink
          to="/collection"
          className={`flex flex-col items-center gap-1`}
        >
          <p>COLLECTION</p>
          <hr className="hidden w-3/4 border-none h-0.5 bg-gray-700" />
        </NavLink>
        <NavLink to="/about" className={`flex flex-col items-center gap-1`}>
          <p>ABOUT</p>
          <hr className="hidden w-3/4 border-none h-0.5 bg-gray-700" />
        </NavLink>
        <NavLink to="/contact" className={`flex flex-col items-center gap-1`}>
          <p>CONTACT</p>
          <hr className="hidden w-3/4 border-none h-0.5 bg-gray-700" />
        </NavLink>
        <a
          href="http://localhost:5174"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-white bg-black hover:bg-gray-600 active:bg-gray-600 transition-all border border-gray-300 px-4 py-1 rounded-full"
        >
          ADMIN PANEL
        </a>
      </ul>

      <div className="flex items-center gap-6">
        <img
          onClick={handleSearchClick}
          src={assets.search_icon}
          className="w-5 cursor-pointer"
          alt=""
        />
        <div
          ref={dropdownRef}
          className="group relative"
          onClick={(e) => {
            e.stopPropagation();
            if (token) setMenuOpen((prev) => !prev);
            else navigate("/login");
          }}
        >
          <img
            src={assets.profile_icon}
            className="w-5 cursor-pointer"
            alt=""
          />

          {/* -----Drop Down Menu------- */}
          {token && (
            <div
              className={`
        absolute right-0 pt-4 dropdown-menu
        md:hidden
        ${menuOpen ? "block" : "hidden"}
        md:group-hover:block
      `}
              onClick={(e) => e.stopPropagation()} // 👈 important
            >
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
                <p
                  onClick={() => {
                    navigate("/");
                    setMenuOpen(false); // ✅ close
                  }}
                  className="cursor-pointer flex flex-col items-center gap-1 text-black capitalize mb-4"
                >
                  <img className="w-8" src={assets.user_icon} alt="" />
                  {user}
                </p>

                <p
                  onClick={() => {
                    navigate("/orders");
                    setMenuOpen(false); // ✅ close
                  }}
                  className="cursor-pointer hover:text-black active:text-black"
                >
                 My Orders
                </p>

                <p
                  onClick={() => {
                    logout();
                    setMenuOpen(false); // ✅ close
                  }}
                  className="cursor-pointer hover:text-black active:text-black"
                >
                  Logout
                </p>
              </div>
            </div>
          )}
        </div>

        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-5 min-w-5" alt="" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
            {getCartCount()}
          </p>
        </Link>
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden "
          alt=""
        />
      </div>

      {/* Sidebar Menu for small screen */}
      <div
        className={`fixed top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer border-b active:text-black hover:text-black"
          >
            <img className="h-4 rotate-180" src={assets.back_icon} alt="" />
            <p>Back</p>
          </div>
          <NavLink
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-2 pl-6 border-b ${
                isActive
                  ? "bg-black text-white"
                  : " bg-transparent text-gray-600"
              }`
            }
            to="/"
          >
            HOME
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-2 pl-6 border-b ${
                isActive
                  ? "bg-black text-white"
                  : " bg-transparent text-gray-600"
              }`
            }
            to="/collection"
          >
            COLLECTION
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-2 pl-6 border-b ${
                isActive
                  ? "bg-black text-white"
                  : " bg-transparent text-gray-600"
              }`
            }
            to="/about"
          >
            ABOUT
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className={({ isActive }) =>
              `py-2 pl-6 border-b ${
                isActive
                  ? "bg-black text-white"
                  : " bg-transparent text-gray-600"
              }`
            }
            to="/contact"
          >
            CONTACT
          </NavLink>
          <div className="flex justify-center">
            <a
              href={import.meta.env.VITE_ADMIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-8 left t text-sm text-white text-center bg-black hover:bg-gray-600 active:bg-gray-600 transition-all border border-gray-300 px-8 py-3 rounded-full"
            >
              ADMIN PANEL
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
