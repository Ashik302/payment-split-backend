const express = require("express");
const expense  = express.Router();
const { getExpense, postExpense } = require("../controller/expense.controller")

expense.get('/', getExpense);
expense.post('/new', postExpense);

module.exports = expense;