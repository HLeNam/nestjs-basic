import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloModule } from './hello/hello.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { PostsModule } from './posts/posts.module';
// import * as joi from 'joi';
import appConfig from 'src/config/app.config';

/**
 *  The root module of the application --> use all the sub-modules here
 */

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // makes the ConfigModule available globally
      // validationSchema: joi.object({
      //   APP_NAME: joi.string().default('My NestJS App'),
      // }),
      load: [appConfig],
    }),
    HelloModule,
    UserModule,
    PostsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
