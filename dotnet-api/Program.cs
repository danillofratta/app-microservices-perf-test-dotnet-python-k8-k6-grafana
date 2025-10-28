
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using RabbitMQ.Client;
using Confluent.Kafka;
using System.Text;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();

var rabbitHost = Environment.GetEnvironmentVariable("RABBIT_HOST") ?? "localhost";
var kafkaBroker = Environment.GetEnvironmentVariable("KAFKA_BROKER") ?? "localhost:9092";

app.MapPost("/api/publish/rabbit", (string message) =>
{    
    var factory = new ConnectionFactory()
    {
        HostName = rabbitHost,
        Port = 5672,
        UserName = "guest",
        Password = "guest"
    };
    using var connection = factory.CreateConnection();
    using var channel = connection.CreateModel();

    channel.QueueDeclare(queue: "test_queue", durable: false, exclusive: false, autoDelete: false, arguments: null);

    var body = Encoding.UTF8.GetBytes(message);
    channel.BasicPublish(exchange: "", routingKey: "test_queue", basicProperties: null, body: body);

    return Results.Ok(new { status = "sent to rabbit", message });
});

app.MapPost("/api/publish/kafka", async (string message) =>
{
    var config = new ProducerConfig
    {
        BootstrapServers = kafkaBroker
    };
        
    using var producer = new ProducerBuilder<Null, string>(config).Build();
    await producer.ProduceAsync("test_topic", new Message<Null, string> { Value = message });
    return Results.Ok(new { status = "sent to kafka", message });
});

app.Run("http://0.0.0.0:5000");
