import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * This is the root file --> the entry point of the NestJS application.
 */

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // global settings here
  // env

  // starts a http server
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
