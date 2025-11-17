const {connectDB, disconnectDB} = require("../utils/database");

// Import Models
const {Pokemon} = require("../models/pokemon");
const {Trainer} = require("../models/trainer");

// Run this to seed
async function run() {
    //1. Connect to the DB
    await connectDB();

    //2. Create a new value (Pokemon)
    const starterPack = [
        {name: "Bulbasaur", type: 1234},
        {name: "Charmander", type: "fire"},
        {name: "Squirtle", type: "water"}
    ];

    const ash = await Trainer.create({
        name: "Ash Ketchum"
    });

    const pika = await Pokemon.create({
        name: "Pikachu",
        description: {
            en: 'An Electric-type Pokemon',
            fr: 'Le Electric Pokemon',
            jp: 'Also an electric-Type Pokemon'
        },
        type: "Electric",
        level: 10,
        trainer: ash._id
    });
    
    //3. Store it in the database
    await pika.save();
    const insertBulkPokemon = await Pokemon.insertMany(starterPack, {ordered: false});
    console.log("Bulk Inserted Pokemon: ", insertBulkPokemon);
    console.log("Saved: ", pika);

    //4. Disconnect from the DB
    await disconnectDB();
    console.log("Seeding completed and DB disconnected.");
}

run();