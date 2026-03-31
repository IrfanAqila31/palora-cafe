import React from 'react';
import { CATEGORIES } from '../data/products';


const FilterSelect = ({ filter, onFilterChange }) => {
  return (
    <div className="relative group w-full md:w-auto">
      <label 
        htmlFor="category-filter" 
        className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 px-1"
      >
        Pilih Kategori
      </label>
      <div className="relative">
        <select
          id="category-filter"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="appearance-none w-full md:w-64 bg-white border border-slate-200 text-slate-800 py-3.5 px-6 pr-12 rounded-2xl shadow-md focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-bold text-sm md:text-base cursor-pointer"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id} className="text-slate-800 font-medium">
              {cat.label}
            </option>
          ))}
        </select>
        {/* Custom Arrow */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-orange-500 transition-colors duration-300">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FilterSelect;
