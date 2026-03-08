const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username:{
        type: String,
        required:[true, "Please enter the username"]
    },
    email:{
        type: String,
        required:[true, "Please enter the email"],
        unique:[true, "The email is already registered"]
    },
    password:{
        type:String,
        required:[true, "Enter the password"]
    },
},
{
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);
