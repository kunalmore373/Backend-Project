const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/miniProject')

const userSchema = new mongoose.Schema({
    name : String ,
    username : String ,
    email : String ,
    password : String,
    age : Number
    posts : [ {
})

const User = mongoose.model('User', userSchema);

module.exports = User;