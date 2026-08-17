require("dotenv").config();

require("./config/firebase");
const app = require("./app");
const connectDB = require("./config/db");

connectDB();

const PORT = Number(process.env.PORT || 5001);
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => { console.log(`🚀 Server running on http://${HOST}:${PORT}`); });