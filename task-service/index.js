const express = require('express')
const app = express()
const port = 3001
const mongoose = require('mongoose');
const amqp = require('amqplib');

app.use(express.json());

mongoose.connect('mongodb://mongo:27017/tasks').then(() => console.log("Connected to Database"))
    .catch(err => console.error("mongoDb connection Error", err));

const TaskSchema = new mongoose.Schema({
    title: String,
    description: String,
    userId: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Task = mongoose.model('Task', TaskSchema);

app.post('/task', async (req, res) => {
    const { title, description, userId } = req.body;
    try {
        const task = new Task({ title, description, userId });
        await task.save();
        const message = { taskId: task_id, userId, tittle };

        if (!channel) {
            return res.status(503).json({ error: "RabbitMq Not connected" });
        }

        channel.sendToQueue("task_created", Buffer.from(
            JSON.stringify(message)
        ))


        res.status(201).json(task);
    } catch (error) {
        console.log("Error saving", error);
        res.status(500).json({ error: "internal sever error" });
    }
})

let channel, connection;

async function connectRabbitMQWithRetry(retries = 5, delay = 3000) {
    while (retries) {
        try {
            connection = await amqp.connect("amqb://rabbitmq");
            channel = await connection.createChannel();
            await channel.assertQueue("task_created");
            console.log("Cpnnected to RabbitMq");
            return;
        } catch (error) {
            console.error("RabbbitMq connection errror", error.message);
            retries--;
            console.error("Retry Again ", retries);
            await new Promise(res => setTimeout(res, delay))
        }
    }
}

app.get('/task', async (req, res) => {
    try {
        const task = await Task.find();
        res.json(task);
    } catch (error) {
        console.log("Error saving", error);
        res.status(500).json({ error: "internal sever error" });
    }
})

app.get('/', (req, res) => {
    res.send('Get Ur Tasks');
})

app.listen(port, () => {
    console.log(`Task Services  listening on port ${port}`);
    connectRabbitMQWithRetry();
})
