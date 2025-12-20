import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assests";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm ">
        <div className="logo">
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            This e-commerce platform is designed to provide a smooth and secure
            shopping experience, offering a variety of products, easy
            navigation, and reliable order management. Our goal is to make
            online shopping simple, fast, and accessible for everyone.
          </p>
        </div>

        <div className="company">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <NavLink to="/">
              <li className="active:text-black hover:text-black">Home</li>
            </NavLink>
            <NavLink to="/about">
              <li className="active:text-black hover:text-black">About us</li>
            </NavLink>
            <Link to="/">
              <li className="active:text-black hover:text-black">Delivery</li>
            </Link>
            <Link to="/about">
              <li className="active:text-black hover:text-black">
                Privacy policy
              </li>
            </Link>
          </ul>
        </div>

        <div className="contact">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="text-black cursor-pointer mb-2 text-lg">
              Mohammad Aman
            </li>
            <li>
              <a
                href="tel:+919795575914"
                className="hover:text-black cursor-pointer underline  active:text-black"
              >
                +91-9795575914
              </a>
            </li>

            <li>
              <a
                href="mailto:mansooriaman025@gmail.com"
                className="hover:text-black cursor-pointer underline active:text-black"
              >
                mansooriaman025@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/mohammad-aman-%F0%9F%9A%80-4325bb23b/"
                className="hover:text-black active:text-black cursor-pointer underline"
                target="_blank"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="text-gray-200" />
        <p className="py-5 text-sm text-center">
          Copyright 2025@mansoori's - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
