-- CreateTable
CREATE TABLE "Product" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "image" TEXT,
    "category" TEXT,
    "rate" DOUBLE PRECISION,
    "count" INTEGER,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);
