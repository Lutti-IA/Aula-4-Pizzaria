import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative z-10 rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1976&auto=format&fit=crop"
                alt="Chef in action"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl z-0" />
            <div className="absolute top-1/2 -left-10 w-20 h-20 border-2 border-primary/20 rounded-full z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-accent mb-4">Nossa Essência</h2>
            <h3 className="text-5xl md:text-6xl font-serif mb-8">Tradição que se <br /><span className="serif-italic italic">sente no paladar.</span></h3>
            
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                A Bella Napoli nasceu do desejo de trazer para São Paulo a verdadeira experiência da pizza napoletana. Nossas raízes estão mergulhadas na tradição centenária de Nápoles, onde a simplicidade dos ingredientes é elevada à arte.
              </p>
              <p>
                Cada pizza que sai do nosso forno a lenha é fruto de um processo rigoroso: farinha tipo 00, tomates San Marzano e uma fermentação lenta que garante uma massa leve e aerada, com as bordas tostadas características do estilo.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-4xl font-serif text-primary mb-2">48h</span>
                <span className="text-xs uppercase tracking-widest text-foreground/50">De Fermentação</span>
              </div>
              <div>
                <span className="block text-4xl font-serif text-primary mb-2">450°C</span>
                <span className="text-xs uppercase tracking-widest text-foreground/50">No Forno a Lenha</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
