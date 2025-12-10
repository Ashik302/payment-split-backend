const express = require("express");
const payment  = express.Router();
const { getPayment, postPayment } = require("../controller/payment.controller")

payment.get('/', getPayment);
payment.post('/', postPayment);

module.exports = payment;