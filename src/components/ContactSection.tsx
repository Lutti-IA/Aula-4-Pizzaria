import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function ContactSection() {
  return (
    <section id="contato" className="py-24 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-accent mb-4">Contato e Reservas</h2>
            <h3 className="text-5xl font-serif mb-10">Venha nos visitar</h3>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-accent/5">
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-2 text-foreground/50">Endereço</h4>
                  <p className="text-xl font-serif">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-accent/5">
                  <Clock className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-2 text-foreground/50">Horários</h4>
                  <p className="text-xl font-serif">{CONTACT_INFO.hours}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm border border-accent/5">
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-2 text-foreground/50">Telefone / WhatsApp</h4>
                  <p className="text-xl font-serif">{CONTACT_INFO.phone}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-accent/5"
          >
            <h4 className="text-2xl font-serif mb-6">Mande uma mensagem</h4>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40 px-2">Nome</label>
                  <input type="text" className="w-full bg-[#f5f5f0] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-primary/20 transition-all" placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40 px-2">Email</label>
                  <input type="email" className="w-full bg-[#f5f5f0] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-primary/20 transition-all" placeholder="Seu email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-foreground/40 px-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-[#f5f5f0] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-primary/20 transition-all" placeholder="Como podemos ajudar?"></textarea>
              </div>
              <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-3">
                ENVIAR MENSAGEM
                <Mail size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
