
import os
from dotenv import load_dotenv
import pika

load_dotenv()

rabbit_url  = os.getenv("RABBIT_HOST", "amqp://guest:guest@rabbitmq:5672/")

if not rabbit_url.endswith("/"):
    rabbit_url += "/"

params = pika.URLParameters(rabbit_url)

connection = pika.BlockingConnection(params)

channel = connection.channel()
channel.queue_declare(queue="test_queue")

def callback(ch, method, properties, body):
    print(f"[RabbitMQ] Received: {body.decode()}")

channel.basic_consume(queue="test_queue", on_message_callback=callback, auto_ack=True)
print("RabbitMQ Consumer Python waiting for messages...")
channel.start_consuming()
