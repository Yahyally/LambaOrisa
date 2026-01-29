import React from 'react';

function PerfumeCard({ image, PerfumeName, Price }) {
  return (
    <div className="relative flex flex-col gap-4 min-w-[280px] group">

      {/* ─── THIS WRAPPER IS THE MOST IMPORTANT FIX ─── */}
      <div className="w-full aspect-[3/4] overflow-hidden rounded-xl shadow-sm bg-gray-50 dark:bg-gray-800">
        <img
          className="w-full h-full object-cover transition-transform group-hover:scale-[1.04] duration-300"
          src={image}
          alt={`${PerfumeName || 'Perfume'} bottle`}
        />
      </div>

      {/* Text block – now has proper space below the image */}
      <div className="px-4 pb-4 space-y-1.5">
        <p className="text-lg md:text-xl font-medium italic text-gray-900 dark:text-black">
          {PerfumeName || '—'}
        </p>

        <div className="flex justify-between items-center">
          <p className="text-xs font-sans tracking-wider uppercase text-[#9a4c73] dark:text-rose-300">
            Eau de Parfum
          </p>
          <p className="text-base font-bold text-gray-900 dark:text-black">
            ${Price ?? '—'}
          </p>
        </div>
      </div>

      {/* New badge */}
      <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/75 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase rounded shadow-sm text-gray-800 dark:text-gray-200">
        New
      </div>
    </div>
  );
}

export default PerfumeCard;