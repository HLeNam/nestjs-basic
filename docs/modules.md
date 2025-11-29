Dưới đây là bản dịch tiếng Việt nội dung trang tài liệu về Modules của NestJS ở định dạng Markdown.

---

# Modules

Một module là một class được đánh dấu bằng decorator `@Module()`. Decorator này cung cấp metadata (siêu dữ liệu) mà Nest sử dụng để tổ chức và quản lý cấu trúc ứng dụng một cách hiệu quả.

Mỗi ứng dụng Nest có ít nhất một module, gọi là **root module** (module gốc), đóng vai trò là điểm bắt đầu để Nest xây dựng **application graph** (đồ thị ứng dụng). Đồ thị này là một cấu trúc nội bộ mà Nest sử dụng để giải quyết các mối quan hệ và sự phụ thuộc (dependencies) giữa các module và provider.

Mặc dù các ứng dụng nhỏ có thể chỉ cần một module gốc, nhưng điều này thường không phổ biến. Các module được khuyến khích sử dụng như một cách hiệu quả để tổ chức các thành phần của bạn. Đối với hầu hết các ứng dụng, bạn sẽ có nhiều module, mỗi module đóng gói một tập hợp các tính năng liên quan chặt chẽ với nhau.

Decorator `@Module()` nhận vào một object đơn lẻ với các thuộc tính mô tả module đó:

| Thuộc tính    | Mô tả                                                                                                                                                                                         |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `providers`   | Các provider sẽ được khởi tạo bởi Nest injector và có thể được chia sẻ ít nhất là trong module này.                                                                                           |
| `controllers` | Tập hợp các controller được định nghĩa trong module này cần được khởi tạo.                                                                                                                    |
| `imports`     | Danh sách các module đã được import mà export các provider cần thiết cho module này.                                                                                                          |
| `exports`     | Tập hợp con các provider được cung cấp bởi module này và sẽ khả dụng trong các module khác import module này. Bạn có thể sử dụng chính provider đó hoặc chỉ token của nó (giá trị `provide`). |

Mặc định, module đóng gói các provider, nghĩa là bạn không thể inject các provider không thuộc module hiện tại hoặc không được export từ các module đã import. Các provider được export từ một module về cơ bản đóng vai trò là public interface (giao diện công khai) hoặc API của module đó.

## Feature modules (Module tính năng)

Trong ví dụ của chúng ta, `CatsController` và `CatsService` có liên quan chặt chẽ và phục vụ cùng một miền ứng dụng (domain). Sẽ rất hợp lý khi nhóm chúng vào một feature module. Một feature module tổ chức code liên quan đến một tính năng cụ thể, giúp duy trì ranh giới rõ ràng và tổ chức tốt hơn. Điều này đặc biệt quan trọng khi ứng dụng hoặc nhóm phát triển lớn dần, và nó tuân theo các nguyên tắc SOLID.

Tiếp theo, chúng ta sẽ tạo `CatsModule` để minh họa cách nhóm controller và service.

```typescript
// cats/cats.module.ts
import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
```

> **Mẹo**: Để tạo một module bằng CLI, đơn giản hãy chạy lệnh `$ nest g module cats`.

Ở trên, chúng ta đã định nghĩa `CatsModule` trong file `cats.module.ts`, và di chuyển mọi thứ liên quan đến module này vào thư mục `cats`. Việc cuối cùng chúng ta cần làm là import module này vào module gốc (`AppModule`, được định nghĩa trong file `app.module.ts`).

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { CatsModule } from './cats/cats.module';

@Module({
  imports: [CatsModule],
})
export class AppModule {}
```

Đây là cấu trúc thư mục của chúng ta hiện tại:

```text
src
├── cats
│   ├── dto
│   │   └── create-cat.dto.ts
│   ├── interfaces
│   │   └── cat.interface.ts
│   ├── cats.controller.ts
│   ├── cats.module.ts
│   └── cats.service.ts
├── app.module.ts
└── main.ts
```

## Shared modules (Module chia sẻ)

Trong Nest, các module là **singleton** (đơn thể) theo mặc định, do đó bạn có thể chia sẻ cùng một instance của bất kỳ provider nào giữa nhiều module một cách dễ dàng.

Mọi module tự động là một **shared module**. Sau khi được tạo, nó có thể được tái sử dụng bởi bất kỳ module nào. Hãy tưởng tượng rằng chúng ta muốn chia sẻ một instance của `CatsService` giữa một vài module khác. Để làm điều đó, trước tiên chúng ta cần **export** `CatsService` provider bằng cách thêm nó vào mảng `exports` của module, như hiển thị bên dưới:

```typescript
// cats.module.ts
import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}
```

Bây giờ, bất kỳ module nào import `CatsModule` đều có quyền truy cập vào `CatsService` và sẽ chia sẻ cùng một instance với tất cả các module khác cũng import nó.

Nếu chúng ta đăng ký trực tiếp `CatsService` trong mọi module cần nó, nó vẫn sẽ hoạt động, nhưng mỗi module sẽ có một instance riêng biệt của `CatsService`. Điều này có thể dẫn đến tăng mức sử dụng bộ nhớ vì nhiều instance của cùng một service được tạo ra, và cũng có thể gây ra hành vi không mong muốn, chẳng hạn như sự không nhất quán về trạng thái nếu service duy trì bất kỳ trạng thái nội bộ nào.

Bằng cách đóng gói `CatsService` bên trong một module, chẳng hạn như `CatsModule`, và export nó, chúng ta đảm bảo rằng cùng một instance của `CatsService` được sử dụng lại trên tất cả các module import `CatsModule`. Điều này không chỉ giảm tiêu thụ bộ nhớ mà còn dẫn đến hành vi dễ đoán hơn, vì tất cả các module chia sẻ cùng một instance, giúp dễ dàng quản lý các trạng thái hoặc tài nguyên được chia sẻ. Đây là một trong những lợi ích chính của tính mô-đun và dependency injection trong các framework như NestJS—cho phép các service được chia sẻ hiệu quả trong toàn bộ ứng dụng.

## Module re-exporting (Tái xuất module)

Như đã thấy ở trên, các Module có thể export các provider nội bộ của chúng. Ngoài ra, chúng có thể re-export các module mà chúng import. Trong ví dụ bên dưới, `CommonModule` được import vào và sau đó được export từ `CoreModule`, làm cho nó khả dụng cho các module khác import `CoreModule`.

```typescript
@Module({
  imports: [CommonModule],
  exports: [CommonModule],
})
export class CoreModule {}
```

## Dependency injection (Tiêm sự phụ thuộc)

Một class module cũng có thể **inject** các provider (ví dụ: cho mục đích cấu hình):

```typescript
// cats.module.ts
import { Module } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {
  constructor(private catsService: CatsService) {}
}
```

Tuy nhiên, bản thân các class module không thể được inject như là provider do **circular dependency** (phụ thuộc vòng).

## Global modules (Module toàn cục)

Nếu bạn phải import cùng một tập hợp các module ở khắp mọi nơi, điều đó có thể trở nên tẻ nhạt. Không giống như Nest, các provider của Angular được đăng ký trong phạm vi toàn cục. Sau khi được định nghĩa, chúng có sẵn ở mọi nơi. Tuy nhiên, Nest đóng gói các provider bên trong phạm vi module. Bạn không thể sử dụng các provider của một module ở nơi khác mà không import module đó trước.

Khi bạn muốn cung cấp một tập hợp các provider cần có sẵn ở mọi nơi (ví dụ: các helper, kết nối cơ sở dữ liệu, v.v.), hãy biến module đó thành **global** với decorator `@Global()`.

```typescript
import { Module, Global } from '@nestjs/common';
import { CatsController } from './cats.controller';
import { CatsService } from './cats.service';

@Global()
@Module({
  controllers: [CatsController],
  providers: [CatsService],
  exports: [CatsService],
})
export class CatsModule {}
```

Decorator `@Global()` làm cho module có phạm vi toàn cục. Các module toàn cục chỉ nên được đăng ký **một lần**, thường là bởi root hoặc core module. Trong ví dụ trên, `CatsService` provider sẽ hiện diện ở khắp nơi, và các module muốn inject service này sẽ không cần phải import `CatsModule` trong mảng `imports` của chúng.

> **Mẹo**: Việc biến mọi thứ thành global không phải là một phương pháp thiết kế được khuyến khích. Mặc dù các module global có thể giúp giảm bớt code lặp lại, nhưng nhìn chung tốt hơn hết là sử dụng mảng `imports` để làm cho API của module khả dụng cho các module khác một cách có kiểm soát và rõ ràng. Cách tiếp cận này cung cấp cấu trúc và khả năng bảo trì tốt hơn, đảm bảo rằng chỉ những phần cần thiết của module được chia sẻ với những phần khác trong khi tránh sự phụ thuộc không cần thiết giữa các phần không liên quan của ứng dụng.

## Dynamic modules (Module động)

Dynamic modules trong Nest cho phép bạn tạo các module có thể định cấu hình (customizable) tại runtime. Điều này đặc biệt hữu ích khi bạn cần cung cấp các module linh hoạt, nơi các provider có thể được tạo dựa trên các tùy chọn hoặc cấu hình nhất định. Dưới đây là tổng quan ngắn gọn về cách hoạt động của dynamic module.

```typescript
import { Module, DynamicModule } from '@nestjs/common';
import { createDatabaseProviders } from './database.providers';
import { Connection } from './connection.provider';

@Module({
  providers: [Connection],
  exports: [Connection],
})
export class DatabaseModule {
  static forRoot(entities = [], options?): DynamicModule {
    const providers = createDatabaseProviders(options, entities);
    return {
      module: DatabaseModule,
      providers: providers,
      exports: providers,
    };
  }
}
```

> **Mẹo**: Phương thức `forRoot()` có thể trả về một dynamic module một cách đồng bộ hoặc bất đồng bộ (tức là thông qua một `Promise`).

Module này định nghĩa provider `Connection` theo mặc định (trong metadata của decorator `@Module()`), nhưng bổ sung thêm - tùy thuộc vào các đối tượng `entities` và `options` được truyền vào phương thức `forRoot()` - một tập hợp các provider, ví dụ như các repository. Lưu ý rằng các thuộc tính được trả về bởi dynamic module sẽ **mở rộng** (thay vì ghi đè) metadata của module cơ sở được định nghĩa trong decorator `@Module()`. Đó là cách cả provider `Connection` được khai báo tĩnh và các provider repository được tạo động đều được export từ module.

Nếu bạn muốn đăng ký một dynamic module trong phạm vi toàn cục, hãy đặt thuộc tính `global` thành `true`.

```typescript
{
  global: true,
  module: DatabaseModule,
  providers: providers,
  exports: providers,
}
```

> **Cảnh báo**: Như đã đề cập ở trên, việc biến mọi thứ thành global không phải là một quyết định thiết kế tốt.

`DatabaseModule` có thể được import và cấu hình theo cách sau:

```typescript
import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { User } from './users/entities/user.entity';

@Module({
  imports: [DatabaseModule.forRoot([User])],
})
export class AppModule {}
```

Nếu bạn muốn re-export một dynamic module, bạn có thể bỏ qua việc gọi phương thức `forRoot()` trong mảng `exports`:

```typescript
import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { User } from './users/entities/user.entity';

@Module({
  imports: [DatabaseModule.forRoot([User])],
  exports: [DatabaseModule],
})
export class AppModule {}
```

Chương **Dynamic modules** sẽ đề cập đến chủ đề này chi tiết hơn và bao gồm một ví dụ hoạt động.

> **Mẹo**: Tìm hiểu cách xây dựng các dynamic module tùy biến cao với việc sử dụng `ConfigurableModuleBuilder` tại chương này.
