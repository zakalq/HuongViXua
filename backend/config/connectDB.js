const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Kết nối MongoDB thành công");
    console.log("Database: " + mongoose.connection.name);
}

module.exports = connectDB;
