const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name : String,
        price : Number,
        category : String
    },
    {
        timestamps : true
    }
);

productSchema.index({
    category : 1,
    updatedAt : -1,
    _id : -1
});

module.exports = mongoose.model("Product", productSchema);