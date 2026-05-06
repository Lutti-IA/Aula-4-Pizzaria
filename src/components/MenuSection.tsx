import { motion, AnimatePresence } from 'motion/react';
import { PIZZA_MENU } from '../constants';
import { useState } from 'react';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<'todos' | 'classicas' | 'especiais' | 'doces'>('todos');

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'classicas', name: 'Clássicas' },
    { id: 'especiais', name: 'Especiais' },
    { id: 'doces', name: 'Doces' },
  ];

  const filteredMenu = activeCategory === 'todos' 
    ? PIZZA_MENU 
    : PIZZA_MENU.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-accent mb-4">Cardápio Artesanal</h2>
            <h3 className="text-5xl md:text-7xl font-serif">Nossas Seleções</h3>
          </div>
          <p className="max-w-md text-foreground/60 text-lg">
            Massa fermentada por 48h, ingredientes importados da Itália e muito amor em cada fatia.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat.id 
                ? 'bg-primary text-white shadow-lg' 
                : 'bg-white text-foreground/40 hover:text-foreground border border-black/5'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((pizza) => (
              <motion.div
                key={pizza.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                    R$ {pizza.price}
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-2xl font-serif font-bold group-hover:text-primary transition-colors">{pizza.name}</h4>
                    <div className="flex gap-2">
                      {pizza.tags?.map(tag => (
                        <span key={tag} className="text-[10px] uppercase font-bold tracking-tighter bg-accent/10 px-2 py-0.5 rounded text-accent">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground/70 leading-relaxed italic border-l-2 border-accent/20 pl-4">
                    {pizza.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 flex justify-center">
          <button className="border border-foreground/20 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-white transition-all">
            Ver Cardápio Completo (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
