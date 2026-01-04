-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "UserRole"[] DEFAULT ARRAY['USER']::"UserRole"[];
