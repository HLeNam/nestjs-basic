import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

/**
 * This is the root file --> the entry point of the NestJS application.
 */

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // global settings here
  // env

  // validating incoming requests bodies automatically based on the DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // removes any properties that are not in the DTO
      forbidNonWhitelisted: true, // throws an error if non-whitelisted properties are present
      transform: true, // automatically transforms payloads to be objects typed according to their DTO classes
      disableErrorMessages: true, // set to true in production for security reasons
    }),
  );

  // starts a http server
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
