console.log("Hello from the backend");

//Import the package
const express = require("express");

//Import the pokemon router
const pokemonRoutes = require("../routes/pokemonRoutes");

// Define the isntance of Express server
const app = express();

//Use the express.json() middlewqare to parse incoming JSON body
app.use(express.json());

//Useful for HTML forms (POST/PUT/PATCH)
app.use(express.urlencoded({extended:true}));
app.use("/pokemonRoutes", pokemonRoutes);

app.get("/", (request, response) => {
    response.json({
        "message": "Hello World!"
    });
});

app.get("about", (request, response) => {
    response.json({
        "message": "This is an about page."
    })
})

app.get("/hello/:name", (request, response) => {
    const userName = request.params.name;
    response.json({
        "message": `Hello from ${userName}`
    });
});

//GET route
app.get("/profile", (request, response) => {
    //Let's say the profile info comes from the database
    const userProfile = {
        name: "Alice",
        age: 10,
        favouritePokemon: "Pikachu"
    };

    //Send the response to the front-end
    response.json({
        "message": "Details about you",
        "data": userProfile
    });
});

//POST route
app.post("/add-user", (request, response) => {
    //Get the details from the front-end, request body
    const {name, age} = request.body;

    //Another way of unpacking the request body
    //const name = request.body.name;
    //const age = request.body.age;

    //Simulate storing thenew user to DB
    response.status(201).json({
        "message": `Add ${name} user successfully!`
    });
});

//Exportt the app instance to server.js
module.exports = {app};
//module.exports = app ;