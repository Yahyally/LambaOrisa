import React from 'react';
import Data from '../data.json';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import { IoArrowBackSharp } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

function AllPerfumes() {
    const navigate = useNavigate()
  return (
    
    <>
    
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center p-4 justify-between max-w-3xl mx-auto">
          {/* Back button */}
          <div 
            className="text-black flex size-10 shrink-0 items-center justify-start cursor-pointer"
            onClick={() => navigate(-1)}
            >
            <IoArrowBackSharp size={24} />
            </div>
          {/* Title */}
          <h2 className="text-black text-lg font-bold leading-tight tracking-tight flex-1 text-center">
            Fragrance Collection
          </h2>

          {/* Cart button */}
          <div className="flex size-10 items-center justify-end">
            <button className="relative flex items-center justify-center text-black">
              <FaShoppingBag size={22} />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-white font-bold">
                3
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto pb-20">
        <div className="px-4 py-6">
          {/* Search bar */}
          <label className="flex flex-col min-w-40 h-12 w-full mb-6">
            <div className="flex w-full items-stretch rounded-xl h-12 shadow-sm border border-gray-200 focus-within:border-primary/50 transition">
              <div className="text-gray-500 flex items-center justify-center pl-4 bg-gray-50 rounded-l-xl">
                <FaSearch size={18} />
              </div>
              <input
                className="flex-1 px-3 text-gray-900 placeholder-gray-500 bg-white focus:outline-none text-base rounded-r-xl"
                placeholder="Search brands, notes, or scents..."
                value=""
              />
            </div>
          </label>

          {/* Grid of perfume cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 px-1">
            {Data.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                  <img
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    src={item.image}
                    alt={`${item.name || 'Perfume'} bottle`}
                    loading="lazy"
                  />
                </div>

                {/* Details */}
                <div className="p-3 flex flex-col gap-1">
                  <p className="text-gray-900 text-base font-medium leading-tight line-clamp-2">
                    {item.name}
                  </p>
                  <p class="text-slate-900 dark:text-black text-base font-bold leading-tight">{item.subTitle}</p>

                  <div className="flex items-center justify-between mt-1">
                    <p className="text-primary font-bold text-lg">
                      ${item.price}
                    </p>
                    <span className="text-gray-500 text-xs font-medium">
                      EDP
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default AllPerfumes;