const CryptoJS = require("crypto-js");

const SECRET_KEY = process.env.INVITE_SECRET || "asdasdweqd2341221!@#!@#122";

const decodeToken = (token) => {
  if (!token) {
    throw new Error("Token is required for decoding.");
  }

  try {
    const bytes = CryptoJS.AES.decrypt(decodeURIComponent(token), SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) {
      throw new Error("Invalid or corrupted token.");
    }

     const [email] = decrypted.split("");

    return { email };
  } catch (error) {
    console.error("Error decoding token:", error.message);
    throw new Error("Failed to decode token.");
  }
};

module.exports = { decodeToken };
