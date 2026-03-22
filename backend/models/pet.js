const mongoose = require("mongoose");

const petSchema = mongoose.Schema({
    category: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    photoUrls: {
        type: String,
        required: true,
    },
    tags: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    }
})

const Pet = mongoose.model("Pet", petSchema)
module.exports = Pet;