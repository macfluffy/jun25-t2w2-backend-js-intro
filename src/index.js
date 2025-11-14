console.log("Hello from the backend");

//Import the package
const express = require("express");

// Define the isntance of Express server
const app = express();

//Use the express.json() middlewqare to parse incoming JSON body
app.use(express.json());
//app.use(urlencoded({extended:true}));

// Define the port number
const port = 3000;

app.get("/", (request, response) => {
    console.log("hello world!");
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

// Configure the server to listen to the specified port
app.listen(port, () => {
    console.log("Example Express server started on port: ", port);
});