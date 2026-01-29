import React from 'react'
import { FaWhatsapp, FaInstagram, FaTiktok } from 'react-icons/fa';

function Footer() {
    const year = new Date().getFullYear()
  return (
    <>
    <footer class="bg-[#1b0d14] text-[#fcf8fa] py-12 px-6">
        <div class="max-w-screen-xl mx-auto grid grid-cols-2 gap-8 mb-12">
            <div class="space-y-4">
                <h4 class="text-xs font-bold tracking-widest uppercase text-primary">Explore</h4>
                <ul class="space-y-2 text-sm font-light opacity-70">
                    <li><a href="#">Collections</a></li>
                    <li><a href="#">Shop All</a></li>
                    <li><a href="#">Bespoke Scents</a></li>
                    <li><a href="#">Stores</a></li>
                </ul>
            </div>
            <div class="space-y-4">
                <h4 class="text-xs font-bold tracking-widest uppercase text-primary">Support</h4>
                    <ul class="space-y-2 text-sm font-light opacity-70">
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Shipping</a></li>
                    <li><a href="#">Returns</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>
            </div>
        </div>
        <div class="max-w-screen-xl mx-auto pt-8 border-t border-white/10 flex flex-col items-center gap-6">
            <div class="flex gap-6">
                <span class="material-symbols-outlined opacity-70 cursor-pointer"><FaWhatsapp /></span>
                <span class="material-symbols-outlined opacity-70 cursor-pointer"><FaInstagram /></span>
                <span class="material-symbols-outlined opacity-70 cursor-pointer"><FaTiktok /></span>
            </div>
            <p class="text-[10px] tracking-widest uppercase opacity-40 font-sans">© {year} Lemba Orisa</p>
        </div>
    </footer>
      
    </>
  )
}

export default Footer
