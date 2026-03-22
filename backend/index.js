const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const petsRoute = require("./routes/pet.js")

app.use(cors());
app.use(express.json());

main().then(() => {
    console.log("MONGOOSE conected!")
}).catch((err) => {
    console.log("PETS PROJECT ERROR: ", err)
})

async function main(){
    mongoose.connect("mongodb://127.0.0.1:27017/pets")
}

// routes
app.use("/", petsRoute);

app.listen(5000, () => {
    console.log("Server started at port 5000")
})