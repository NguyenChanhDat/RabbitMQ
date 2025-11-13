#!/usr/bin / env node
var amqp = require('amqplib/callback_api');

var queue = 'task_queue';
amqp.connect('amqp://localhost', function (error0, connection) {
    // This makes sure the queue is declared before attempting to consume from it
    connection.createChannel(function (error1, channel) {
        console.log(" [*] Waiting for messages in worker. To exit press CTRL+C", queue);
        channel.assertQueue(queue, {
            durable: true
        });

        channel.consume(queue, function (msg) {
            var secs = msg.content.toString().split('.').length - 1;

            console.log(" [x] Received %s", msg.content.toString());
            setTimeout(function () {
                console.log(" [x] Done");
            }, secs * 1000);
        }, {
            // automatic acknowledgment mode,
            // see /docs/confirms for details
            noAck: true
        });
    });
});