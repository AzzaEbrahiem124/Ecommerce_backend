
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const { register } = require("../controllers/auth.controller");

const router = express.Router();



router.post("/register", register);



router.post("/login", async (req, res) => {
    try {
        const user = await User.findByCredentials(
            req.body.email,
            req.body.password
        );

        const token = jwt.sign(
            { id: user._id },
            "azza500",
            { expiresIn: "7d" }
        );

      
        user.tokens = user.tokens.concat({ token });
        await user.save();

        user.password = undefined;

        res.status(200).send({
            user,
            token
        });

    } catch (e) {
        res.status(400).send({ error: e.message });
    }
});

module.exports = router;