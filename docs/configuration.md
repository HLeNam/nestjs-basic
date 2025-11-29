Dưới đây là nội dung tóm tắt và dịch các phần quan trọng của trang **Configuration** trong tài liệu NestJS sang tiếng Việt, được định dạng chuẩn Markdown.

---

# Configuration (Cấu hình)

Các ứng dụng thường chạy trong nhiều **môi trường** khác nhau (ví dụ: local, development, production). Tùy thuộc vào từng môi trường, bạn có thể muốn thay đổi các cài đặt cấu hình khác nhau (ví dụ: thông tin kết nối database, các khóa API, proxy...).

Cách tốt nhất để giải quyết vấn đề này là lưu trữ cấu hình trong các biến môi trường (environment variables).

Trong Node.js, các biến môi trường thường được truy cập thông qua `process.env`. Tuy nhiên, việc quản lý chúng thủ công có thể trở nên khó khăn. Nest cung cấp một giải pháp chuyên biệt thông qua gói `@nestjs/config` để tải và quản lý cấu hình một cách có tổ chức.

## Cài đặt (Installation)

Để bắt đầu, hãy cài đặt các phụ thuộc (dependencies) cần thiết:

```bash
$ npm i --save @nestjs/config
```

> **Lưu ý**: Gói `@nestjs/config` yêu cầu TypeScript 4.1 trở lên.

## Bắt đầu (Getting started)

Sau khi cài đặt xong, chúng ta cần import `ConfigModule`. Thông thường, bạn sẽ import nó vào `AppModule` gốc và sử dụng phương thức tĩnh `.forRoot()`.

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}
```

Mặc định, lệnh này sẽ:

1.  Tìm kiếm tệp `.env` trong thư mục gốc của dự án.
2.  Phân tích và gộp các cặp key/value từ tệp `.env` vào các biến môi trường (`process.env`).

### Tùy chỉnh đường dẫn tệp .env

Nếu bạn muốn chỉ định một đường dẫn khác cho tệp `.env`, hãy sử dụng thuộc tính `envFilePath`:

```typescript
ConfigModule.forRoot({
  envFilePath: '.development.env',
});
```

Bạn cũng có thể chỉ định nhiều đường dẫn:

```typescript
ConfigModule.forRoot({
  envFilePath: ['.env.development.local', '.env.development'],
});
```

### Sử dụng module toàn cục (Global use)

Nếu bạn muốn `ConfigModule` có sẵn ở mọi nơi trong ứng dụng mà không cần import lại ở các module con, hãy đặt `isGlobal` thành `true`:

```typescript
ConfigModule.forRoot({
  isGlobal: true,
});
```

## Tệp cấu hình tùy chỉnh (Custom configuration files)

Đối với các dự án phức tạp, thay vì chỉ dùng `.env`, bạn có thể muốn sử dụng các tệp cấu hình trả về các object lồng nhau. Điều này cho phép nhóm các cấu hình liên quan lại với nhau (ví dụ: `database`, `auth`).

Tạo một tệp `configuration.ts`:

```typescript
export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
  },
});
```

Sau đó tải tệp này trong `ConfigModule`:

```typescript
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
    }),
  ],
})
export class AppModule {}
```

## Xác thực lược đồ (Schema validation)

Việc thiếu các biến môi trường bắt buộc có thể gây lỗi khi chạy ứng dụng. Nest cho phép bạn xác thực các biến này bằng thư viện `Joi`.

Cài đặt Joi:

```bash
$ npm install --save joi
```

Sử dụng `validationSchema` trong `ConfigModule`:

```typescript
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        PORT: Joi.number().default(3000),
      }),
    }),
  ],
})
export class AppModule {}
```

Nếu biến môi trường không khớp với schema, ứng dụng sẽ báo lỗi ngay khi khởi động.

## Sử dụng ConfigService

Để truy cập các giá trị cấu hình, bạn cần inject `ConfigService`.

Đầu tiên, hãy chắc chắn rằng `ConfigModule` đã được import (hoặc đã được khai báo global).

```typescript
import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller()
export class AppController {
  constructor(private configService: ConfigService) {}

  @Get()
  getDatabaseUser() {
    // Lấy giá trị biến môi trường
    const dbUser = this.configService.get<string>('DATABASE_USER');

    // Lấy giá trị từ file cấu hình tùy chỉnh (nested object)
    const dbPort = this.configService.get<number>('database.port');

    return dbUser;
  }
}
```

Bạn cũng có thể cung cấp giá trị mặc định nếu key không tồn tại:

```typescript
// Trả về 3000 nếu 'PORT' không được định nghĩa
const port = this.configService.get<number>('PORT', 3000);
```

## Configuration Namespaces (Không gian tên cấu hình)

Để tránh xung đột tên và tổ chức code tốt hơn, Nest cho phép định nghĩa các namespace cho cấu hình.

```typescript
// config/database.config.ts
import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT || 5432,
}));
```

Load namespace này vào `AppModule`:

```typescript
import databaseConfig from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [databaseConfig],
    }),
  ],
})
export class AppModule {}
```

Sử dụng namespace:

```typescript
constructor(
  @Inject(databaseConfig.KEY)
  private dbConfig: ConfigType<typeof databaseConfig>,
) {
  // Truy cập trực tiếp với type-safety
  const port = this.dbConfig.port;
}
```

---

_Đây là các phần cốt lõi nhất của trang tài liệu Configuration. Ngoài ra tài liệu gốc còn đề cập đến các chủ đề nâng cao như Partial Registration (Đăng ký một phần), Cache environment variables (Bộ nhớ đệm biến môi trường) và Asynchronous configuration (Cấu hình bất đồng bộ)._
