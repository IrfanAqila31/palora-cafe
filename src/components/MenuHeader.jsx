import React from 'react';


const MenuHeader = () => {
  return (
    <div className="relative  overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48 bg-[#33221A]">
     
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0">
        <svg 
          viewBox="0 0 1440 320" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-20 md:h-32"
          preserveAspectRatio="none"
        >
          <path 
            fill="#FFF7ED" 
            fillOpacity="1" 
            d="M0,288L60,250.7C120,213,240,139,360,144C480,149,600,235,720,234.7C840,235,960,149,1080,128C1200,107,1320,149,1380,170.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-5 relative z-10 text-center">
        <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
          <h2 className="text-3xl md:text-5xl font-black text-slate-100 lg:text-6xl mb-3 animate-fade-in-down drop-shadow-md">
            Menu Kami
          </h2>
          <p className="text-sm md:text-lg text-slate-300 font-medium leading-relaxed max-w-lg mx-auto animate-fade-in-up">
            Kami menghadirkan berbagai menu pilihan yang disiapkan dengan sepenuh hati. 
            Dari secangkir kopi yang menenangkan hingga roti lezat pendampingnya, 
            semuanya siap menemani waktu santai Anda. 😁
          </p>
        </div>
      </div>
    </div>
  );
};

export default MenuHeader;
