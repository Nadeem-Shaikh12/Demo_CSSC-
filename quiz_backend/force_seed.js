const mongoose = require('mongoose');
const { seedData } = require('./seed');
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGODB_URI).then(async () => {
    console.log("Connected to Real MongoDB, running seed data...");
    await seedData();
    console.log("Completed!");
    process.exit(0);
}).catch((err) => {
    console.error(err);
    process.exit(1);
});
