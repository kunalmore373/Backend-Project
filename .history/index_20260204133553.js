const express = require('express');
const app = express();
const path = require('path');
const cookieParser = require('cookie-parser');

app.set ( 'views' , path.join ( __dirname , 'views' ) )
app.use ( cookieParser() ) ;
app.use ( express.json() ) ;
app.use ( express.urlencoded ( { extended: true } ) ) ;
app.use ( express.static ( path.join ( __dirname , 'public' ) ) ) ;



app.get ("/" , ( req , res ) => { 
    res.send ( "Hello, World!" ) ;
})

app.listen ( 3000 , () => {
    console.log ( "Server is running on port 3000" ) ;
} ) ;