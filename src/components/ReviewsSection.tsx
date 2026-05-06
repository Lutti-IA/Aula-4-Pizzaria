import { motion } from 'motion/react';
import { Star, MessageCircle } from 'lucide-react';
import { REVIEWS } from '../constants';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-accent text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <MessageCircle className="mx-auto mb-6 text-secondary" size={32} />
          <h2 className="text-sm uppercase tracking-[0.3em] text-white/60 mb-4">O que dizem sobre nós</h2>
          <h3 className="text-5xl font-serif italic">Palavras de <br className="md:hidden" /> nossos Clientes</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-3xl"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#d4a373" className="text-secondary" />
                ))}
              </div>
              <p className="text-2xl font-serif leading-relaxed mb-8">
                "{review.comment}"
              </p>
              <div className="flex justify-between items-center border-t border-white/10 pt-6">
                <span className="font-bold uppercase tracking-widest text-xs">{review.author}</span>
                <span className="text-white/40 text-xs">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 bg-white/10 px-8 py-4 rounded-full border border-white/20">
            <span className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-accent" />
              ))}
            </span>
            <span className="text-sm tracking-tight">+500 avaliações de 5 estrelas no Google</span>
          </div>
        </div>
      </div>
    </section>
  );
}
