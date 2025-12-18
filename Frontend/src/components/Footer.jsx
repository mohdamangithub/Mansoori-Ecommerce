import { assets } from "../assets/assests";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm ">
        <div className="logo">
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia modi
            repellendus reiciendis esse ad! Non quasi, unde delectus saepe cum
            quo provident eveniet voluptates eaque, soluta quibusdam nisi sunt
            exercitationem.
          </p>
        </div>

        <div className="company">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="">Home</li>
            <li className="">About us</li>
            <li className="">Delivery</li>
            <li className="">Privacy policy</li>
          </ul>
        </div>

        <div className="contact">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="">+91-9795575914</li>
            <li className="">mansooriaman025@gmail.com</li>
          </ul>
        </div>
      </div>

      <div>
        <hr className="text-gray-200" />
        <p className="py-5 text-sm text-center">Copyright 2025@mansoori's - All Right Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
