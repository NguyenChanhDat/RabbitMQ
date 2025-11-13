#!/usr/bin / env node
const amqp = require('amqplib/callback_api');
var queue = 'task_queue';
var msg = process.argv.slice(2).join(' ') || "Hello World!";
amqp.connect('amqp://localhost', (error0, connection) => {
    connection.createChannel(function (error1, channel) {
        channel.assertQueue(queue, {
            durable: true
        });
        channel.sendToQueue(queue, Buffer.from(msg), {
            persistent: true
        });
        console.log(" [x] Sent '%s'", msg);
    });
    setTimeout(function () {
        connection.close();
        process.exit(0)
    }, 500);
});