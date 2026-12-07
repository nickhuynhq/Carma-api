const express = require("express");
const router = express.Router();
const knex = require("knex")(require('../knexfile'));


router.get("/", async (req, res) => {
    knex
        .select("*")
        .from("cars")
        .then(carData => {
            res.json(carData);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: "Something went wrong" });
        })
});

router.get("/search", async (req, res) => {
    knex
        .select("*")
        .from("cars")
        .where("brand","=", req.query.brand)
        .where("make","=", req.query.make)
        .where("year","=", req.query.year)
        .then(carData => {
            
            res.json(carData);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: "Something went wrong" });
        })
});

router.get("/searchType", async (req, res) => {
    knex
        .select("*")
        .from("cars")
        .where("type","=", req.query.type)
        .then(carData => {
            
            res.json(carData);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: "Something went wrong" });
        })
});

router.get("/:carId", async (req, res) => {
    knex
        .select("*")
        .from("cars")
        .where("id","=", req.params.carId)
        .then(carData => {
            res.json(carData);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: "Something went wrong" });
        })
});



module.exports = router;