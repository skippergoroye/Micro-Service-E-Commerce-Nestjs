import { NestFactory } from '@nestjs/core';
import { UsersModule } from './users.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    UsersModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0', // Bind to 0.0.0.0 for Docker compatibility
        port: 3001,      // We'll run Users Service on port 3001
      },
    },
  );

  // Enable validation for DTOs incoming over TCP
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.listen();
  console.log('Users Microservice is listening on TCP port 3001');
}
bootstrap();
