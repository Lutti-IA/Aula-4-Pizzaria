import { PIZZA_MENU } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <span className="text-2xl font-serif font-bold text-primary mb-6 block tracking-tight">BELLA NAPOLI</span>
            <p className="text-white/50 leading-relaxed mb-8">
              Levando a alma da Itália até você através de pizzas artesanais e ingredientes selecionados.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-white/30">Navegação</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Menu</a></li>
              <li><a href="#sobre" className="hover:text-primary transition-colors">História</a></li>
              <li><a href="#reviews" className="hover:text-primary transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col md:flex-row gap-12 md:gap-20">
             <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-white/30">Menu Popular</h4>
              <ul className="space-y-4">
                {PIZZA_MENU.slice(0, 4).map(pizza => (
                  <li key={pizza.id}><a href="#menu" className="hover:text-primary transition-colors italic">{pizza.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase tracking-widest text-xs mb-8 text-white/30">Contato Rápido</h4>
              <p className="mb-4">(11) 98765-4321</p>
              <p className="text-white/50">Rua das Flores, 123<br />São Paulo - SP</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            © 2024 Bella Napoli Pizzeria. Todos os direitos reservados.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
