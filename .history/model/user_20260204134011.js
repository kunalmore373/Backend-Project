const mongoose = require('mongoose');

mongoose.connect ('mongodb://127.1.1.0:27017/miniProject');

const userSchema = new mongoose.Schema({
    name : String ,
    username : String ,
    email : String ,
    password : String,
    age : Number
})

const User = mongoose.model('User', userSchema);

module.exports = User;