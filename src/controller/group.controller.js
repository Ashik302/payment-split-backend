const prisma = require("../prisma/client");


const getGroup = async (req, res) => {
  const { id } = req.params;
  console.log(id)
  try {
    const groups = await prisma.group.findMany({
      where: {
        groupUsers: {
          some: {
            userId: parseInt(id)
          }
        }
      },
      include: {
        groupUsers: {
          include: {
            user: true, 
          },
        },
        expenses: {
          include: {
            payer: true, 
            splits: {
              include: true
            },
          },
        },
      },
    });
    // console.log(groups)
    const formattedData = groups.map((group) => {
      return {
        name: group.name,
        id: group.id,
        description: group.description,
        creatorId: group.createdById,
        user: group.groupUsers.map(user => {
          return {
            name: user.user.name,
            email: user.user.email,
            phone: user.user.phone,
          }
        }),
        expenses: group.expenses.map(expense => {
          return {
            title: expense.title,
            payer: group.groupUsers.map(user => user.id == expense.payerId),
            amount: expense.amount,
            splits: expense.splits.map(split => {
              return {
                user: group.groupUsers.find(user => user.user.id == split.userId).user.name,
                amount: split.amount
              }
            })
          }
        })
      }
    })

    return res.status(200).json(formattedData);
  } catch (error) {
    console.error("Error fetching groups:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};



const postGroup = async (req, res) => {
  const { name, description, creatorId } = req.body;

  if (!name || !creatorId) {
    return res.status(400).json({ message: "Name and creatorId are required." });
  }

  const parsedCreatorId = parseInt(creatorId);
  if (isNaN(parsedCreatorId)) {
    return res.status(400).json({ message: "Invalid creatorId format." });
  }

  try {
    console.log("Creating group with:", { name, description, creatorId: parsedCreatorId });

    const group = await prisma.group.create({
      data: {
        name,
        description,
        createdBy: {
          connect: { id: parsedCreatorId },
        },
        groupUsers: {

        }
      },
    });

    await prisma.groupUser.create({
      data: {
        userId: parsedCreatorId,
        groupId: group.id,
      },
    });

    console.log("Group created successfully");
    res.status(201).json(group);
  } catch (error) {
    console.error("Error creating the group:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
};




const postGroupUser = async (req, res) => {
  const { emails, groupId } = req.body;
  console.log("emails.", emails, groupId)
  if (!emails || !Array.isArray(emails) || emails.length === 0) {
    return res.status(400).json({ message: "A non-empty array of emails is required." });
  }

  if (!groupId) {
    return res.status(400).json({ message: "Group ID is required." });
  }

  try {

    const users = await prisma.user.findMany({
      where: {
        email: {
          in: emails,
        },
      },
    });


    const foundEmails = users.map((user) => user.email);
    const notFoundEmails = emails.filter((email) => !foundEmails.includes(email));


    const groupUserData = users.map((user) => ({
      userId: user.id,
      groupId: parseInt(groupId),
    }));


    await prisma.groupUser.createMany({
      data: groupUserData,
      skipDuplicates: true,
    });

    console.log('user added')
    return res.status(200).json({
      message: "Users added to group successfully.",
      notFoundEmails,
    });
  } catch (error) {
    console.error("Error adding users to group:", error.message);
    res.status(500).json({ message: "Internal server error." });
  }
};


const deleteGroup = async (req, res) => {
  const  id  = req.params.id;

  try {
    const DeleteGroup = await prisma.group.delete({
      where: {
        id: parseInt(id)
      }
    })

    return res.json(DeleteGroup)
  } catch (error) {
    console.log("Error deleting the group", error)
    return res.json(error)
  }
}

const clearCheck = async (req, res) => {
  const { groupId } = req.body;

  try {
    const group = await prisma.group.findUnique({
      where: {
        id: parseInt(groupId)
      },
      include: {
        expenses: {
          include: {
            payer: true
          }
        },
        groupUsers: {
          include: {
            user: true
          }
        }
      }
    });

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    const { expenses, groupUsers } = group;

    
    const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    
    const numberOfUsers = groupUsers.length;
    const fairShare = totalExpense / numberOfUsers;

    
    const balances = {};
    groupUsers.forEach(({ user }) => {
      balances[user.id] = {
        name: user.name,
        paid: 0,
        balance: 0
      };
    });

    
    expenses.forEach(expense => {
      balances[expense.payerId].paid += expense.amount;
    });

    
    for (const userId in balances) {
      const user = balances[userId];
      user.balance = parseFloat((user.paid - fairShare).toFixed(2));
    }

    
    const creditors = [];
    const debtors = [];

    for (const [userId, user] of Object.entries(balances)) {
      const entry = {
        userId: parseInt(userId),
        name: user.name,
        balance: user.balance
      };

      if (user.balance > 0) creditors.push(entry);
      else if (user.balance < 0) debtors.push(entry);
    }

    
    creditors.sort((a, b) => b.balance - a.balance);
    debtors.sort((a, b) => a.balance - b.balance);

    
    const transactions = [];

    for (const debtor of debtors) {
      let owed = Math.abs(debtor.balance);

      for (const creditor of creditors) {
        if (owed === 0) break;
        if (creditor.balance === 0) continue;

        const payAmount = Math.min(owed, creditor.balance);

        transactions.push({
          from: debtor.name,
          to: creditor.name,
          amount: parseFloat(payAmount.toFixed(2))
        });

        creditor.balance -= payAmount;
        owed -= payAmount;
      }
    }

    return res.json({
      totalExpense,
      fairShare: parseFloat(fairShare.toFixed(2)),
      balances,
      transactions
    });

  } catch (error) {
    console.error("Error clearing the check:", error);
    return res.status(500).json({ message: "Server error while clearing check" });
  }
};



module.exports = { getGroup, postGroup, postGroupUser, clearCheck, deleteGroup };
