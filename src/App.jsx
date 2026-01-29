import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import bg from './assets/image.png';
import Navbar from './components/Navbar';
import PerfumeCard from './components/PerfumeCard';
import Footer from './components/Footer';
import Data from './data.json';
import AllPerfumes from './pages/AllPerfumes';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-white">
      {isHome && <Navbar />}

      <main className="flex-grow">
        <Routes>
          
          {/* Home page */}
          <Route
            path="/"
            element={
              <>
                {/* Hero section */}
                <section className="relative">
                  <img
                    src={bg}
                    alt="Elegant perfume background with rose and dark tones"
                    className="w-full h-[70vh] md:h-[85vh] object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-center px-5 sm:px-8">
                    <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic tracking-tight drop-shadow-2xl">
                      The Essence of Elegance
                    </h1>
                    <p className="text-white/90 mt-5 text-sm sm:text-base md:text-lg tracking-widest uppercase">
                      Signature Rose Noire
                    </p>
                    <Link
                      to="/all-perfumes"
                      className="mt-8 px-9 py-4 bg-white text-black font-semibold uppercase tracking-wider rounded-lg hover:bg-gray-100 transition shadow-md active:scale-95"
                    >
                      Shop Now
                    </Link>
                  </div>
                </section>

                {/* Featured Scents */}
                <section className="max-w-screen-xl mx-auto mt-10 md:mt-16 px-4 sm:px-6 lg:px-8">
                  <div className="flex items-end justify-between mb-6">
                    <div>
                      <div>
                        <span class="text-primary text-xs font-bold tracking-[0.2em] uppercase">Curated</span>
                        <h2 class="text-[#1b0d14] dark:text-black text-3xl font-display italic">Featured Scents</h2>
                      </div>
                    </div>
                    <Link
                      to="/all-perfumes"
                      className="text-sm sm:text-base text-gray-700 dark:text-black hover:text-primary  underline-offset-4 decoration-primary/30 hover:decoration-primary transition"
                    >
                      View All →
                    </Link>
                  </div>

                  <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden px-4 py-6 gap-6">
                    {Data.slice(0, 4).map((item) => (
                      <PerfumeCard
                        key={item.id}
                        image={item.image}
                        PerfumeName={item.name}
                        Price={item.price}
                        // Consider also passing: id={item.id}  → so card can link to /perfume/:id
                      />
                    ))}
                  </div>
                </section>
              
                {/* ← Add your "Our Story", "Subscribe", testimonials, etc. sections here */}

                <section className='bg-primary/5 dark:bg-primary/10 py-16 mt-12 px-6'>
                    <div className='max-w-screen-xl mx-auto flex flex-col items-center gap-8 text-center'>
                      <div className="space-y-4 max-w-md">
                        <span class="text-primary text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
                        <h2 class="text-[#1b0d14] dark:text-black text-4xl font-display italic leading-tight">A Legacy of Artisanal Craftsmanship</h2>
                        <p class="text-sm font-sans leading-relaxed text-black dark:text-black">
                            Since 2025, our house has been dedicated to the preservation of rare botanicals. Every bottle is a testament to the patient art of slow distillation, hand-poured in the heart of Provence using traditional methods passed down through four generations.
                        </p>
                      </div>
                      <div className='w-full max-w-sm aspect-video rounded-xl bg-center bg-cover shadow-2xl'>
                        <img
                          src={bg}
                          alt="Elegant perfume background with rose and dark tones"
                          className="object-cover"
                        />

                      </div>
                      <button class="border border-primary text-primary text-xs font-bold tracking-[0.2em] uppercase px-8 py-3 rounded-full mt-4 hover:bg-primary hover:text-white transition-colors">
                        Discover More
                      </button>

                    </div>

                </section>

                <section class="py-20 px-6 max-w-screen-xl mx-auto text-center">
                  <div class="space-y-6">
                    <h3 class="text-2xl font-display italic">Join the Private Collection</h3>
                    <p class="text-sm font-sans text-[#1b0d14]/60 dark:text-[#fcf8fa]/60 max-w-xs mx-auto">Receive exclusive access to seasonal launches and limited editions.</p>
                    <div class="flex flex-col gap-3 max-w-sm mx-auto">
                      <input class="bg-transparent border-b border-[#1b0d14]/20 dark:border-[#fcf8fa]/20 py-3 px-1 text-sm focus:outline-none focus:border-primary transition-colors text-center font-sans" placeholder="Email Address" type="email"/>
                      <button class="bg-[#1b0d14] dark:bg-black text-white dark:text-white py-4 text-xs font-bold tracking-[0.2em] uppercase rounded-sm mt-2">Subscribe</button>
                    </div>
                  </div>
                </section>
                
              </>
            }
          />

          <Route path="/all-perfumes" element={<AllPerfumes />} />

          {/* Optional: 404 page */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;