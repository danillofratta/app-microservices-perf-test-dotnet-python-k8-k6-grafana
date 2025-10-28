
using Confluent.Kafka;

var kafkaBroker = Environment.GetEnvironmentVariable("KAFKA_BROKER") ?? "localhost:9092";

var config = new ConsumerConfig
{
    BootstrapServers = kafkaBroker,
    GroupId = "dotnet-consumer-group",
    AutoOffsetReset = AutoOffsetReset.Earliest
};

using var consumer = new ConsumerBuilder<Ignore, string>(config).Build();
consumer.Subscribe("test_topic");

Console.WriteLine("Kafka Consumer .NET waiting for messages...");
while (true)
{
    var cr = consumer.Consume();
    Console.WriteLine($"[Kafka] Received: {cr.Message.Value}");
}
