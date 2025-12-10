const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
    const saltsRounds = 10;
    return await bcrypt.hash(password, saltsRounds)
}

const comparePassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword)
}



module.exports = {comparePassword, hashPassword}