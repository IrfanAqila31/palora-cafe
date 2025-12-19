import "./App.css";

export default function HomePage() {
  return (
    <>
      <section
        id="home"
        className="relative flex items-center bg-yellow-600 bg-[url('/img/bg.png')] h-[650px] bg-cover lg:bg-[position:center_75%]  bg-[position:70%_center]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#33221A] via-[#33221A]/80 to-[#33221A]/5"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#33221A] via-transparent"></div>

        <div className="container md:mx-auto relative">
          <div className="w-full px-5 md:w-1/2 lg:pl-20">
            <h2 className="text-base font-semibold text-slate-200 lg:text-xl">
              Hii👋
            </h2>
            <h2 className="text-3xl font-bold text-slate-200 mb-2 md:text-4xl text-shadow-lg/10">
              Selamat Datang di Palora Cafe
            </h2>
            <p className="text-sm font-normal text-slate-200 md:text-md text-shadow-lg/10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel,
              molestias earum rerum delectus dolorum impedit.
            </p>
            <div>
              <a
                href="#menu"
                className="animate-bounce text-sm font-medium border border-orange-700 py-2 px-5 rounded-4xl inline-block mt-7 text-slate-200 hover:bg-orange-800 hover:text-white transition duration-300"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
          {/* <div className="w-full px-5 md:w-1/2 mt-20 lg:mt-0 self-center lg:px-20">
              <img src="/img/kopi.png" alt="kopi" className="drop-shadow-xl" />
              
            </div> */}
        </div>
      </section>
    </>
  );
}
