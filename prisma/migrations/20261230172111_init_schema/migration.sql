/*
  Warnings:

  - The `mcVersion` column on the `PlayerProfile` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `mcVersion` column on the `Squad` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "PlayerProfile" ADD COLUMN     "profilephoto" VARCHAR(500),
DROP COLUMN "mcVersion",
ADD COLUMN     "mcVersion" TEXT[];

-- AlterTable
ALTER TABLE "Squad" DROP COLUMN "mcVersion",
ADD COLUMN     "mcVersion" TEXT[] DEFAULT ARRAY['Latest']::TEXT[];

-- CreateIndex
CREATE INDEX "PlayerProfile_edition_mcVersion_idx" ON "PlayerProfile"("edition", "mcVersion");
