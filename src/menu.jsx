import { useState } from "react";
import "./App.css";
export default function Produk() {
  const products = [
    {
      image: "/img/kopi1.jpg",
      name: "Cappuccino",
      price: "30.000",
      category: "kopi",
    },
    {
      image: "/img/cafe-latte.jpg",
      name: "Cafe Latte",
      price: "25.000",
      category: "kopi",
    },
    {
      image: "/img/butterscotch.jpg",
      name: "Butterscotch",
      price: "30.000",
      category: "kopi",
    },
    {
      image: "/img/caramel-macchiato.jpg",
      name: "Caramel Macchiato",
      price: "40.000",
      category: "kopi",
    },
    {
      image: "/img/vanilla-latte.jpg",
      name: "Vanilla Latte",
      price: "25.000",
      category: "kopi",
    },
    {
      image: "/img/salted-caramel.jpg",
      name: "Salted Caramel",
      price: "32.000",
      category: "kopi",
    },
    {
      image: "/img/iced-espresso.jpg",
      name: "Iced Espresso",
      price: "45.000",
      category: "kopi",
    },
    {
      image: "/img/iced-matcha-latte.jpg",
      name: "Iced Matcha Latte",
      price: "36.000",
      category: "kopi",
    },
    {
      image: "/img/hot-espresso.jpg",
      name: "Hot Espresso",
      price: "24.000",
      category: "kopi",
    },
    {
      image: "/img/hot-americano.jpg",
      name: "Hot Americano",
      price: "26.000",
      category: "kopi",
    },

    // non makanan
    {
      image: "/img/roti/croissant.jpg",
      name: "Croissan Original",
      price: "37.000",
      category: "roti",
    },
    {
      image: "/img/roti/croissan-butter.jpg",
      name: "Croissan Butter",
      price: "40.000",
      category: "roti",
    },
    {
      image: "/img/roti/croissant-coklat.jpg",
      name: "Croissan Coklat Almond",
      price: "60.000",
      category: "roti",
    },
    {
      image: "/img/roti/croissan-almond.jpg",
      name: "Croissan Almond",
      price: "55.000",
      category: "roti",
    },
    {
      image: "/img/roti/caramel-brownis.jpg",
      name: "Salted Caramel Brownis",
      price: "47.000",
      category: "roti",
    },

    {
      image: "/img/roti/cupcake.jpg",
      name: "Cupcake",
      price: "35.000",
      category: "roti",
    },

    // es
     {
      image: "/img/es/sunset-kiss.jpeg",
      name: "Sunset Kiss",
      price: "38.000",
      category: "es",
    },
     {
      image: "/img/es/sunny-day.jpeg",
      name: "Sunny Day",
      price: "43.000",
      category: "es",
    },
     {
      image: "/img/es/tropical-peachy.jpeg",
      name: "Tropical Peachy",
      price: "42.000",
      category: "es",
    },
     {
      image: "/img/es/strawberry-majito.jpeg",
      name: "Strawberry Mojito",
      price: "45.000",
      category: "es",
    },
     {
      image: "/img/es/lime-mojito.jpeg",
      name: "Lime Mojito",
      price: "45.000",
      category: "es",
    },
     {
      image: "/img/es/blue-mojito.jpeg",
      name: "Blue Mojito",
      price: "45.000",
      category: "es",
    },

    // makanan
    {
      image: "/img/makanan/nasi-goreng.jpeg",
      name: "Nasi Goreng Kampung",
      price: "38.000",
      category: "makanan",
    },
    {
      image: "/img/makanan/soto-banjar.jpeg",
      name: "Soto Banjar",
      price: "28.000",
      category: "makanan",
    },
    {
      image: "/img/makanan/nasi-bakar.jpeg",
      name: "Nasi Bakar (Ayam, Cumi, Tongkol)",
      price: "35.000",
      category: "makanan",
    },
  ];
  const [filter, setFilter] = useState("all");
  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((item) => item.category === filter);

  return (
    <>
      <section id="menu" className="pb-20 lg:pb-32 bg-orange-50 ">
        
        <svg className="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#33221a" fill-opacity="1" d="M0,288L60,250.7C120,213,240,139,360,144C480,149,600,235,720,234.7C840,235,960,149,1080,128C1200,107,1320,149,1380,170.7L1440,192L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path></svg>
        <div className="container mx-auto">
          <div className="flex flex-wrap">
            <div className="w-full px-5 mb-10 text-center">
              <div className="max-w-xl justify-center mx-auto text-center mb-40">
                <h2 className="text-2xl font-bold text-slate-300 mt-2 lg:text-4xl mb-3">
                  Menu Kami
                </h2>
                <p className="text-sm text-slate-300">
                  Kami menghadirkan berbagai menu pilihan yang disiapkan dengan
                  sepenuh hati. Dari secangkir kopi yang menenangkan hingga roti
                  lezat pendampingnya, semuanya siap menemani waktu santai Anda. 😁
                </p>
              </div>
              {/* Filter Button */}
              <div className="flex justify-start mb-8 lg:px-20">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-40 bg-transparent py-2 border-slate-100 text-slate-100 border-b-2 focus:outline-none font-medium text-start"
                >
                  <option
                    className="text-slate-600 font-medium text-xs md:text-xs lg:text-base"
                    value="all"
                  >
                    All
                  </option>
                  <option
                    className="text-slate-600 font-medium text-xs md:text-xs lg:text-base"
                    value="kopi"
                  >
                    Coffe
                  </option>
                  <option
                    className="text-slate-600 font-medium text-xs md:text-xs lg:text-base"
                    value="roti"
                  >
                    Pastry
                  </option>
                  <option
                    className="text-slate-600 font-medium text-xs md:text-xs lg:text-base"
                    value="es"
                  >
                    Non-Coffe
                  </option>
                  <option
                    className="text-slate-600 font-medium text-xs md:text-xs lg:text-base"
                    value="makanan"
                  >
                    Food
                  </option>
                </select>
              </div>

              {/* Scroll Area */}
              <div className="scroll-area w-full flex flex-wrap justify-center lg:px-20">
                <div className="overflow-y-auto  no-scrollbar max-h-150 bg-[#33221A] md:p-5 p-2 rounded-lg w-full shadow-lg inset-shadow-sm">
                  <div className="flex flex-wrap gap-5 lg:gap-4 w-full justify-center lg:justify-center py-3">
                    {filteredProducts.map((item, idx) => (
                      <div
                        key={idx}
                        className="md:w-60 md:h-70 lg:h-80 w-35 bg-orange-100 rounded-lg border border-slate-200 p-3 shadow-md hover:shadow-xl transition duration-300"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-28 md:h-50 object-cover rounded border border-slate-200"
                        />

                        <h3 className="text-sm font-semibold text-slate-700 mt-2">
                          {item.name}
                        </h3>

                        <p className="text-orange-600 text-sm font-bold mt-1">
                          Rp {item.price}
                        </p>
                        <div className="mt-3 ">
                          <a
                            className="bg-amber-900 text-xs py-1 px-3 lg:text-sm lg:py-2 rounded-full text-white hover:bg-amber-950 transition duration-300"
                            href="#"
                          >
                            Pesan Sekarang
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
