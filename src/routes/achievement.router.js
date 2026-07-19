const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Achievement routes");
});

module.exports = router;