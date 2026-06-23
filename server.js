const express = require("express");
const app = express();
const mongoose = require("mongoose");

const productRoutes = require("./routes/routes");

require("dotenv").config();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/", productRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected")

        app.listen(PORT, () => console.log(`Server started at port : ${PORT}`));
    })
    .catch(err => console.error("MongoDB error:", err));




