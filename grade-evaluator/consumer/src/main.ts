import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'grade_queue',
      queueOptions: {
        durable: false,
      },
    },
  });
  await app.listen();
  console.log('Consumer Microservice is listening');
}
bootstrap();
