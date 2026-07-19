// IMPORT MONGOOSE
const mongoose = require("mongoose")


// CONNECTING TO DB
const connectDB = async () =>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/life_rpg");

        console.log("✅ MongoDB connected");

    } catch (error) {

        console.error("❌ MongoDB connection failed");
        throw error;

    }
}

module.exports = connectDB