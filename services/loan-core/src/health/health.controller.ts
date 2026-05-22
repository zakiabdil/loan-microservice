import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import {
  type HealthCheckResponse,
  HealthStatus,
  HealthCheckItem,
} from "@loan-microservices/common";
import { SERVICE_NAMES } from "@loan-microservices/common";
import {
  loadServiceConfig,
  loadPostgresConfig,
  checkDatabaseHealth,
} from "@loan-microservices/config";
import {
  createResilientKafkaClient,
  checkKafkaHealth,
} from "@loan-microservices/kafka";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  private startTime = Date.now();
  private config = loadServiceConfig("loan-core");
  private dbConfig = loadPostgresConfig("PG_LOAN_", {
    host: "pg_loan_core",
    port: 5432,
    user: "loan",
    password: "loanpass",
    database: "loan_core",
  });

  @Get()
  @ApiOperation({
    summary: "Check health status",
  })
  @ApiResponse({
    status: 200,
    description: "Service is healthy",
  })
  async check() {
    const uptime = Date.now() - this.startTime;

    // Check Kafka health
    const kafkaClient = createResilientKafkaClient({
      ...this.config.kafka,
      clientId: "loan-core-health-check",
    });
    const kafkaHealth = await checkKafkaHealth(kafkaClient);
    await kafkaClient.shutdown();

    // Check Database health
    const dbHealth = await checkDatabaseHealth(this.dbConfig);

    const isHealthy = kafkaHealth.status === "up" && dbHealth.status === "up";

    const health: HealthCheckResponse = {
      status: isHealthy ? "up" : "down",
      service: SERVICE_NAMES.LOAN_CORE,
      timestamp: new Date().toISOString(),
      checks: {
        kafka: kafkaHealth,
        database: {
          status: dbHealth.status as HealthStatus,
          details: dbHealth.details,
          timestamp: new Date().toISOString(),
        } as HealthCheckItem,
      },
      uptime,
    };

    return health;
  }
}
