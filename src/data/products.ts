import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Smartphone Premium',
    price: 899.99,
    originalPrice: 1199.99,
    description: 'Smartphone de última geração com câmera de 108MP, tela AMOLED de 6.7" e processador octa-core.',
    image: '/modern-smartphone-side-view.png'
  },
  {
    id: '2',
    name: 'Fones de Ouvido Wireless Pro',
    price: 299.99,
    description: 'Fones de ouvido com cancelamento de ruído ativo, bateria de 30h e qualidade de som Hi-Fi. Perfeito para trabalho e entretenimento.',
    image: '/black-wireless-headphones.png'
  },
  {
    id: "3",
    name: "Notebook Gamer Ultra RTX",
    price: 2499.99,
    originalPrice: 2999.99,
    description:
      "Notebook gamer com RTX 4060, Intel i7 13ª geração, 16GB RAM DDR5, SSD 1TB NVMe e tela 144Hz. Ideal para jogos AAA e streaming.",
    image: "/gaming-laptop.png"
  }
];