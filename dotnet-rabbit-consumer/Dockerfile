FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /app

# Copia os arquivos do projeto
COPY . .

# Restaura e builda o projeto
RUN dotnet restore
RUN dotnet build -c Release -o /out

# Executa o binário
ENTRYPOINT ["dotnet", "/out/dotnet-rabbit-consumer.dll"]
