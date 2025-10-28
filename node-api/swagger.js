import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Node API Message Publisher",
      version: "1.0.0",
    },
  },
  apis: ["./index.js"], // <-- aqui ele lê as anotações no seu código
};

const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app) {
  app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
