const {connectDB} = require("../utils/database.js");
const {app} = require("./index.js");
//const app = require("./src/index.js");

require("dotenv").config();

// Define the port number
const PORT = process.env.PORT || 3000;

// Configure the server to listen to the specified port
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Example Express server started on port: ", PORT);
    });    
})

