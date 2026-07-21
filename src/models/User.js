// IMPORT MONGOOSE
const mongoose = require("mongoose");

// CREAtING A SCHEMA
const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required:true 
    },
    email:{
        type: String,
        required:true
    },
    password:{
        type: String,
        required:true
    }

})

// CREATING A USER
const User = mongoose.model("User", userSchema);

module.exports = User
