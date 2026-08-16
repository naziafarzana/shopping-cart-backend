import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";




const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to start the backend.");
}

const adapter = new PrismaPg({
  connectionString: databaseUrl,
});

const prisma = new PrismaClient({
  adapter,
});

const app = express();

const PORT = 5000;




app.use(cors({
  origin: [process.env.CLIENT_URL!, "http://localhost:3000"],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());



app.get("/", (_req, res) => {
  res.json({
    message: "Shopping Cart Backend is running!",
  });
});




app.post("/cart/items", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await prisma.cart.upsert({
      where: {
        id: 1,
      },
      update: {},
      create: {},
    });

    const cartItem = await prisma.cartItem.upsert({
  where: {
    cartId_productId: {
      cartId: cart.id,
      productId,
    },
  },
  update: {
    quantity: {
      increment: quantity,
    },
  },
  create: {
    cartId: cart.id,
    productId,
    quantity,
  },
});

    console.log(cartItem);

    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create cart",
    });
  }
});




app.get("/cart", async (_req, res) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: {
        id: 1,
      },
      include: {
        cartItems: true,
      },
    });

    if (!cart) {
      return res.status(404).json({
        error: "Cart not found",
      });
    }

    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch cart",
    });
  }
});



app.post("/cart/checkout", async (_req, res) => {
  try {
    const result = await prisma.cartItem.deleteMany({
      where: {
        cartId: 1,
      },
    });

    res.json({
      message: "Checkout successful",
      deletedItems: result.count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Checkout failed",
    });
  }
});



app.patch("/cart/items/:id", async (req, res) => {
  try {
    const cartItemId = Number(req.params.id);
    const { quantity } = req.body;

    const cartItem = await prisma.cartItem.update({
      where: {
        id: cartItemId,
      },
      data: {
        quantity,
      },
    });

    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update cart item",
    });
  }
});




app.delete("/cart/items/:id", async (req, res) => {
  try {
    const cartItemId = Number(req.params.id);

    const cartItem = await prisma.cartItem.delete({
      where: {
        id: cartItemId,
      },
    });

    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete cart item",
    });
  }
});





app.get("/products", async (_req, res) => {
  try {
    console.time("GET /products");

    const products = await prisma.product.findMany();

    console.timeEnd("GET /products");

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch products",
    });
  }
});




app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});





process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});












