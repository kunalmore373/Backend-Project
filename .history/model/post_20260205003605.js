const mongoose = require ( "mongoose" ) ;


const postSchema = new mongoose.Schema ( {
    userID : String ,
    title : String ,
    content : String ,
    