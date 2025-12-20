/*
  Warnings:

  - The primary key for the `checklist_items` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `work_order_checklists` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `work_order_photos` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `work_orders` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "work_order_checklists" DROP CONSTRAINT "work_order_checklists_checklistItemId_fkey";

-- DropForeignKey
ALTER TABLE "work_order_checklists" DROP CONSTRAINT "work_order_checklists_workOrderId_fkey";

-- DropForeignKey
ALTER TABLE "work_order_photos" DROP CONSTRAINT "work_order_photos_workOrderId_fkey";

-- DropForeignKey
ALTER TABLE "work_orders" DROP CONSTRAINT "work_orders_userId_fkey";

-- AlterTable
ALTER TABLE "checklist_items" DROP CONSTRAINT "checklist_items_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "checklist_items_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "checklist_items_id_seq";

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "users_id_seq";

-- AlterTable
ALTER TABLE "work_order_checklists" DROP CONSTRAINT "work_order_checklists_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "workOrderId" SET DATA TYPE TEXT,
ALTER COLUMN "checklistItemId" SET DATA TYPE TEXT,
ADD CONSTRAINT "work_order_checklists_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "work_order_checklists_id_seq";

-- AlterTable
ALTER TABLE "work_order_photos" DROP CONSTRAINT "work_order_photos_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "workOrderId" SET DATA TYPE TEXT,
ADD CONSTRAINT "work_order_photos_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "work_order_photos_id_seq";

-- AlterTable
ALTER TABLE "work_orders" DROP CONSTRAINT "work_orders_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "userId" SET DATA TYPE TEXT,
ADD CONSTRAINT "work_orders_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "work_orders_id_seq";

-- AddForeignKey
ALTER TABLE "work_orders" ADD CONSTRAINT "work_orders_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_order_checklists" ADD CONSTRAINT "work_order_checklists_workOrderId_fkey" FOREIGN KEY ("workOrderId") REFERENCES "work_orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_order_checklists" ADD CONSTRAINT "work_order_checklists_checklistItemId_fkey" FOREIGN KEY ("checklistItemId") REFERENCES "checklist_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_order_photos" ADD CONSTRAINT "work_order_photos_workOrderId_fkey" FOREIGN KEY ("workOrderId") REFERENCES "work_orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
