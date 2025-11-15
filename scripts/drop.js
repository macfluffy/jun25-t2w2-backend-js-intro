const {connectDB, disconnectDB} = require("../utils/database.js");
const mongoose = require("mongoose");

async function dropDB(){
    await connectDB();
    await mongoose.connection.dropDatabase();   //Not recommended in prod env
    console.log("Database dropped!");
    await disconnectDB();
}

dropDB();