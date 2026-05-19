import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const products = [
  {
    slug: 'celadon-tea-set',
    name: 'Celadon Tea Set',
    price: 128,
    description: 'Hand-thrown celadon glazed tea set with four cups.',
    longDescription: 'Crafted with celadon glaze that whispers of ancient tradition. Each piece is hand-thrown and fired to achieve the characteristic jade-like finish. Includes teapot and four matching cups.',
    category: 'tea',
    dimensions: 'Teapot: 15×10 cm · Cups: 7×6 cm',
    material: 'Stoneware with celadon glaze',
    stock: 3,
    featured: true,
    color: '#8FAE9A',
  },
  {
    slug: 'raku-vase',
    name: 'Raku-Fired Vase',
    price: 86,
    description: 'Organic form vase with smoke-kissed raku finish.',
    longDescription: 'The raku firing process creates unpredictable beauty — each piece is unique, touched by flame and smoke. This vase celebrates imperfection as the highest form of art.',
    category: 'vase',
    dimensions: '24 cm height · 12 cm width',
    material: 'Raku clay with carbon and ash glaze',
    stock: 1,
    featured: true,
    color: '#8B7355',
  },
  {
    slug: 'rice-bowls',
    name: 'Rice Bowl Set',
    price: 64,
    description: 'Set of four rice bowls in warm earth-toned slip glaze.',
    longDescription: 'For the everyday ritual of nourishment. Comfortable to hold, easy to clean, and beautiful enough to inspire gratitude at every meal.',
    category: 'bowl',
    dimensions: '12 cm diameter · 7 cm height',
    material: 'Porcelain with slip glaze',
    stock: 5,
    featured: false,
    color: '#C4A882',
  },
  {
    slug: 'ikebana-vase',
    name: 'Ikebana Vase',
    price: 54,
    description: 'Low, wide-mouth vase designed for ikebana arrangements.',
    longDescription: 'Designed to hold space for a single stem or a carefully composed arrangement. The restraint of the form invites stillness.',
    category: 'vase',
    dimensions: '8 cm height · 18 cm diameter',
    material: 'Stoneware with iron oxide glaze',
    stock: 4,
    featured: false,
    color: '#6B7B6B',
  },
  {
    slug: 'sake-set',
    name: 'Sake Set',
    price: 92,
    description: 'Tokkuri bottle and two ochoko cups in ash glaze.',
    longDescription: 'A sake set for ceremony and connection. The natural ash glaze shifts from grey-green to warm cream across the surface.',
    category: 'set',
    dimensions: 'Tokkuri: 20 cm height · Ochoko: 5 cm height',
    material: 'Stoneware with natural ash glaze',
    stock: 2,
    featured: true,
    color: '#A89880',
  },
  {
    slug: 'singing-bowl',
    name: 'Singing Bowl',
    price: 48,
    description: 'Hand-formed meditation bowl with matte iron finish.',
    longDescription: 'A bowl for holding intentions. Run a wooden mallet along the rim and feel the resonance move through your hands.',
    category: 'bowl',
    dimensions: '14 cm diameter · 6 cm height',
    material: 'Iron-rich stoneware, unglazed exterior',
    stock: 6,
    featured: false,
    color: '#4A4035',
  },
  {
    slug: 'incense-holder',
    name: 'Incense Holder',
    price: 28,
    description: 'Minimal slab-built incense holder with a carved channel.',
    longDescription: 'A small, considered object for a daily ritual. The single carved channel guides ash while the slab construction keeps the form grounded.',
    category: 'bowl',
    dimensions: '18×4×2 cm',
    material: 'White stoneware, unglazed',
    stock: 8,
    featured: false,
    color: '#E0D8CE',
  },
  {
    slug: 'matcha-bowl',
    name: 'Matcha Bowl',
    price: 74,
    description: 'Wide-mouthed chawan in deep tenmoku glaze.',
    longDescription: 'The chawan is at the heart of the tea ceremony. This bowl, with its deep tenmoku glaze that pools and crystallizes at the base, invites slow attention.',
    category: 'tea',
    dimensions: '13 cm diameter · 8 cm height',
    material: 'Stoneware with tenmoku iron glaze',
    stock: 2,
    featured: true,
    color: '#3D2B1A',
  },
];

async function main() {
  console.log('Seeding database...');

  // Admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  await prisma.user.upsert({
    where: { email: 'admin@mygom.co' },
    update: {},
    create: {
      email: 'admin@mygom.co',
      name: 'Admin',
      password: adminPassword,
      role: 'admin',
    },
  });
  console.log('Admin user: admin@mygom.co / admin123');

  // Products
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
