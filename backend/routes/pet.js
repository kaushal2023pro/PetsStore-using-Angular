const express = require("express");
const router = express.Router();
const Pet = require("../models/pet.js")

// get all pets
router.get("/pet/findByStatus", async (req, res) => {
    try {
        // get data from pets table 
        const pets = await Pet.find({});

        res.status(200).json({
            pets: pets
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: err
        })
    }
})

// add a new pet to store
router.post("/pet", async (req, res) => {
    try {
        const { category, name, photoUrls, tags, status } = req.body;

        const newPet = await Pet.create({
            category,
            name,
            photoUrls,
            tags,
            status,
        })

        res.json({
            message: "Data inserted successfully",
            pet: newPet,
        });
        console.log(newPet);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: err
        })
    }
})

// delete pet
router.delete("/pet/:id", async (req, res) => {
    try {
        // get id
        const { id } = req.params;
        console.log(id);

        // find pet by id 
        const deletePet = await Pet.findByIdAndDelete(id);

        if (!deletePet) {
            return res.status(404).json({
                message: "Pet not found"
            })
        }

        res.status(200).json({
            message: "Pet deleted successfully",
            pet: deletePet,
        })

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: err
        })
    }
})

// router.get("/setData", async (req, res) => {
//     try {
//         const pets = await Pet.create(
//             [
//                 {
//                     "category": "Dog",
//                     "name": "Buddy",
//                     "photoUrls": "https://example.com/dog1.jpg",
//                     "tags": "friendly, brown",
//                     "status": "available"
//                 },
//                 {
//                     "category": "Cat",
//                     "name": "Whiskers",
//                     "photoUrls": "https://example.com/cat1.jpg",
//                     "tags": "cute, white",
//                     "status": "pending"
//                 },
//                 {
//                     "category": "Dog",
//                     "name": "Rocky",
//                     "photoUrls": "https://example.com/dog2.jpg",
//                     "tags": "guard, strong",
//                     "status": "sold"
//                 },
//                 {
//                     "category": "Bird",
//                     "name": "Tweety",
//                     "photoUrls": "https://example.com/bird1.jpg",
//                     "tags": "small, yellow",
//                     "status": "available"
//                 },
//                 {
//                     "category": "Rabbit",
//                     "name": "Snow",
//                     "photoUrls": "https://example.com/rabbit1.jpg",
//                     "tags": "soft, white",
//                     "status": "pending"
//                 },
//                 {
//                     "category": "Dog",
//                     "name": "Max",
//                     "photoUrls": "https://example.com/dog3.jpg",
//                     "tags": "playful, black",
//                     "status": "available"
//                 },
//                 {
//                     "category": "Cat",
//                     "name": "Luna",
//                     "photoUrls": "https://example.com/cat2.jpg",
//                     "tags": "calm, grey",
//                     "status": "sold"
//                 },
//                 {
//                     "category": "Fish",
//                     "name": "Goldie",
//                     "photoUrls": "https://example.com/fish1.jpg",
//                     "tags": "golden, small",
//                     "status": "available"
//                 },
//                 {
//                     "category": "Parrot",
//                     "name": "Mithu",
//                     "photoUrls": "https://example.com/parrot1.jpg",
//                     "tags": "talking, green",
//                     "status": "pending"
//                 },
//                 {
//                     "category": "Dog",
//                     "name": "Charlie",
//                     "photoUrls": "https://example.com/dog4.jpg",
//                     "tags": "cute, fluffy",
//                     "status": "sold"
//                 },
//             ]
//         );
//         res.json({
//             message: "Data inserted successfully",
//             count: pets.length,
//         });
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ error: err.message });
//     }
// })

module.exports = router;