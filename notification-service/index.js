const amqp = require('amqplib');


async function start() {
        try {
            connection = await amqp.connect("amqb://rabbitmq");
            channel = await connection.createChannel();
            await channel.assertQueue("task_created");
            console.log("Notification service is listeninig to message");

            channel.consume("task_created",(msg)=>{
                const taskData = JSON.parse(msg.content.toString());
                console.log("motification : new task",taskData.title);
                console.log("motification : new task",taskData);
                channel.ack(msg);
            })
        } catch (error) {
            console.error("RabbbitMq connection errror", error.message);
        }
    
}

start();