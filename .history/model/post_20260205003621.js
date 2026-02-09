const mongoose = require ( "mongoose" ) ;


const postSchema = new mongoose.Schema ( {
    userID : mongoose.Schema.Types.ObjectId ,
    title : String ,
    content : String ,
    createdAt : { type : Date , default : Date.now }
    