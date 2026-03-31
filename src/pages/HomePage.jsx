import "../App.css";

/**
 * HomePage Page Component - Classic Creamy Edition
 * Reverted to the original bright and welcoming aesthetic with mobile-friendly adjustments.
 */
export default function HomePage() {
  return (
    <>
      <section
        id="home"
        className="relative min-h-[600px] md:min-h-[650px] flex items-center bg-yellow-600 bg-[url('/img/bg.png')] bg-cover lg:bg-position-[center_75%] bg-position-[70%_center]"
      >
        {/* Soft Overlays for Text Readability */}
        <div className="absolute inset-0 bg-linear-to-t from-[#33221A]/90 via-[#33221A]/40 to-transparent"></div>
        <div className="absolute inset-0 bg-linear-to-t from-[#33221A] via-transparent"></div>

        <div className="container mx-auto relative px-5 z-10 pt-20 md:pt-0">
          <div className="w-full md:w-1/2 lg:pl-20 space-y-4 md:space-y-6">
            <h2 className="text-lg font-bold text-slate-200 lg:text-2xl animate-fade-in-down">
              Hii👋
            </h2>
            <h1 className="text-3xl font-black text-white mb-2 md:text-5xl lg:text-6xl drop-shadow-lg leading-tight animate-fade-in">
              Selamat Datang di <span className="text-orange-400">Palora Cafe</span>
            </h1>
            <p className="text-sm md:text-lg font-medium text-slate-200 drop-shadow-md max-w-md animate-fade-in-up">
              Nikmati perpaduan rasa kopi pilihan dan suasana yang hangat hanya di Palora Cafe. 
              Tempat terbaik untuk bersantai dan berbagi cerita.
            </p>
            <div className="pt-4">
              <a
                href="#menu"
                className="animate-bounce text-sm md:text-base font-bold bg-orange-700 hover:bg-orange-800 text-white py-3 px-8 rounded-full inline-block shadow-xl shadow-orange-950/20 transition duration-300"
              >
                Pesan Sekarang
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
