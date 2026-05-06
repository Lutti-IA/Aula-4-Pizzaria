import { MenuItem, Review } from './types';

export const PIZZA_MENU: MenuItem[] = [
  {
    id: 'margherita',
    name: 'Margherita',
    description: 'Molho de tomate pelado, mozzarella di bufala, manjericão fresco e azeite extravirgem.',
    price: 48,
    category: 'classicas',
    tags: ['Vegetariana', 'Mais Pedida'],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'pepperoni',
    name: 'Diavola (Pepperoni)',
    description: 'Molho de tomate, mozzarella, pepperoni artesanal e um toque de pimenta calabresa.',
    price: 54,
    category: 'classicas',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=2080&auto=format&fit=crop',
  },
  {
    id: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    description: 'Mozzarella, gorgonzola dolci, provolone tostado e parmesão ralado na hora.',
    price: 58,
    category: 'especiais',
    tags: ['Vegetariana'],
    image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'tartufo',
    name: 'Tartufata',
    description: 'Mix de cogumelos frescos, queijo brie, mel trufado e finalizada com azeite de trufa negra.',
    price: 72,
    category: 'especiais',
    tags: ['Chef Signature'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'chocolate-morango',
    name: 'Chocolate com Morango',
    description: 'Ganache de chocolate belga meio amargo com fatias de morangos frescos.',
    price: 42,
    category: 'doces',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop',
  },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Ricardo Santos',
    rating: 5,
    comment: 'A melhor margherita que já comi fora da Itália. A massa é incrivelmente leve!',
    date: 'há 2 dias',
  },
  {
    id: '2',
    author: 'Mariana Lima',
    rating: 5,
    comment: 'Ambiente super acolhedor e atendimento impecável. Voltarei com certeza.',
    date: 'há 1 semana',
  },
];

export const CONTACT_INFO = {
  address: 'Rua das Flores, 123 - Centro, São Paulo - SP',
  phone: '(11) 98765-4321',
  email: 'contato@bellanapoli.com.br',
  hours: 'Terça a Domingo, das 18h às 23h30',
};
