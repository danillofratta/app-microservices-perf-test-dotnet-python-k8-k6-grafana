import { Kafka } from "kafkajs";

const kafkaBroker = process.env.KAFKA_BROKER || "kafka:9092";

const kafka = new Kafka({ brokers: [kafkaBroker] });
const consumer = kafka.consumer({ groupId: "node-consumer-group" });

const start = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "test_topic", fromBeginning: true });
  console.log("Node Kafka consumer waiting...");

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log("[Kafka] Received:", message.value.toString());
    }
  });
};

start();
