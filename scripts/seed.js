require("dotenv").config();

const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");
const Product = require("../models/Product");

const categories = [
    "Furniture",
    "Electronics",
    "Clothing",
    "Books",
    "Sports"
];

const TOTAL_PRODUCTS = 200000;
const BATCH_SIZE = 5000;

async function seedProducts (){
    try{
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        let inserted = 0;

        while(inserted < TOTAL_PRODUCTS){
            const batch = [];

            for(let i=0; i<BATCH_SIZE; i++){
                batch.push({
                    name : faker.commerce.productName(),
                    category : categories[Math.floor(Math.random() * categories.length)],
                    price : Number(faker.commerce.price())
                });
            }

            await Product.insertMany(batch);

            inserted += BATCH_SIZE;

            console.log(`${inserted}/${TOTAL_PRODUCTS} products inserted`);
        }

        console.log("seeding completed");

        process.exit();
    }
    catch(err){
        console.log(err);
        process.exit(1);
    }
}
 
seedProducts();