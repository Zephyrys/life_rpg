const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Finance routes");
});

module.exports = router;