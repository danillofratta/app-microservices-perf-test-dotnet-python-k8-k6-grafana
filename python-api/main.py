
import os
from dotenv import load_dotenv
from fastapi import FastAPI
import pika, json
from confluent_kafka import Producer

app = FastAPI()

load_dotenv()

rabbit_host = os.getenv("RABBIT_HOST", "localhost")

params = pika.ConnectionParameters(
    host=rabbit_host,
    port=5672,
    credentials=pika.PlainCredentials('guest', 'guest')
)
kafka_broker = os.getenv("KAFKA_BROKER", "localhost:9092")

@app.post("/api/publish/rabbit")
def publish_rabbit(message: str):
    connection = pika.BlockingConnection(params)    
    channel = connection.channel()
    channel.queue_declare(queue="test_queue")
    channel.basic_publish(exchange="", routing_key="test_queue", body=message.encode())
    connection.close()
    return {"status": "sent to rabbit", "message": message}

@app.post("/api/publish/kafka")
def publish_kafka(message: str):    
    producer = Producer({"bootstrap.servers": kafka_broker})
    producer.produce("test_topic", value=message.encode())
    producer.flush()
    return {"status": "sent to kafka", "message": message}
