import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

export default function Navbar() {
  const [toggle, setToggle] = useState(false);
  const showSideMenu = () => {
    setToggle(true);
  };
  const hideSideMenu = () => {
    setToggle(false);
  };
  return (
    <>
      <div
        className=" black-overlay h-full w-full fixed duration-500 md:hidden"
        onClick={hideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className=" w-full sm:w-[250px] sm:max-w-screen-sm h-full absolute
           bg-white duration-[600ms]"
          style={{ left: toggle ? "0" : "-100%" }}
        >
          <IoClose
            className="cursor-pointer ml-auto m-5 "
            onClick={hideSideMenu}
          />

          <ul className=" md:flex gap-5 pl-5 font-medium text-[16px] ">
            <li className="p-3  hover:text-[#fc8019] hover:bg-slate-200">
              Home
            </li>
            <li className="p-3  hover:text-[#fc8019] hover:bg-slate-200">
              Gallery
            </li>
            <li className="p-3  hover:text-[#fc8019] hover:bg-slate-200">
              Product
            </li>
            <li className="p-3  hover:text-[#fc8019] hover:bg-slate-200">
              Contact
            </li>
          </ul>
        </div>
      </div>
      <header className="p-[15px] shadow-xl">
        <div className="mx-w-[1200px] mx-auto flex items-center justify-between">
          <h1 className="font-extrabold text-2xl">LOGO</h1>

          <ul className=" hidden md:flex gap-5 ml-auto font-medium text-[16px] ">
            <li className="hover:text-[#fc8019]">Home</li>
            <li className="hover:text-[#fc8019]">Gallery</li>
            <li className="hover:text-[#fc8019]">Product</li>
            <li className="hover:text-[#fc8019]">Contact</li>
          </ul>
          <div
            className="md:hidden hover:text-[#fc8019] cursor-pointer"
            onClick={showSideMenu}
          >
            <IoMenu />
          </div>
        </div>
      </header>
    </>
  );
}
