// IMPORT EXPRESS
const express = require("express");

// CRATING ROUTER
const router = express.Router();

// ROUTES
// GET
router.get("/", (req, res) => {
    res.status(200).send("Auth routes");
});

// POST
// REGISTRATION
router.post("/register",(req,res)=>{
    // Destruct body
    const 
    {
        username,
        email, 
        password
    } = req.body
   

    // WRONG DATA CHECK
    if (!username || !email || !password){

        console.log("Registration validation failed");

        return res.status(400).json({message : "Wrong data"})
    }

    console.log(`Trying to register user: ${email}`)

    console.log(req.body)
        
    // CREATING USER

    res.status(201).json({message:"User created"});
})



module.exports = router;