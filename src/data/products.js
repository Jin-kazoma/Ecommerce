import xiaomi17ProMax from '../assets/xiaomi-17-promax.jpg'
import iqoo13 from '../assets/iQOO-13.jpg'
import iqooZ10Turbo from '../assets/iQOO-Z10-TurboPlus.jpg'
import realmeGt from '../assets/realme-GT-Neo6.jpg'
import redmiK70Ultra from '../assets/redmi-k70-ultra.jpg'


export const colorHex = {
  'Jade green': '#80938A',
  Ivory: '#EEEDE7',
  Black: '#292B2B',
  White: '#F2F2EF',
  Silver: '#C9C9C6',
  Gray: '#8C8C88',
  Green: '#6F8A7A',
  Titanium: '#9A9A94',
}

export const products = [
  {
    id: 1,
    name: 'Xiaomi 17 Pro Max',
    brand: 'Xiaomi',
    tagline: 'Flagship, made compact',
    price: 50000,
    ram: 12,
    storage: 256,
    romType: 'China ROM',
    colors: ['Black', 'White', 'Silver'],
    image: xiaomi17ProMax,
    soldOut: true, // demo: shows the sold-out state, remove when you have stock
    variants: [
      { ram: 8, storage: 256, price: 50000 },
      { ram: 12, storage: 512, price: 80000 },
    ],
    description: 'A large flagship with a rear display, Leica cameras and a very big battery.',
    specs: {
      Display: '6.9″ LTPO AMOLED · 120Hz',
      Chipset: 'Snapdragon 8 Elite Gen 5',
      Battery: '7,500mAh · 100W wired charging',
      Camera: '50MP main · 50MP ultra-wide · 50MP telephoto',
    },
  },
  {
    id: 2,
    name: 'iQOO 13',
    brand: 'iQOO',
    tagline: 'Performance, refined',
    price: 30000,
    ram: 12,
    storage: 256,
    romType: 'China ROM',
    colors: ['White', 'Gray'],
    image: iqoo13,
    variants: [
      { ram: 8, storage: 256, price: 30000 },
      { ram: 12, storage: 512, price: 35000 },
    ],
    description: 'A fast, smooth flagship built for gaming, with a bright 2K display.',
    specs: {
      Display: '6.82″ LTPO AMOLED · 144Hz',
      Chipset: 'Snapdragon 8 Elite',
      Battery: '6,150mAh · 120W wired charging',
      Camera: '50MP main · 50MP ultra-wide · 50MP telephoto',
    },
  },
  {
    id: 3,
    name: 'iQOO Z11 Turbo',
    brand: 'iQOO',
    price: 25000,
    ram: 12,
    storage: 256,
    romType: 'China ROM',
    colors: ['Black', 'Green'],
    image: iqooZ10Turbo,
    variants: [
      { ram: 8, storage: 256, price: 25000 },
      { ram: 12, storage: 512, price: 30000 },
    ],
    description: 'Big battery and strong everyday performance at a friendly price.',
    specs: {
      Display: '6.78″ AMOLED · 144Hz',
      Chipset: 'Snapdragon 8s Gen 4',
      Battery: '7,620mAh · 90W wired charging',
      Camera: '50MP main',
    },
  },
  {
    id: 4,
    name: 'Realme GT Neo6',
    brand: 'Realme',
    price: 30000,
    ram: 12,
    storage: 256,
    romType: 'China ROM',
    colors: ['Silver', 'Black'],
    image: realmeGt,
    variants: [
      { ram: 8, storage: 256, price: 30000 },
      { ram: 12, storage: 512, price: 33000 },
    ],
    description: 'Fast charging and a bright display for heavy daily use.',
    specs: {
      Display: '6.78″ AMOLED · 120Hz',
      Chipset: 'Snapdragon 8s Gen 3',
      Battery: '5,500mAh · 120W wired charging',
      Camera: '50MP main',
    },
  },
  {
    id: 5,
    name: 'Redmi K70 Ultra',
    brand: 'Redmi',
    price: 29000,
    oldPrice: 429, // demo: shows the sale state, remove if not on sale
    ram: 12,
    storage: 256,
    romType: 'China ROM',
    colors: ['Black', 'White'],
    image: redmiK70Ultra,
    variants: [
      { ram: 8, storage: 256, price: 29000 },
      { ram: 12, storage: 512, price: 33000 },
    ],
    description: 'A high-refresh flagship killer with a big battery and fast charging.',
    specs: {
      Display: '6.67″ OLED · 144Hz',
      Chipset: 'Dimensity 9300+',
      Battery: '5,500mAh · 120W wired charging',
      Camera: '50MP main · 8MP ultra-wide',
    },
  },
]