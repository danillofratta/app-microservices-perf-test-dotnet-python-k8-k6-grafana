import express from "express";
import amqp from "amqplib";
import { Kafka } from "kafkajs";
import { setupSwagger } from "./swagger.js";

const app = express();
app.use(express.json());

setupSwagger(app);

const rabbitHost = process.env.RABBIT_HOST || "rabbitmq";
const kafkaBroker = process.env.KAFKA_BROKER || "kafka:9092";

/**
 * @swagger
 * /api/publish/rabbit:
 *   post:
 *     summary: Publish message to RabbitMQ
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent
 */
app.post("/api/publish/rabbit", async (req, res) => {
  const { message } = req.body;
  const conn = await amqp.connect(`amqp://guest:guest@${rabbitHost}:5672`);
  const ch = await conn.createChannel();
  await ch.assertQueue("test_queue", { durable: false });
  ch.sendToQueue("test_queue", Buffer.from(message));  
  await ch.close();
  await conn.close();
  console.log("[RabbitMQ] Sent:", message);
  res.json({ status: "sent to rabbit", message });
});

/**
 * @swagger
 * /api/publish/kafka:
 *   post:
 *     summary: Publish message to Kafka
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent
 */
app.post("/api/publish/kafka", async (req, res) => {
  const { message } = req.body;
  const kafka = new Kafka({ brokers: [kafkaBroker] });
  const producer = kafka.producer();
  await producer.connect();
  await producer.send({
    topic: "test_topic",
    messages: [{ value: message }]
  });
  await producer.disconnect();
  res.json({ status: "sent to kafka", message });
});

app.listen(3001, () => console.log("Node API running on port 3001"));
