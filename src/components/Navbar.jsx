import { useState, useEffect } from "react";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
  ];

  return (
    <>
      <nav 
        className={`px-5 fixed left-0 w-full z-100 transition-all duration-300 border-b ${
          scrolled 
            ? "top-0 py-3 bg-white/90 backdrop-blur-md border-slate-200 shadow-md" 
            : "top-0 py-5 bg-transparent border-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 lg:px-20">
          {/* Logo */}
          <a href="#home" className={`text-xl md:text-2xl font-black transition-colors duration-300 drop-shadow-sm ${scrolled ? 'text-slate-800' : 'text-white'}`}>
            Palora <span className="text-orange-600 underline decoration-orange-600/30 decoration-4">Cafe.</span>
          </a>

          {/* DESKTOP MENU */}
          <ul className={`hidden md:flex gap-10 font-bold uppercase text-xs tracking-widest transition-colors duration-300 ${scrolled ? 'text-slate-800' : 'text-slate-50'}`}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="hover:text-orange-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* MOBILE HAMBURGER */}
          <div className="md:hidden">
            <button 
              onClick={() => setOpen(!open)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none bg-orange-100/50 rounded-xl border border-orange-200"
              aria-label="Toggle Menu"
            >
              <div className={`w-6 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-4 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${open ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}></div>
            </button>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        <div className={`md:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-xl ${open ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="flex flex-col p-6 gap-6 text-slate-700 font-bold uppercase text-sm tracking-widest">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  onClick={() => setOpen(false)}
                  className="block hover:text-orange-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
