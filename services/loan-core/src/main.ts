import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import 'swagger-ui-express';
import { loadServiceConfig } from "@loan-microservices/config";
import { StructuredLogger } from "@loan-microservices/logger";
import { AppModule } from "./app.module";

const logger = new StructuredLogger("loan-core");

async function bootstrap() {
  try {
    const config = loadServiceConfig("loan-core");
    const app = await NestFactory.create(AppModule);
    app.enableShutdownHooks();

    logger.info("Setting up Swagger documentation");

    const swaggerConfig = new DocumentBuilder()
      .setTitle("Smart Lending Platform - Loan Core API")
      .setDescription(
        "Dokumentasi API untuk service loan-core pada Smart Lending Platform"
      )
      .setVersion("1.0.0")
      .addTag("Loans")
      .addTag("Health")
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    logger.info("Swagger document created successfully");

    SwaggerModule.setup("api-docs", app, document);
    logger.info("Swagger UI setup at /api-docs");

    await app.listen(3000);
    logger.info(`${config.serviceName} running on port 3000`);
  } catch (error) {
    logger.error("Bootstrap failed", {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    process.exit(1);
  }
}

bootstrap();
