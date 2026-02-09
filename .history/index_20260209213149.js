const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');
const userModel = require('./model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const postModel = require('./model/post') ;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use ( cookieParser() ) ;
app.use ( express.json() ) ;
app.use ( express.urlencoded ( { extended: true } ) ) ;
app.use ( express.static ( path.join ( __dirname , 'public' ) ) ) ;


app.get ("/register" , ( req , res ) => { 
    res.render ( "register.ejs" ) ;
})

app.post ( "/register" , async ( req , res ) => {
    const { username , name , email , password , age } = req.body ;

    //if the email already exists
    const user = await userModel.findOne ( { email }) ;

    if ( user) {
        return res.status ( 400 ).send ( "Email already exists" ) ;
    }

    const hashedPassword = bcrypt.hashSync ( password , 10 ) ;

    const newUser = await userModel.create({
        username ,
        name , 
        email , 
        password : hashedPassword ,
        age
    })

    const token = jwt.sign({ id : newUser._id } , "KunalSecretKey" ) ;

    res.cookie ( "token" , token ) ;

    return res.redirect ( "/login" ) ;

});

app.get ( "/login" , ( req , res ) => {
    res.render ( "login.ejs" ) ;
}) ;

app.post("/login", async (req, res) => {
    const { username , password } = req.body ;
    const user = await userModel.findOne ( { username } ) ;

    if ( !user ) {
        res.redirect ( "/register" ) ;
    }

    const passwordMatch = bcrypt.compareSync ( password , user.password ) ;

    if ( !passwordMatch ) {
        res.redirect ( "/login" ) ;
    }

    const token = jwt.sign({ id: user._id }, "KunalSecretKey");
    res.cookie ( "token" , token ) ;
    console.log('req.user:', req.user);

    res.redirect ( "/profile" ) ;
});

app.get("/logout" , ( req, res) =>{
    res.clearCookie("token", "");
    res.redirect("/login");
})

app.get("/profile" , isLoogedIn , async ( req , res ) => {
    let user = await userModel.findById ( req.user.id ).populate ( "posts" ) ; 
    res.render ( "profile.ejs"  , { user } ) ;
}) 

app.post('/post' , isLoogedIn , async ( req , res ) => {
   let user = await userModel.findById ( req.user.id ) ;
   const { title , content } = req.body ;
   let post =await postModel.create ( {
    title , 
    content , 
    userId : user._id
   } ) ;

   user.posts.push ( post._id ) ;
   await user.save() ;

   res.redirect ( "/profile" ) ;
});

app.post ( "/like/:_id" , isLoogedIn , async ( req , res ) => {
    let post = await postModel.findById ( req.params._id ) ;
    
    if ( post.likes.indexOf ( req.user.id) === -1 ){
        post.likes.push ( req.user.id ) ;
    }
    else {
        post.likes.splice ( post.likes.indexOf ( req.user.id ) , 1 ) ; 
    }

    await post.save() ;
    res.redirect ( "/profile" ) ;
} ) ;

app.get ( "/edit/:_id" , isLoogedIn , async ( req , res ) => {  
    let post = await postModel.findById ( req.params._id ) ;
    res.render ( "edit.ejs" , { post  , user } ) ;
} ) ;

app.post ( "/edit/:_id" , isLoogedIn , async ( req , res ) =>{
    let 
    let post = await postModel.findOneAndUpdate ( {_id : req.params._id} , ( content : req.body.content ) ) ;
    res.redirect ( "/profile" ) ;
})

function isLoogedIn(req, res, next) {
    const token = req.cookies.token ;
    if ( !token ) { 
        return res.redirect ( "/login" ) ;
    }
    else {
        let data = jwt.verify ( token , "KunalSecretKey" ) ;
        req.user = data ;
        next() ;
    }
}

app.listen ( 3000 , () => {
    console.log ( "Server is running on port 3000" ) ;
} ) ;