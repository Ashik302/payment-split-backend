const express = require("express");
const user = express.Router();
const { getUser, postUser, loginUser, checkUser, inviteUser } = require("../controller/user.controller")

user.post('/register', postUser);
user.post('/check', checkUser);
user.get('/:id', getUser);
user.post('/login', loginUser);
user.post('/invite', inviteUser)
module.exports = user;