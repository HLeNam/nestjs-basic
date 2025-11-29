import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Controller('hello')
export class HelloController {
  constructor(private readonly helloService: HelloService) {}

  @Get()
  getHello(): string {
    return this.helloService.getHello();
  }

  @Get('/user/:name')
  getGreeting(@Param('name') name: string): string {
    return this.helloService.getHelloWithName(name);
  }

  @Get('query')
  getHelloWithQuery(@Query('name') name: string): string {
    return this.helloService.getHelloWithName(name);
  }
}
