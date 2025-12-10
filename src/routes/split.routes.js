const express = require("express");
const split  = express.Router();
const { getSplit, postSplit } = require("../controller/split.controller")

split.get('/', getSplit);
split.post('/', postSplit);

module.exports = split;