const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');
const userModel = require('./model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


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
        res.status ( 400 ).send ( "Email already exists" ) ;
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
    console.log ( "Cookie sent:", token ) ;

    res.status ( 201 ).send ( "User registered successfully" ) ;
    res.redirect ( "/login" ) ;

});

app.get ( "/login" , ( req , res ) => {
    res.render ( "login.ejs" ) ;
}) ;

app.post("/login", async (req, res) => {
    const { username , password } = req.body ;
    const user = await userModel.findOne ( { username } ) ;

    if ( !user ) {
        res.status ( 400 ).send ( "Invalid username or password" ) ;
        res.redirect ( "/register" ) ;

    }

    const passwordMatch = bcrypt.compareSync ( password , user.password ) ;

    if ( !passwordMatch ) {
        res.status ( 400 ).send ( "Invalid username or password" ) ;
        res.redirect ( "/login" ) ;
    }

    const token = jwt.sign({ id: user._id }, "KunalSecretKey");
    res.cookie ( "token" , token ) ;
    console.log ( "Cookie sent:" , token ) ;

    res.status ( 200 ).send ( "Login successful" ) ;
    // If you expect middleware to attach data, check `req.user`.
    console.log('req.user:', req.user);
    console.log('token payload:', jwt.decode(token));
    res.redirect ( "/profile" ) ;
});

app.get("/logout" , ( req, res) =>{
    res.clearCookie("token", "");
    res.redirect("/login");
})

app.get("/profile" , isLoogedIn , async ( req , res ) => {
    console.log ( req.user ) ;
    res.redirect("/login") ;
}) ;

function isLoogedIn(req, res, next) {
    const token = req.cookies && req.cookies.token;

    if (!token) return res.redirect("/login");

    try {
        const data = jwt.verify(token, "KunalSecretKey");
        // Attach payload for downstream handlers
        req.user = data;
        req.data = data;
        return next();
    } catch (err) {
        console.error('JWT verification failed:', err.message || err);
        return res.redirect("/login");
    }
}

app.listen ( 3000 , () => {
    console.log ( "Server is running on port 3000" ) ;
} ) ;