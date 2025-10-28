import amqp from "amqplib";

const rabbitHost = process.env.RABBIT_HOST || "rabbitmq";

const start = async () => {
  const conn = await amqp.connect(`amqp://guest:guest@${rabbitHost}:5672`);
  const ch = await conn.createChannel();
  await ch.assertQueue("test_queue", { durable: false });

  console.log("Node RabbitMQ consumer waiting...");
  ch.consume("test_queue", msg => {
    console.log("[RabbitMQ] Received:", msg.content.toString());
    ch.ack(msg);
  });
};

start();
