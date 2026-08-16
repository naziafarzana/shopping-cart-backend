import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";




const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run the seed script.");
}



const prisma = new PrismaClient({
  adapter: new PrismaPg(databaseUrl),
});




interface FakeStoreProduct {
  title: string;
  price: number;
  image: string;
  category: string;
  rating: {
    rate: number;
    count: number;
  };
}




async function main() {
  const response = await fetch("https://fakestoreapi.com/products");

  const products = (await response.json()) as FakeStoreProduct[];

  for (const item of products) {
    await prisma.product.create({
      data: {
        title: item.title,
        price: item.price,
        image: item.image,
        category: item.category,
        rate: item.rating.rate,
        count: item.rating.count,
      },
    });
  }

  console.log(`Seeded ${products.length} products`);
  
  const defaultCart = await prisma.cart.upsert({
    where: { id: 1 },
    update: {},
    create: {id: 1}
  });
  console.log(`Seeded default cart with id: ${defaultCart.id}`);

  
}




main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });






  