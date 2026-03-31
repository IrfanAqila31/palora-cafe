import React from 'react';


const ProductCard = ({ item, qty, onIncrease, onDecrease, onAddToCart }) => {
  return (
    <div className="group w-full max-w-[185px] md:max-w-xs bg-orange-100 rounded-2xl border border-slate-200 p-3 md:p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-28 md:h-52 object-cover rounded border border-slate-200 group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2 right-2 bg-amber-900 text-white text-[10px] md:text-sm font-bold px-2 py-1 rounded-lg shadow-lg">
          Rp {item.price}
        </span>
      </div>

      {/* Product Info */}
      <div className="mt-3 text-center md:text-left flex-1">
        <h3 className="text-sm md:text-lg font-bold text-slate-700 line-clamp-2">
          {item.name}
        </h3>
      </div>

      {/* Controls */}
      <div className="mt-4 space-y-4">
        <div className="flex justify-center items-center gap-3">
          <button
            onClick={() => onDecrease(item.name)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-300 text-slate-700 font-bold hover:bg-slate-400 active:scale-95 transition-all"
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span className="min-w-[20px] text-center font-bold text-lg text-slate-800">
            {qty || 0}
          </span>

          <button
            onClick={() => onIncrease(item.name)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-amber-900 text-white font-bold hover:bg-amber-800 active:scale-95 transition-all"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          onClick={() => onAddToCart(item)}
          disabled={!qty}
          className={`w-full py-2.5 rounded-full text-xs md:text-sm font-bold shadow-lg transition-all duration-300 ${
            qty 
              ? 'bg-amber-900 text-white hover:bg-amber-800' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
          }`}
        >
          Tambah ke Pesanan
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
