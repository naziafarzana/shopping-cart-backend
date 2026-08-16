// src/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";

// src/generated/prisma/client.ts
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// src/generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.9.1",
  "engineVersion": "e922089b7d7502aff4249d5da3420f6fa55fc6ad",
  "activeProvider": "postgresql",
  "inlineSchema": 'generator client {\n  provider = "prisma-client"\n  output   = "../src/generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nmodel Product {\n  id       Int     @id @default(autoincrement())\n  title    String\n  price    Float\n  image    String?\n  category String?\n  rate     Float?\n  count    Int?\n\n  cartItems CartItem[]\n}\n\nmodel Cart {\n  id        Int        @id @default(autoincrement())\n  userId    Int?\n  cartItems CartItem[]\n  createdAt DateTime   @default(now())\n  updatedAt DateTime   @updatedAt\n\n  @@index([userId])\n}\n\nmodel CartItem {\n  id        Int      @id @default(autoincrement())\n  cartId    Int\n  productId Int\n  quantity  Int      @default(1)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  cart    Cart    @relation(fields: [cartId], references: [id], onDelete: Cascade)\n  product Product @relation(fields: [productId], references: [id])\n\n  @@unique([cartId, productId])\n  @@index([cartId])\n  @@index([productId])\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"Product":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"title","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Float"},{"name":"image","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"rate","kind":"scalar","type":"Float"},{"name":"count","kind":"scalar","type":"Int"},{"name":"cartItems","kind":"object","type":"CartItem","relationName":"CartItemToProduct"}],"dbName":null},"Cart":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"userId","kind":"scalar","type":"Int"},{"name":"cartItems","kind":"object","type":"CartItem","relationName":"CartToCartItem"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null},"CartItem":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"cartId","kind":"scalar","type":"Int"},{"name":"productId","kind":"scalar","type":"Int"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"cart","kind":"object","type":"Cart","relationName":"CartToCartItem"},{"name":"product","kind":"object","type":"Product","relationName":"CartItemToProduct"}],"dbName":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","orderBy","cursor","cartItems","_count","cart","product","Product.findUnique","Product.findUniqueOrThrow","Product.findFirst","Product.findFirstOrThrow","Product.findMany","data","Product.createOne","Product.createMany","Product.createManyAndReturn","Product.updateOne","Product.updateMany","Product.updateManyAndReturn","create","update","Product.upsertOne","Product.deleteOne","Product.deleteMany","having","_avg","_sum","_min","_max","Product.groupBy","Product.aggregate","Cart.findUnique","Cart.findUniqueOrThrow","Cart.findFirst","Cart.findFirstOrThrow","Cart.findMany","Cart.createOne","Cart.createMany","Cart.createManyAndReturn","Cart.updateOne","Cart.updateMany","Cart.updateManyAndReturn","Cart.upsertOne","Cart.deleteOne","Cart.deleteMany","Cart.groupBy","Cart.aggregate","CartItem.findUnique","CartItem.findUniqueOrThrow","CartItem.findFirst","CartItem.findFirstOrThrow","CartItem.findMany","CartItem.createOne","CartItem.createMany","CartItem.createManyAndReturn","CartItem.updateOne","CartItem.updateMany","CartItem.updateManyAndReturn","CartItem.upsertOne","CartItem.deleteOne","CartItem.deleteMany","CartItem.groupBy","CartItem.aggregate","AND","OR","NOT","id","cartId","productId","quantity","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","userId","every","some","none","title","price","image","category","rate","count","contains","startsWith","endsWith","cartId_productId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "uAEhMAsDAABhACA_AABtADBAAAALABBBAABtADBCAgAAAAFUAQBuACFVCABvACFWAQBwACFXAQBwACFYCABxACFZAgBfACEBAAAAAQAgCwUAAHQAIAYAAHUAID8AAHMAMEAAAAMAEEEAAHMAMEICAF4AIUMCAF4AIUQCAF4AIUUCAF4AIUZAAGAAIUdAAGAAIQIFAACrAQAgBgAArAEAIAwFAAB0ACAGAAB1ACA_AABzADBAAAADABBBAABzADBCAgAAAAFDAgBeACFEAgBeACFFAgBeACFGQABgACFHQABgACFdAAByACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAEAAAADACABAAAAAwAgAQAAAAEAIAsDAABhACA_AABtADBAAAALABBBAABtADBCAgBeACFUAQBuACFVCABvACFWAQBwACFXAQBwACFYCABxACFZAgBfACEFAwAAlgEAIFYAAIEBACBXAACBAQAgWAAAgQEAIFkAAIEBACADAAAACwAgAQAADAAwAgAAAQAgAwAAAAsAIAEAAAwAMAIAAAEAIAMAAAALACABAAAMADACAAABACAIAwAAqgEAIEICAAAAAVQBAAAAAVUIAAAAAVYBAAAAAVcBAAAAAVgIAAAAAVkCAAAAAQEMAAAQACAHQgIAAAABVAEAAAABVQgAAAABVgEAAAABVwEAAAABWAgAAAABWQIAAAABAQwAABIAMAEMAAASADAIAwAAoAEAIEICAHsAIVQBAJwBACFVCACdAQAhVgEAngEAIVcBAJ4BACFYCACfAQAhWQIAhwEAIQIAAAABACAMAAAVACAHQgIAewAhVAEAnAEAIVUIAJ0BACFWAQCeAQAhVwEAngEAIVgIAJ8BACFZAgCHAQAhAgAAAAsAIAwAABcAIAIAAAALACAMAAAXACADAAAAAQAgEwAAEAAgFAAAFQAgAQAAAAEAIAEAAAALACAJBAAAlwEAIBkAAJgBACAaAACbAQAgGwAAmgEAIBwAAJkBACBWAACBAQAgVwAAgQEAIFgAAIEBACBZAACBAQAgCj8AAGIAMEAAAB4AEEEAAGIAMEICAFEAIVQBAGMAIVUIAGQAIVYBAGUAIVcBAGUAIVgIAGYAIVkCAFkAIQMAAAALACABAAAdADAYAAAeACADAAAACwAgAQAADAAwAgAAAQAgCAMAAGEAID8AAF0AMEAAACQAEEEAAF0AMEICAAAAAUZAAGAAIUdAAGAAIVACAF8AIQEAAAAhACABAAAAIQAgCAMAAGEAID8AAF0AMEAAACQAEEEAAF0AMEICAF4AIUZAAGAAIUdAAGAAIVACAF8AIQIDAACWAQAgUAAAgQEAIAMAAAAkACABAAAlADACAAAhACADAAAAJAAgAQAAJQAwAgAAIQAgAwAAACQAIAEAACUAMAIAACEAIAUDAACVAQAgQgIAAAABRkAAAAABR0AAAAABUAIAAAABAQwAACkAIARCAgAAAAFGQAAAAAFHQAAAAAFQAgAAAAEBDAAAKwAwAQwAACsAMAUDAACIAQAgQgIAewAhRkAAfAAhR0AAfAAhUAIAhwEAIQIAAAAhACAMAAAuACAEQgIAewAhRkAAfAAhR0AAfAAhUAIAhwEAIQIAAAAkACAMAAAwACACAAAAJAAgDAAAMAAgAwAAACEAIBMAACkAIBQAAC4AIAEAAAAhACABAAAAJAAgBgQAAIIBACAZAACDAQAgGgAAhgEAIBsAAIUBACAcAACEAQAgUAAAgQEAIAc_AABYADBAAAA3ABBBAABYADBCAgBRACFGQABSACFHQABSACFQAgBZACEDAAAAJAAgAQAANgAwGAAANwAgAwAAACQAIAEAACUAMAIAACEAIAEAAAAFACABAAAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACADAAAAAwAgAQAABAAwAgAABQAgCAUAAH8AIAYAAIABACBCAgAAAAFDAgAAAAFEAgAAAAFFAgAAAAFGQAAAAAFHQAAAAAEBDAAAPwAgBkICAAAAAUMCAAAAAUQCAAAAAUUCAAAAAUZAAAAAAUdAAAAAAQEMAABBADABDAAAQQAwCAUAAH0AIAYAAH4AIEICAHsAIUMCAHsAIUQCAHsAIUUCAHsAIUZAAHwAIUdAAHwAIQIAAAAFACAMAABEACAGQgIAewAhQwIAewAhRAIAewAhRQIAewAhRkAAfAAhR0AAfAAhAgAAAAMAIAwAAEYAIAIAAAADACAMAABGACADAAAABQAgEwAAPwAgFAAARAAgAQAAAAUAIAEAAAADACAFBAAAdgAgGQAAdwAgGgAAegAgGwAAeQAgHAAAeAAgCT8AAFAAMEAAAE0AEEEAAFAAMEICAFEAIUMCAFEAIUQCAFEAIUUCAFEAIUZAAFIAIUdAAFIAIQMAAAADACABAABMADAYAABNACADAAAAAwAgAQAABAAwAgAABQAgCT8AAFAAMEAAAE0AEEEAAFAAMEICAFEAIUMCAFEAIUQCAFEAIUUCAFEAIUZAAFIAIUdAAFIAIQ0EAABUACAZAABXACAaAABUACAbAABUACAcAABUACBIAgAAAAFJAgAAAARKAgAAAARLAgAAAAFMAgAAAAFNAgAAAAFOAgAAAAFPAgBWACELBAAAVAAgGwAAVQAgHAAAVQAgSEAAAAABSUAAAAAESkAAAAAES0AAAAABTEAAAAABTUAAAAABTkAAAAABT0AAUwAhCwQAAFQAIBsAAFUAIBwAAFUAIEhAAAAAAUlAAAAABEpAAAAABEtAAAAAAUxAAAAAAU1AAAAAAU5AAAAAAU9AAFMAIQhIAgAAAAFJAgAAAARKAgAAAARLAgAAAAFMAgAAAAFNAgAAAAFOAgAAAAFPAgBUACEISEAAAAABSUAAAAAESkAAAAAES0AAAAABTEAAAAABTUAAAAABTkAAAAABT0AAVQAhDQQAAFQAIBkAAFcAIBoAAFQAIBsAAFQAIBwAAFQAIEgCAAAAAUkCAAAABEoCAAAABEsCAAAAAUwCAAAAAU0CAAAAAU4CAAAAAU8CAFYAIQhICAAAAAFJCAAAAARKCAAAAARLCAAAAAFMCAAAAAFNCAAAAAFOCAAAAAFPCABXACEHPwAAWAAwQAAANwAQQQAAWAAwQgIAUQAhRkAAUgAhR0AAUgAhUAIAWQAhDQQAAFsAIBkAAFwAIBoAAFsAIBsAAFsAIBwAAFsAIEgCAAAAAUkCAAAABUoCAAAABUsCAAAAAUwCAAAAAU0CAAAAAU4CAAAAAU8CAFoAIQ0EAABbACAZAABcACAaAABbACAbAABbACAcAABbACBIAgAAAAFJAgAAAAVKAgAAAAVLAgAAAAFMAgAAAAFNAgAAAAFOAgAAAAFPAgBaACEISAIAAAABSQIAAAAFSgIAAAAFSwIAAAABTAIAAAABTQIAAAABTgIAAAABTwIAWwAhCEgIAAAAAUkIAAAABUoIAAAABUsIAAAAAUwIAAAAAU0IAAAAAU4IAAAAAU8IAFwAIQgDAABhACA_AABdADBAAAAkABBBAABdADBCAgBeACFGQABgACFHQABgACFQAgBfACEISAIAAAABSQIAAAAESgIAAAAESwIAAAABTAIAAAABTQIAAAABTgIAAAABTwIAVAAhCEgCAAAAAUkCAAAABUoCAAAABUsCAAAAAUwCAAAAAU0CAAAAAU4CAAAAAU8CAFsAIQhIQAAAAAFJQAAAAARKQAAAAARLQAAAAAFMQAAAAAFNQAAAAAFOQAAAAAFPQABVACEDUQAAAwAgUgAAAwAgUwAAAwAgCj8AAGIAMEAAAB4AEEEAAGIAMEICAFEAIVQBAGMAIVUIAGQAIVYBAGUAIVcBAGUAIVgIAGYAIVkCAFkAIQ4EAABUACAbAABsACAcAABsACBIAQAAAAFJAQAAAARKAQAAAARLAQAAAAFMAQAAAAFNAQAAAAFOAQAAAAFPAQBrACFaAQAAAAFbAQAAAAFcAQAAAAENBAAAVAAgGQAAVwAgGgAAVwAgGwAAVwAgHAAAVwAgSAgAAAABSQgAAAAESggAAAAESwgAAAABTAgAAAABTQgAAAABTggAAAABTwgAagAhDgQAAFsAIBsAAGkAIBwAAGkAIEgBAAAAAUkBAAAABUoBAAAABUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAGgAIVoBAAAAAVsBAAAAAVwBAAAAAQ0EAABbACAZAABcACAaAABcACAbAABcACAcAABcACBICAAAAAFJCAAAAAVKCAAAAAVLCAAAAAFMCAAAAAFNCAAAAAFOCAAAAAFPCABnACENBAAAWwAgGQAAXAAgGgAAXAAgGwAAXAAgHAAAXAAgSAgAAAABSQgAAAAFSggAAAAFSwgAAAABTAgAAAABTQgAAAABTggAAAABTwgAZwAhDgQAAFsAIBsAAGkAIBwAAGkAIEgBAAAAAUkBAAAABUoBAAAABUsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAGgAIVoBAAAAAVsBAAAAAVwBAAAAAQtIAQAAAAFJAQAAAAVKAQAAAAVLAQAAAAFMAQAAAAFNAQAAAAFOAQAAAAFPAQBpACFaAQAAAAFbAQAAAAFcAQAAAAENBAAAVAAgGQAAVwAgGgAAVwAgGwAAVwAgHAAAVwAgSAgAAAABSQgAAAAESggAAAAESwgAAAABTAgAAAABTQgAAAABTggAAAABTwgAagAhDgQAAFQAIBsAAGwAIBwAAGwAIEgBAAAAAUkBAAAABEoBAAAABEsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAGsAIVoBAAAAAVsBAAAAAVwBAAAAAQtIAQAAAAFJAQAAAARKAQAAAARLAQAAAAFMAQAAAAFNAQAAAAFOAQAAAAFPAQBsACFaAQAAAAFbAQAAAAFcAQAAAAELAwAAYQAgPwAAbQAwQAAACwAQQQAAbQAwQgIAXgAhVAEAbgAhVQgAbwAhVgEAcAAhVwEAcAAhWAgAcQAhWQIAXwAhC0gBAAAAAUkBAAAABEoBAAAABEsBAAAAAUwBAAAAAU0BAAAAAU4BAAAAAU8BAGwAIVoBAAAAAVsBAAAAAVwBAAAAAQhICAAAAAFJCAAAAARKCAAAAARLCAAAAAFMCAAAAAFNCAAAAAFOCAAAAAFPCABXACELSAEAAAABSQEAAAAFSgEAAAAFSwEAAAABTAEAAAABTQEAAAABTgEAAAABTwEAaQAhWgEAAAABWwEAAAABXAEAAAABCEgIAAAAAUkIAAAABUoIAAAABUsIAAAAAUwIAAAAAU0IAAAAAU4IAAAAAU8IAFwAIQJDAgAAAAFEAgAAAAELBQAAdAAgBgAAdQAgPwAAcwAwQAAAAwAQQQAAcwAwQgIAXgAhQwIAXgAhRAIAXgAhRQIAXgAhRkAAYAAhR0AAYAAhCgMAAGEAID8AAF0AMEAAACQAEEEAAF0AMEICAF4AIUZAAGAAIUdAAGAAIVACAF8AIV4AACQAIF8AACQAIA0DAABhACA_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"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("node:buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// src/generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// src/generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/index.ts
import { PrismaPg } from "@prisma/adapter-pg";
var databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to start the backend.");
}
var adapter = new PrismaPg({
  connectionString: databaseUrl
});
var prisma = new PrismaClient({
  adapter
});
var app = express();
var PORT = 5e3;
app.use(cors({
  origin: [process.env.CLIENT_URL, "http://localhost:3000"],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.get("/", (_req, res) => {
  res.json({
    message: "Shopping Cart Backend is running!"
  });
});
app.post("/cart/items", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const cart = await prisma.cart.upsert({
      where: {
        id: 1
      },
      update: {},
      create: {}
    });
    const cartItem = await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId
        }
      },
      update: {
        quantity: {
          increment: quantity
        }
      },
      create: {
        cartId: cart.id,
        productId,
        quantity
      }
    });
    console.log(cartItem);
    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create cart"
    });
  }
});
app.get("/cart", async (_req, res) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: {
        id: 1
      },
      include: {
        cartItems: true
      }
    });
    if (!cart) {
      return res.status(404).json({
        error: "Cart not found"
      });
    }
    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to fetch cart"
    });
  }
});
app.post("/cart/checkout", async (_req, res) => {
  try {
    const result = await prisma.cartItem.deleteMany({
      where: {
        cartId: 1
      }
    });
    res.json({
      message: "Checkout successful",
      deletedItems: result.count
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Checkout failed"
    });
  }
});
app.patch("/cart/items/:id", async (req, res) => {
  try {
    const cartItemId = Number(req.params.id);
    const { quantity } = req.body;
    const cartItem = await prisma.cartItem.update({
      where: {
        id: cartItemId
      },
      data: {
        quantity
      }
    });
    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update cart item"
    });
  }
});
app.delete("/cart/items/:id", async (req, res) => {
  try {
    const cartItemId = Number(req.params.id);
    const cartItem = await prisma.cartItem.delete({
      where: {
        id: cartItemId
      }
    });
    res.json(cartItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete cart item"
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
      error: "Failed to fetch products"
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
