
const express = require("express");
const group = express.Router();
const {
    getGroup, 
    postGroup, 
    postGroupUser,
    clearCheck,
    deleteGroup,
} = require("../controller/group.controller")

group.get('/:id', getGroup);
group.delete('/:id', deleteGroup);
group.post('/new', postGroup);
group.post('/user', postGroupUser)
group.post('/clearCheck', clearCheck)

module.exports = group;