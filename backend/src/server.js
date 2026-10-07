require("dotenv").config();
const connectDB = require("./config/db");

connectDB()
  .then(() => console.log("Ready"))
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });