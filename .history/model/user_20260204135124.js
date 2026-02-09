const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/miniProject', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err.message || err));

const userSchema = new mongoose.Schema({
    name : String ,
    username : String ,
    email : String ,
    password : String,
    age : Number
})

const User = mongoose.model('User', userSchema);

module.exports = User;