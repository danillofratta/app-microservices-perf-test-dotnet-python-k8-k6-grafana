
using RabbitMQ.Client;
using RabbitMQ.Client.Events;
using System.Text;

var rabbitHost = Environment.GetEnvironmentVariable("RABBIT_HOST") ?? "localhost";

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

Console.WriteLine("RabbitMQ Consumer .NET waiting for messages...");
var consumer = new EventingBasicConsumer(channel);
consumer.Received += (model, ea) =>
{
    var body = ea.Body.ToArray();
    var message = Encoding.UTF8.GetString(body);
    Console.WriteLine($"[RabbitMQ] Received: {message}");
};
channel.BasicConsume(queue: "test_queue", autoAck: true, consumer: consumer);

var waitHandle = new ManualResetEvent(false);
waitHandle.WaitOne();

