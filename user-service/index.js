const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');

app.use(express.json());

mongoose.connect('mongodb://mongo:27017/users').then(()=> console.log("Connected to Database"))
.catch( err => console.error("mongoDb connection Error",err));

const UserSchema = new mongoose.Schema({
    name : String,
    email : String
})

const User = mongoose.model('User',UserSchema);

app.post('/users',async(req,res)=>{
    const { name ,email } = req.body;
    try {
        const user = new User({ name , email});
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        console.log("Error saving",error);
        res.status(500).json({error: "internal sever error"});
    }
})


app.get('/users',async(req,res)=>{
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
         console.log("Error saving",error);
        res.status(500).json({error: "internal sever error"});
    }
})

app.get('/', (req, res) => {
  res.send('Server Running')
})

app.listen(port, () => {
  console.log(`User Service  listening on port ${port}`)
})
