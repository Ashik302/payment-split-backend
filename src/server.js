require('dotenv').config(); // must be at the top
const express = require('express');
const cors = require('cors');
const user = require("./routes/user.routes")
const split = require("./routes/split.routes")
const payment = require("./routes/payment.routes")
const group = require("./routes/group.routes")
const expense = require("./routes/expense.routes")

const app = express();
app.use(express.json())
app.use(cors());

app.use('/api/user', user);
app.use('/api/payment',payment);
app.use('/api/group', group);
app.use('/api/split', split);
app.use('/api/expense', expense);


module.exports = app;
   