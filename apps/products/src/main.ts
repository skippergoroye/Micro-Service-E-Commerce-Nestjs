import { NestFactory } from '@nestjs/core';
import { ProductsModule } from './products.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ProductsModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0', // Bind to 0.0.0.0 for Docker compatibility
        port: 3002,      // We'll run Products Service on port 3002
      },
    },
  );

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  await app.listen();
  console.log('Products Microservice is listening on TCP port 3002');
}
bootstrap();
