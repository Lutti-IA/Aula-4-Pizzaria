/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for a premium feel
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="antialiased selection:bg-primary selection:text-white">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground flex flex-col items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-serif text-white tracking-widest mb-4">BELLA NAPOLI</h1>
              <div className="w-12 h-1 bg-primary mx-auto" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <Hero />
          <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center items-center">
              <div>
                <span className="block text-3xl font-serif mb-2">Tradição</span>
                <p className="text-xs uppercase tracking-widest text-foreground/40">Receitas Centenárias</p>
              </div>
              <div className="hidden md:block w-full h-[1px] bg-foreground/10" />
              <div>
                <span className="block text-3xl font-serif mb-2">Qualidade</span>
                <p className="text-xs uppercase tracking-widest text-foreground/40">Farina Tipo 00</p>
              </div>
               <div className="hidden lg:block w-full h-[1px] bg-foreground/10" />
            </div>
          </div>
          <MenuSection />
          <AboutSection />
          <ReviewsSection />
          <ContactSection />
          <Footer />
        </motion.main>
      )}
    </div>
  );
}

