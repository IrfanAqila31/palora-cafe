import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed lg:px-20 top-0 left-0 w-full bg-orange-50/1 backdrop-blur-sm shadow-md z-100">
        <div className="container mx-auto flex items-center justify-between px-5 py-4">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold text-slate-100">
            Palora Cafe
          </a>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-8 text-slate-100 font-semibold">
            <li>
              <a href="#home" className="hover:text-orange- text-slate-100">
                Home
              </a>
            </li>
            <li>
              <a href="#produk" className="hover:text-orange- text-slate-100">
                About
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-orange- text-slate-100">
                Menu
              </a>
            </li>
            {/* <li>
              <a href="#produk" className="hover:text-orange- text-slate-100">
                Kontak
              </a>
            </li> */}
            {/* <li>
              <a href="#kontak" className="hover:text-orange-500">
                Kontak
              </a>
            </li> */}
          </ul>

          {/* MOBILE HAMBURGER */}
          <div className="md:hidden">
            <label>
              <div className="w-9 h-10 cursor-pointer flex flex-col items-center justify-center">
                <input className="hidden peer" type="checkbox" checked={open}
                onChange={() => setOpen(!open)}/>
                <div className="w-[50%] h-[2px] bg-slate-100 rounded-sm transition-all duration-300 origin-left translate-y-[0.45rem] peer-checked:rotate-[-45deg]"></div>
                <div className="w-[50%] h-[2px] bg-slate-100 rounded-md transition-all duration-300 origin-center peer-checked:hidden"></div>
                <div className="w-[50%] h-[2px] bg-slate-100 rounded-md transition-all duration-300 origin-left -translate-y-[0.45rem] peer-checked:rotate-[45deg]"></div>
              </div>
            </label>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {open && (
          <ul className="md:hidden bg-orange-50/10 backdrop-blur-sm shadow-sm border-t flex flex-col p-5 gap-5 text-slate-100 font-semibold">
            <li>
              <a href="#home" className="hover:text-orange-500 text-slate-100">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-orange-800 text-slate-100">
                About
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-orange-800 text-slate-100">
                Menu
              </a>
            </li>
            {/* <li>
              <a href="#about" className="hover:text-orange-800 text-slate-100">
                Kontak
              </a>
            </li> */}
            {/* <li>
              <a href="#kontak" className="hover:text-orange-500">
                Kontak
              </a>
            </li> */}
          </ul>
        )}
      </nav>
    </>
  );
}
