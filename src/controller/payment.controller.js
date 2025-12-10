const prisma = require("../prisma/client");

const getPayment = async (req, res) => {
     res.json({message: "running sucess get payment"})
}

const postPayment = async (req, res) => {
     res.json({message: "running sucess post payment"})
}

module.exports = {getPayment, postPayment};