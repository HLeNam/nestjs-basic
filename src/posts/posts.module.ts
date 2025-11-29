import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from 'src/posts/entities/post.entity';

@Module({
  imports: [
    // this will make the post repository available for injection in the service
    // available only within this module
    // scope of TypeOrmModule.forFeature is limited to this module
    TypeOrmModule.forFeature([Post]), // add entities here if needed
  ],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
