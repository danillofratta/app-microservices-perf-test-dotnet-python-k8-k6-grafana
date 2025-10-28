
# 🧪 Performance & Load Test with .NET, Python, Nodejs, RabbitMQ, and Kafka

This project demonstrates performance testing using **.NET Minimal API** and **Python FastAPI** and **NodeJs** with **RabbitMQ** and **Kafka** message brokers.  
It enables **publisher/consumer benchmarks** and **load tests** using **k6**.

---

## 📂 Project Structure

```
perf-test-dotnet-python-mq/
│
├── dotnet-api/                   # .NET Minimal API publisher (Rabbit + Kafka)
├── dotnet-rabbit-consumer/       # .NET RabbitMQ consumer
├── dotnet-kafka-consumer/        # .NET Kafka consumer
│
├── python-api/                   # Python FastAPI publisher (Rabbit + Kafka)
├── python-rabbit-consumer/       # Python RabbitMQ consumer
├── python-kafka-consumer/        # Python Kafka consumer
|
├── node-api/                   # Node FastAPI publisher (Rabbit + Kafka)
├── node-rabbit-consumer/       # Node RabbitMQ consumer
├── node-kafka-consumer/        # node Kafka consumer
│
├── docker-compose.yml        # Infrastructure for all services
│
└── load-test/
    └── script.js                 # Load testing script using k6
```

---

## 🚀 How to Run

### 1️⃣ Requirements

- Docker & Docker Compose
- .NET 8 SDK
- Python 3.11+
- [k6](https://k6.io/) for load testing

---

### 2️⃣ Start Everything

```bash
cd infra
docker compose up --build
```

This will start:
- RabbitMQ (`localhost:5672`, dashboard at `localhost:15672`)
- Zookeeper (`localhost:2181`)
- Kafka (`localhost:9092`)
- .NET API (`localhost:5000`)
- Python API (`localhost:8000`)
- All .NET and Python consumers

---

## 🔁 Publish Messages

### .NET API
```bash
curl -X POST http://localhost:5000/api/publish/rabbit -H "Content-Type: application/json" -d "{"message": "Hello from .NET Rabbit"}"
curl -X POST http://localhost:5000/api/publish/kafka -H "Content-Type: application/json" -d "{"message": "Hello from .NET Kafka"}"
```

### Python API
```bash
curl -X POST http://localhost:8000/publish/rabbit -H "Content-Type: application/json" -d "{"message": "Hello from Python Rabbit"}"
curl -X POST http://localhost:8000/publish/kafka -H "Content-Type: application/json" -d "{"message": "Hello from Python Kafka"}"
```

Each message will appear in the respective consumer logs.

---

## ⚙️ Load Testing

Run **k6** to simulate concurrent publishers sending messages:

```bash
cd load-test
k6 run script.js
if you install grafana:
k6 run --out influxdb=http://localhost:8086/k6 script.js
```

This script simulates **10 virtual users** for **30 seconds** continuously sending messages to both APIs.

---

## 📊 Monitoring

- RabbitMQ Dashboard → [http://localhost:15672](http://localhost:15672)
- Kafka can be monitored using CLI or external UI tools such as **Kafdrop** or **Kafka UI**.

---

## ☸️ Kubernetes (optional)

To deploy this setup on Kubernetes:
1. Create deployments and services for each API and consumer.
2. Use Helm charts for RabbitMQ and Kafka (Bitnami recommended).
3. Run distributed load tests using **k6 cloud** or multiple pods.

---

## 🧠 Notes

- Each stack (.NET and Python) includes publishers and consumers for both RabbitMQ and Kafka.
- Docker Compose handles all dependencies and service startup order.
- Easily extend to other message brokers or databases for comparison.

---

## 📈 Suggested Extensions

- Add **Prometheus + Grafana** for real-time metrics.
- Integrate **Jaeger** for tracing between microservices.
- Include message persistence and dead-letter queues for advanced tests.

---

## 👨‍💻 Author

Created by **Danillo Fratta**  
Senior Full Stack Developer (.NET, Python, Angular, Next.js)

---
