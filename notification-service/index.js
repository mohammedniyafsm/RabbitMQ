const express = require('express')
const app = express()
const port = 3002
const mongoose = require('mongoose');

app.use(express.json());

mongoose.connect('mongodb://mongo:27017/tasks').then(()=> console.log("Connected to Database"))
.catch( err => console.error("mongoDb connection Error",err));

const TaskSchema = new mongoose.Schema({
    title : String,
    description : String,
    userId: String,
    createdAt: {
        type: Date,
        default:Date.now
    }
})

const Task = mongoose.model('Task',TaskSchema);

app.post('/task',async(req,res)=>{
    const { title ,description,userId } = req.body;
    try {
        const task = new Task({ title ,description,userId });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        console.log("Error saving",error);
        res.status(500).json({error: "internal sever error"});
    }
})


app.get('/task',async(req,res)=>{
    try {
        const task = await Task.find();
        res.json(task);
    } catch (error) {
         console.log("Error saving",error);
        res.status(500).json({error: "internal sever error"});
    }
})

app.get('/', (req, res) => {
  res.send('Get Ur Tasks');
})

app.listen(port, () => {
  console.log(`Task Services  listening on port ${port}`)
})
