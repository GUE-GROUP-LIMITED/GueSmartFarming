ALTER TABLE "User"
ADD COLUMN "isActive" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "Product"
ADD COLUMN "description" TEXT NOT NULL DEFAULT '',
ADD COLUMN "stock" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "imageUrl" TEXT;

CREATE INDEX "Product_active_name_idx" ON "Product"("active", "name");
CREATE INDEX "Order_createdAt_idx" ON "Order"("createdAt");
CREATE INDEX "Order_status_createdAt_idx" ON "Order"("status", "createdAt");
