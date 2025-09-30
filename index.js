const express = require('express');
const jwt= require('jsonwebtoken');
const mongoose = require('mongoose');
const JWT_SECRET = "shivansh5317"

const {UserModel,TodoModel} = require("./db")

mongoose.connect("mongodb+srv://shivanshsahumec23_db_user:xK74bdSj-ba-p%25B@cluster0.t5a3u3b.mongodb.net/newdatabase")
const app = express();
app.use(express.json());    

app.post('/signup',async function(req,res){
const email = req.body.email;
const password = req.body.password;
const name = req.body.name;

await UserModel.create({
email:email,
password:password,
name:name 

})

res.json({
    message: " you are logged in"
})



});

app.post("/signin", async function(req,res){
const email = req.body.email;   
const password = req.body.password;

const user = await UserModel.findOne({
        email:email,
        password:password
    })



if(user){
    const token = jwt.sign({
        id: user._id,
        
    },JWT_SECRET);
    res.json({
token: token,
  message: "You are signed in"

    })
}
else{
    res.status(403).json({
        message: "invalid credenatials"
    })
}


});

app.post("/todo", auth ,function(req,res){
const userId = req.userId;
   res.json({
    userId : userId
   })
});


app.get("/todos", auth ,function(req,res){
    const userId = req.userId;
   res.json({
    userId : userId
   })
});

function auth(req,res,next){
const token = req.headers.token;

const decodedData = jwt.verify(token,JWT_SECRET);

if(decodedData){
    req.userId = decodedData.id;
    next();
}
else{
    res.status(403).json({
        message : "wrong credentials"
    })
}

}


app.listen(3000);