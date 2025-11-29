/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { PostsService } from 'src/posts/posts.service';

@Injectable()
export class PostExistsPipe implements PipeTransform {
  constructor(private readonly postsService: PostsService) {}

  transform(value: any, metadata: ArgumentMetadata) {
    try {
      const id = Number(value);
      const post = this.postsService.findOne(id);

      if (!post) {
        throw new NotFoundException(`Post with ID ${value} not found`);
      }
    } catch (error) {
      console.log('🚀 ~ PostExistsPipe ~ transform ~ error:', error);
      throw new NotFoundException(`Post with ID ${value} not found`);
    }

    return value;
  }
}
