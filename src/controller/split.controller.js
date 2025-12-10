const prisma = require("../prisma/client");

const getSplit = async (req, res) => {
     res.json({message: "running sucess get split"})
}

const postSplit = async (req, res) => {
     res.json({message: "running sucess post split"})
}

module.exports = {getSplit, postSplit};
