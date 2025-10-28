# Usar imagem oficial Python 3.11 slim
FROM python:3.11-slim

# Definir diretório de trabalho
WORKDIR /app

# Copiar requirements.txt e instalar dependências
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar o código do consumer
COPY . .

# Variáveis de ambiente padrão (podem ser sobrescritas pelo docker-compose)
ENV RABBIT_HOST=amqp://guest:guest@rabbitmq:5672/

# Rodar o consumer
CMD ["python", "main.py"]
