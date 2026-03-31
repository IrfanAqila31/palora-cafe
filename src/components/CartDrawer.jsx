import React from 'react';

const CartDrawer = ({ cart, totalHarga, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 flex justify-end transition-opacity duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative w-full max-w-full sm:max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-left">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-orange-50 text-slate-800">
          <h3 className="text-xl font-bold">Pesanan Anda 🛒</h3>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-orange-50/50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
              <span className="text-6xl text-orange-200">🧺</span>
              <p className="text-lg font-medium text-slate-500 text-center px-4">Wah, keranjang masih kosong nih!</p>
              <button 
                onClick={onClose}
                className="text-orange-700 font-bold hover:underline"
              >
                Mulai Belanja Sekarang
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-4 items-center animate-fade-in animate-delay-[100ms]">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover rounded-lg border border-slate-100"
                    />
                  )}
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm md:text-base leading-tight">{item.name}</h4>
                    <p className="text-slate-500 text-xs md:text-sm">
                      {item.qty} porsi × Rp {item.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-orange-700 text-sm md:text-base">
                      Rp {(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-slate-200 shadow-inner">
            <div className="flex justify-between items-center mb-6 px-1">
              <span className="text-slate-600 font-bold">Total Pembayaran</span>
              <span className="text-2xl font-black text-orange-700">
                Rp {totalHarga.toLocaleString()}
              </span>
            </div>

            <button 
              className="w-full bg-orange-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-950/20 hover:bg-orange-800 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
              onClick={() => alert('Pesanan sedang dikirim ke dapur...')}
            >
              🚀 Kirim ke Dapur
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">
              Terima Kasih Telah Memilih Cafe Kita
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
