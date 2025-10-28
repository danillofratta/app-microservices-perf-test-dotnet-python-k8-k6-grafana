
import os
from confluent_kafka import Consumer

kafka_broker = os.getenv("KAFKA_BROKER", "localhost:9092")

consumer = Consumer({
    "bootstrap.servers": kafka_broker,
    "group.id": "python-consumer-group",
    "auto.offset.reset": "earliest"
})

consumer.subscribe(["test_topic"])
print("Kafka Consumer Python waiting for messages...")

while True:
    msg = consumer.poll(1.0)
    if msg is None:
        continue
    if msg.error():
        print(f"Error: {msg.error()}")
        continue
    print(f"[Kafka] Received: {msg.value().decode()}")
