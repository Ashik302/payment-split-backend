const prisma = require("../prisma/client");

const getExpense = async (req, res) => {
     const { id } = req.json();
     try {

     } catch (error) {
          console.log("Error getting the expense", error)
          return
     }
}


const postExpense = async (req, res) => {
     const { title, amount, payerId, groupId } = req.body;

     try {
          // 1. Get group and its members
          const group = await prisma.group.findUnique({
               where: { id: groupId },
               include: { groupUsers: true },
          });

          if (!group || group.groupUsers.length === 0) {
               return res.status(400).json({ error: "Group not found or has no members" });
          }

          const groupUsers = group.groupUsers;
          const totalUsers = groupUsers.length;

          // 2. Calculate share
          const sharePerUser = parseFloat((amount / totalUsers).toFixed(2));

          // 3. Prepare splits using userId, not groupUser id
          const splits = groupUsers.map(groupUser => ({
               user: { connect: { id: groupUser.userId } }, // ✅ Corrected
               amount: sharePerUser,
          }));

          // 4. Create expense
          const expense = await prisma.expense.create({
               data: {
                    title,
                    amount,
                    payer: { connect: { id: payerId } },
                    group: { connect: { id: groupId } },
                    splits: { create: splits },
               },
               include: {
                    splits: { include: { user: true } },
                    payer: true,
                    group: true,
               },
          });

          return res.status(201).json(expense);
     } catch (error) {
          console.error("Error posting expense:", error.message);
          return res.status(500).json({ error: "Internal server error" });
     }
};


module.exports = { getExpense, postExpense };