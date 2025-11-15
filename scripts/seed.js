const {Pokemon} = require("../models/pokemon");
const {connectDB, disconnectDB} = require("../utils/database");

async function run() {
    //1. Connect to the DB
    await connectDB();

    //2. Create a new value (Pokemon)
    const starterPack = [
        {name: "Bulbasaur", type: 1234},
        {name: "Charmander", type: "fire"},
        {name: "Squirtle", type: "water"}
    ];
    
    const pika = new Pokemon({
        name: "Pikachu",
        type: "Electric",
        level: 7
    });

    //3. Store it in the database
    await pika.save();
    const insertPokes = await Pokemon.insertMany(starterPack);
    console.log("Bulk Inserted Pokemon: ", insertPokes);
    console.log("Saved: ", pika);

    //4. Disconnect from the DB
    await disconnectDB();
}

run();