// Producer
channel.sendToQueue("tasks", Buffer.from("job"));
// Consumer
channel.consume("tasks", (msg) => console.log(msg.content.toString()));
