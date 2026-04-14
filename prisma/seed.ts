import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const restaurant1 = await prisma.restaurant.create({
    data: {
      name: 'Pizza Palace',
      country: 'INDIA',
    },
  });

  const restaurant2 = await prisma.restaurant.create({
    data: {
      name: 'Burger Hub',
      country: 'USA',
    },
  });

  await prisma.menuItem.createMany({
    data: [
      {
        name: 'Margherita Pizza',
        price: 299,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Farmhouse Pizza',
        price: 399,
        restaurantId: restaurant1.id,
      },
      {
        name: 'Cheese Burger',
        price: 199,
        restaurantId: restaurant2.id,
      },
      {
        name: 'Chicken Burger',
        price: 249,
        restaurantId: restaurant2.id,
      },
    ],
  });

  console.log('Seeded Successfully');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });