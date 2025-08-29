const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const port = 3020

const app = express();
app.use(express.static(__dirname));
app.use(express.urlencoded({extended:true}))

mongoose.connect('mongodb://localhost:27017/students', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', () => {
    console.log('Database connected successfully');
});

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    course:String,
    semester:Number,
    complaint:String
})
const Users = mongoose.model("data",userSchema)

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'complain.html'))
})

app.post('/post',async (req,res)=>{
    const {name,email,course,semester,complaint} = req.body
    const user = new Users({
            name,
            email,
            course,
            semester,
            complaint
    })
    await user.save()
    console.log(user)
    res.send("complain submitted succesfull")
})

app.listen(port,()=>{
    console.log("server started")
})