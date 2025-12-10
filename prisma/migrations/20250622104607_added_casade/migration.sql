-- DropForeignKey
ALTER TABLE `expense` DROP FOREIGN KEY `Expense_groupId_fkey`;

-- DropForeignKey
ALTER TABLE `expense` DROP FOREIGN KEY `Expense_payerId_fkey`;

-- DropForeignKey
ALTER TABLE `groupuser` DROP FOREIGN KEY `GroupUser_groupId_fkey`;

-- DropForeignKey
ALTER TABLE `groupuser` DROP FOREIGN KEY `GroupUser_userId_fkey`;

-- DropForeignKey
ALTER TABLE `payment` DROP FOREIGN KEY `Payment_receiverId_fkey`;

-- DropForeignKey
ALTER TABLE `payment` DROP FOREIGN KEY `Payment_senderId_fkey`;

-- DropForeignKey
ALTER TABLE `split` DROP FOREIGN KEY `Split_expenseId_fkey`;

-- DropForeignKey
ALTER TABLE `split` DROP FOREIGN KEY `Split_userId_fkey`;

-- DropIndex
DROP INDEX `Expense_groupId_fkey` ON `expense`;

-- DropIndex
DROP INDEX `Expense_payerId_fkey` ON `expense`;

-- DropIndex
DROP INDEX `GroupUser_groupId_fkey` ON `groupuser`;

-- DropIndex
DROP INDEX `Payment_receiverId_fkey` ON `payment`;

-- DropIndex
DROP INDEX `Payment_senderId_fkey` ON `payment`;

-- DropIndex
DROP INDEX `Split_expenseId_fkey` ON `split`;

-- DropIndex
DROP INDEX `Split_userId_fkey` ON `split`;

-- AddForeignKey
ALTER TABLE `GroupUser` ADD CONSTRAINT `GroupUser_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupUser` ADD CONSTRAINT `GroupUser_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_payerId_fkey` FOREIGN KEY (`payerId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Expense` ADD CONSTRAINT `Expense_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Split` ADD CONSTRAINT `Split_expenseId_fkey` FOREIGN KEY (`expenseId`) REFERENCES `Expense`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Split` ADD CONSTRAINT `Split_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_receiverId_fkey` FOREIGN KEY (`receiverId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
