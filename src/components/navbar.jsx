import React from 'react'
import { FaBeer,FaBars,FaSearch,FaShoppingBag } from 'react-icons/fa';

function navbar() {
  return (
    <nav className='flex flex-row items-center justify-between text-2xl p-3'>
        <FaBars />
        <h1>Lamba Orisa</h1>

        <div className='flex gap-3'>
            <FaSearch />
            <FaShoppingBag />
        </div>

    </nav>
  )
}

export default navbar
