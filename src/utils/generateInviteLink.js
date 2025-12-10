const CryptoJS = require("crypto-js");

const SECRET_KEY = process.env.INVITE_SECRET || "asdasdweqd2341221!@#!@#122";


const generateInviteLink = (email) => {
  if (!email) {
    throw new Error("Email is required to generate an invite link.");
  }

  const payload = email;
  const encrypted = CryptoJS.AES.encrypt(payload, SECRET_KEY).toString();

  const baseURL = "http://localhost:8081";
  return `${baseURL}/signin/invite?token=${encodeURIComponent(encrypted)}`;
};
module.exports = { generateInviteLink };
