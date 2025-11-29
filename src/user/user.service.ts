import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
      { id: 3, name: 'Alice Johnson' },
    ];
  }

  getUserById(id: number) {
    return this.getAllUsers().find((user) => user.id === id);
  }

  getWelcomeMessage(userId: number): string {
    const user = this.getUserById(userId);

    if (!user) {
      return 'User not found.';
    }

    return this.helloService.getHelloWithName(user.name);
  }
}
