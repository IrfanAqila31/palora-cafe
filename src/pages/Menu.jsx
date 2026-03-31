import { useState, useMemo } from "react";
import "../App.css";

// Data Import 
import { products } from "../data/products";

// Component Imports
import MenuHeader from "../components/MenuHeader";
import FilterSelect from "../components/FilterSelect";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";


export default function Menu() {
  const [filter, setFilter] = useState("all");
  const [qty, setQty] = useState({});
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = useMemo(() => {
    return filter === "all" 
      ? products 
      : products.filter((item) => item.category === filter);
  }, [filter]);

  const totalHarga = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  }, [cart]);

  const handleIncreaseQty = (name) => {
    setQty((prev) => ({ ...prev, [name]: (prev[name] || 0) + 1 }));
  };

  const handleDecreaseQty = (name) => {
    setQty((prev) => {
      const current = prev[name] || 0;
      if (current <= 0) return prev;
      return { ...prev, [name]: current - 1 };
    });
  };

  const handleAddToCart = (product) => {
    const currentQty = qty[product.name] || 0;
    if (currentQty === 0) return;

    setCart((prev) => {
      const existingItem = prev.find((item) => item.name === product.name);
      
      const newItem = {
        name: product.name,
        price: Number(product.price.replace(".", "")),
        qty: currentQty,
        image: product.image,
      };

      if (existingItem) {
        return prev.map((item) => (item.name === product.name ? newItem : item));
      }
      return [...prev, newItem];
    });

    setQty((prev) => ({ ...prev, [product.name]: 0 }));
  };

  const toggleCart = () => setShowCart(!showCart);

  return (
    <div id="produk" className="min-h-screen bg-orange-50 font-sans text-slate-800 selection:bg-orange-100 selection:text-orange-900">
      {/* 1. Header with Depth */}
      <MenuHeader />

      <main className="container mx-auto px-5 -mt-10 md:-mt-16 lg:max-w-7xl relative z-30">
        {/* 2. Professional Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-12 lg:px-20 animate-fade-in-up">
          <FilterSelect 
            filter={filter} 
            onFilterChange={setFilter} 
          />

          <button
            onClick={toggleCart}
            className="group relative bg-orange-700 text-white p-4 md:p-5 rounded-2xl shadow-xl shadow-orange-950/20 hover:bg-orange-800 hover:-translate-y-1 transition-all duration-300 w-full md:w-auto"
            aria-label="Toggle Shopping Cart"
          >
            <div className="flex items-center justify-center gap-3">
               <span className="text-2xl md:text-3xl">🛒</span>
               <div className="flex flex-col items-start pr-2">
                  <span className="text-[10px] font-bold uppercase opacity-70">Lihat Pesanan</span>
                  <span className="text-sm md:text-base font-black whitespace-nowrap">Rp {totalHarga.toLocaleString()}</span>
               </div>
            </div>
            
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white animate-bounce shadow-lg">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* 3. Elite Grid Layout */}
        {/* 3. Elite Grid Layout - No Container Style */}
        <section id="menu" className="mb-20 relative overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-10 justify-items-center">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item, idx) => (
                <ProductCard
                  key={`${item.name}-${idx}`}
                  item={item}
                  qty={qty[item.name]}
                  onIncrease={handleIncreaseQty}
                  onDecrease={handleDecreaseQty}
                  onAddToCart={handleAddToCart}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center animate-fade-in">
                <span className="text-6xl opacity-30">☕</span>
                <p className="text-xl font-bold text-slate-400 mt-4">Oops! Menu ini belum tersedia.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 4. Cart Side Drawer */}
      <CartDrawer 
        isOpen={showCart} 
        onClose={toggleCart} 
        cart={cart}
        totalHarga={totalHarga}
      />
    </div>
  );
}
