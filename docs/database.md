Dưới đây là nội dung tóm tắt và dịch các phần quan trọng của chủ đề **Database (Cơ sở dữ liệu)** trong tài liệu NestJS sang tiếng Việt, định dạng Markdown.

> **Lưu ý:** Trang "Database" trong tài liệu NestJS đóng vai trò là một cổng thông tin (hub). NestJS không phụ thuộc vào bất kỳ cơ sở dữ liệu nào (database-agnostic). Bạn có thể tích hợp với bất kỳ cơ sở dữ liệu SQL hay NoSQL nào. Nest cung cấp các gói kết nối sẵn (out-of-the-box) cho các ORM phổ biến.

---

# Database (Cơ sở dữ liệu)

Nest là framework không phụ thuộc vào cơ sở dữ liệu. Điều này cho phép bạn dễ dàng tích hợp với bất kỳ database nào, dù là SQL hay NoSQL. Tùy chọn của bạn không bị giới hạn; bạn có thể sử dụng bất kỳ driver nào cho Node.js (ví dụ: `pg`, `mysql2`, `mongodb`, v.v.).

Tuy nhiên, để thuận tiện, Nest cung cấp các module tích hợp chặt chẽ cho các thư viện ORM/ODM phổ biến nhất:

- **TypeORM** (SQL)
- **Prisma** (SQL)
- **MikroORM** (SQL)
- **Sequelize** (SQL)
- **Mongoose** (NoSQL - MongoDB)

Dưới đây là hướng dẫn chi tiết cho **TypeORM** (lựa chọn phổ biến nhất cho SQL trong hệ sinh thái NestJS).

## TypeORM Integration (Tích hợp TypeORM)

Để bắt đầu với cơ sở dữ liệu SQL (MySQL, PostgreSQL, Oracle, MS SQL, SQLite, v.v.), Nest khuyến nghị sử dụng gói `@nestjs/typeorm`.

### 1\. Cài đặt (Installation)

Giả sử bạn sử dụng MySQL:

```bash
$ npm install --save @nestjs/typeorm typeorm mysql2
```

### 2\. Cấu hình (Configuration)

Sau khi cài đặt, bạn cần import `TypeOrmModule` vào `AppModule`.

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'password',
      database: 'test',
      entities: [User], // Hoặc dùng autoLoadEntities: true
      synchronize: true, // LƯU Ý: Chỉ dùng true ở môi trường dev, không dùng ở production!
    }),
  ],
})
export class AppModule {}
```

> **Cảnh báo:** Thuộc tính `synchronize: true` sẽ tự động tạo bảng hoặc sửa đổi bảng database để khớp với Entity của bạn. Điều này rất tiện khi development nhưng **nguy hiểm khi production** vì nó có thể làm mất dữ liệu.

### 3\. Repository Pattern

Nest hỗ trợ mạnh mẽ mẫu thiết kế Repository. Để sử dụng, trước tiên bạn cần định nghĩa một Entity.

**Tạo Entity:**

```typescript
// user.entity.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ default: true })
  isActive: boolean;
}
```

**Đăng ký Repository:**

Để repository của `User` có thể được inject vào các nơi khác, bạn cần đăng ký nó trong module quản lý nó (ví dụ `UsersModule`).

```typescript
// users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // Đăng ký User Entity tại đây
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
```

### 4\. Sử dụng Repository (Usage)

Bây giờ bạn có thể inject `Repository` vào Service bằng decorator `@InjectRepository()`.

```typescript
// users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async remove(id: string): Promise<void> {
    await this.usersRepository.delete(id);
  }
}
```

## Mongoose Integration (Tích hợp MongoDB)

Nếu bạn sử dụng NoSQL (MongoDB), Nest cung cấp gói `@nestjs/mongoose`.

### 1\. Cài đặt

```bash
$ npm install --save @nestjs/mongoose mongoose
```

### 2\. Cấu hình

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/nest')],
})
export class AppModule {}
```

### 3\. Định nghĩa Schema

Trong Mongoose, mọi thứ bắt nguồn từ Schema. Nest cung cấp các decorators để định nghĩa Schema dễ dàng hơn.

```typescript
// cat.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatDocument = HydratedDocument<Cat>;

@Schema()
export class Cat {
  @Prop()
  name: string;

  @Prop()
  age: number;

  @Prop()
  breed: string;
}

export const CatSchema = SchemaFactory.createForClass(Cat);
```

### 4\. Đăng ký và sử dụng

**Đăng ký trong Module:**

```typescript
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Cat, CatSchema } from './schemas/cat.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Cat.name, schema: CatSchema }])],
})
export class CatsModule {}
```

**Inject Model vào Service:**

```typescript
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cat } from './schemas/cat.schema';

@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name) private catModel: Model<Cat>) {}

  async create(createCatDto: CreateCatDto): Promise<Cat> {
    const createdCat = new this.catModel(createCatDto);
    return createdCat.save();
  }

  async findAll(): Promise<Cat[]> {
    return this.catModel.find().exec();
  }
}
```

---

## Multiple Databases (Nhiều cơ sở dữ liệu)

Trong một số dự án, bạn có thể cần kết nối tới nhiều database cùng lúc. Nest hỗ trợ điều này bằng cách đặt tên cho các kết nối.

```typescript
(TypeOrmModule.forRoot({
  name: 'connections1',
  type: 'mysql',
  // ... cấu hình db 1
}),
  TypeOrmModule.forRoot({
    name: 'connections2',
    type: 'postgres',
    // ... cấu hình db 2
  }));
```

Khi inject, bạn cũng cần chỉ định tên kết nối:

```typescript
@InjectRepository(User, 'connections1')
private usersRepository: Repository<User>,
```

---

**Tóm lại:**

- NestJS linh hoạt và hỗ trợ cả SQL lẫn NoSQL.
- **TypeORM** là lựa chọn phổ biến nhất cho SQL trong NestJS.
- **Mongoose** là lựa chọn chuẩn cho MongoDB.
- Cách tiếp cận luôn tuân theo quy tắc: Cài đặt gói -\> Cấu hình trong `AppModule` -\> Đăng ký Entity/Schema trong Feature Module -\> Inject vào Service để sử dụng.
