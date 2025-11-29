Dưới đây là bản dịch tiếng Việt nội dung trang tài liệu về **Controllers** của NestJS ở định dạng Markdown.

---

# Controllers

Các Controller (Bộ điều khiển) chịu trách nhiệm xử lý các **request** (yêu cầu) gửi đến và trả về **response** (phản hồi) cho client (máy khách).

Mục đích của controller là nhận các request cụ thể cho ứng dụng. Cơ chế **routing** (định tuyến) kiểm soát việc controller nào sẽ nhận request nào. Thông thường, mỗi controller có nhiều hơn một route (tuyến đường), và các route khác nhau có thể thực hiện các hành động khác nhau.

Để tạo một controller cơ bản, chúng ta sử dụng các **class** (lớp) và **decorator** (bộ trang trí). Các decorator liên kết các class với metadata (siêu dữ liệu) cần thiết và cho phép Nest tạo bản đồ định tuyến (routing map - liên kết các request với các controller tương ứng).

> **Mẹo**: Để tạo nhanh một controller CRUD (Create, Read, Update, Delete) với tính năng validation tích hợp sẵn, bạn có thể sử dụng [CRUD generator](https://www.google.com/search?q=https://docs.nestjs.com/recipes/crud-generator%23crud-generator): `nest g resource [name]`.

## Routing (Định tuyến)

Trong ví dụ sau, chúng ta sẽ sử dụng decorator `@Controller()`, một decorator bắt buộc để định nghĩa một controller cơ bản. Chúng ta sẽ chỉ định một tiền tố đường dẫn tùy chọn (path prefix) là `cats`. Việc sử dụng tiền tố đường dẫn trong decorator `@Controller()` cho phép chúng ta nhóm một tập hợp các route liên quan lại với nhau một cách dễ dàng và giảm thiểu code lặp lại. Ví dụ: thay vì lặp lại `/cats` cho mỗi route trong file, chúng ta có thể định nghĩa tiền tố một lần trong decorator `@Controller()`, giúp quản lý code dễ dàng hơn.

```typescript
// cats.controller.ts
import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}
```

> **Mẹo**: Để tạo một controller bằng CLI, chỉ cần chạy lệnh `$ nest g controller cats`.

Decorator `@Get()` trước phương thức `findAll()` cho Nest biết tạo một trình xử lý cho một endpoint cụ thể đối với các request HTTP GET. Endpoint này tương ứng với đường dẫn định tuyến HTTP.

Đường dẫn định tuyến (route path) được xác định như thế nào? Đó là sự kết hợp giữa tiền tố (prefix) được khai báo trong decorator controller và bất kỳ đường dẫn nào được chỉ định trong decorator của phương thức. Vì chúng ta đã khai báo tiền tố `cats` cho mọi route (`cats`) và không thêm bất kỳ thông tin đường dẫn nào vào decorator `@Get()`, Nest sẽ ánh xạ các request `GET /cats` tới handler này. Ví dụ: nếu prefix là `customers` và decorator là `@Get('profile')`, thì đường dẫn ánh xạ sẽ là `GET /customers/profile`.

Trong ví dụ trên, khi một request GET được gửi đến endpoint này, Nest chuyển hướng request đến phương thức `findAll()` do chúng ta định nghĩa. Lưu ý rằng tên phương thức ở đây là hoàn toàn tùy ý. Chúng ta phải khai báo một phương thức để liên kết route, nhưng Nest không quan tâm đến tên của phương thức đó.

Phương thức này sẽ trả về status code 200 và response liên quan, trong trường hợp này chỉ là một chuỗi (string). Tại sao lại như vậy? Để giải thích, trước tiên chúng ta sẽ giới thiệu khái niệm về việc Nest sử dụng hai tùy chọn khác nhau để thao tác response:

| Tùy chọn                   | Mô tả                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Standard (khuyến nghị)** | Sử dụng phương pháp tích hợp này, trình xử lý request (request handler) trả về một object hoặc mảng JavaScript, Nest sẽ tự động chuyển đổi nó thành JSON. Tuy nhiên, nếu trả về kiểu cơ bản (primitive type) JavaScript (ví dụ: `string`, `number`, `boolean`), Nest sẽ gửi giá trị đó mà không cần chuyển đổi sang JSON.<br><br>Theo mặc định, status code của response luôn là 200, ngoại trừ các request POST sử dụng 201. Chúng ta có thể thay đổi hành vi này bằng cách thêm decorator `@HttpCode(...)` ở cấp độ handler (xem phần Status code). |
| **Library-specific**       | Chúng ta có thể sử dụng object response đặc thù của thư viện (ví dụ: Express) được inject bằng decorator `@Res()` trong chữ ký phương thức handler (ví dụ: `findAll(@Res() response)`). Với cách tiếp cận này, bạn có khả năng sử dụng các phương thức xử lý response native của đối tượng đó. Ví dụ với Express: `response.status(200).send()`.                                                                                                                                                                                                      |

> **Cảnh báo**: Nest phát hiện khi trình xử lý đang sử dụng `@Res()` hoặc `@Next()`, cho thấy bạn đã chọn tùy chọn Library-specific. Nếu cả hai cách tiếp cận được sử dụng cùng lúc, phương pháp Standard sẽ bị **vô hiệu hóa tự động** cho route đó và không còn hoạt động như mong đợi. Để sử dụng cả hai (ví dụ: inject object response chỉ để thiết lập cookies/headers nhưng vẫn để phần còn lại cho framework xử lý), bạn phải đặt tùy chọn `passthrough` thành `true` trong decorator `@Res({ passthrough: true })`.

## Request object (Đối tượng Request)

Các trình xử lý thường cần quyền truy cập vào các chi tiết của request phía client (client request). Nest cung cấp quyền truy cập vào object request của nền tảng bên dưới (mặc định là Express). Chúng ta có thể truy cập object request bằng cách hướng dẫn Nest inject nó thông qua decorator `@Req()`.

```typescript
// cats.controller.ts
import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(@Req() request: Request): string {
    return 'This action returns all cats';
  }
}
```

> **Mẹo**: Để tận dụng lợi thế của việc gõ kiểu (typing) `express` (như ví dụ `request: Request` ở trên), hãy cài đặt gói `@types/express`.

Request object đại diện cho request HTTP và có các thuộc tính cho chuỗi truy vấn (query string), tham số (parameters), HTTP headers, và body (đối với HTTP body). Trong hầu hết các trường hợp, chúng ta không cần lấy các thuộc tính này thủ công. Thay vào đó, chúng ta có thể sử dụng các decorator chuyên dụng, chẳng hạn như `@Body()` hoặc `@Query()`, những cái có sẵn ngay lập tức. Dưới đây là danh sách các decorator do Nest cung cấp và các đối tượng tương ứng của nền tảng bên dưới:

| Decorator                 | Đối tượng tương ứng nền tảng cơ sở  |
| :------------------------ | :---------------------------------- |
| `@Req()`                  | `req`                               |
| `@Res()`                  | `res`                               |
| `@Next()`                 | `next`                              |
| `@Session()`              | `req.session`                       |
| `@Param(key?: string)`    | `req.params` / `req.params[key]`    |
| `@Body(key?: string)`     | `req.body` / `req.body[key]`        |
| `@Query(key?: string)`    | `req.query` / `req.query[key]`      |
| `@Headers(name?: string)` | `req.headers` / `req.headers[name]` |
| `@Ip()`                   | `req.ip`                            |
| `@HostParam()`            | `req.hosts`                         |

Để tương thích với các kiểu HTTP framework nền tảng khác (ví dụ: Fastify và Express), Nest cung cấp các decorator `@Res()` và `@Response()`. `@Res()` chỉ là alias (bí danh) của `@Response()`. Cả hai đều trực tiếp lộ ra giao diện `response` object của nền tảng bên dưới. Khi sử dụng chúng, bạn cũng nên import kiểu dữ liệu (typings) từ thư viện bên dưới (ví dụ: `@types/express`) để tận dụng tối đa lợi thế. Lưu ý rằng khi bạn inject `@Res()` hoặc `@Response()` vào method handler, bạn đặt Nest vào chế độ **Library-specific** cho handler đó, và bạn chịu trách nhiệm quản lý response (ví dụ: `res.json(...)` hoặc `res.send(...)`). Nếu không, máy chủ HTTP sẽ bị treo.

## Resources (Tài nguyên)

Trước đó, chúng ta đã định nghĩa một endpoint để lấy tài nguyên mèo (GET route). Chúng ta cũng thường muốn cung cấp endpoint để tạo các bản ghi mới. Hãy tạo trình xử lý POST:

```typescript
// cats.controller.ts
import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create(): string {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}
```

Thật đơn giản. Nest cung cấp các decorator cho tất cả các phương thức HTTP tiêu chuẩn: `@Get()`, `@Post()`, `@Put()`, `@Delete()`, `@Patch()`, `@Options()`, và `@Head()`. Ngoài ra, `@All()` định nghĩa một endpoint xử lý tất cả chúng.

## Route wildcards (Ký tự đại diện)

Định tuyến dựa trên mẫu (Pattern based routes) cũng được hỗ trợ. Ví dụ, dấu sao (`*`) được sử dụng làm ký tự đại diện, và sẽ khớp với bất kỳ tổ hợp ký tự nào.

```typescript
@Get('ab*cd')
findAll() {
  return 'This route uses a wildcard';
}
```

Đường dẫn `'ab*cd'` sẽ khớp với `abcd`, `ab_cd`, `abecd`, v.v. Các ký tự `?`, `+`, `*`, và `()` có thể được sử dụng trong đường dẫn route, và là tập con của các biểu thức chính quy (regex) tương ứng. Dấu gạch ngang (`-`) và dấu chấm (`.`) được hiểu theo nghĩa đen trong các đường dẫn dựa trên chuỗi.

## Status code (Mã trạng thái)

Như đã đề cập, response status code mặc định luôn là **200**, ngoại trừ request POST là **201**. Chúng ta có thể thay đổi hành vi này bằng cách thêm decorator `@HttpCode(...)` ở cấp độ handler.

```typescript
@Post()
@HttpCode(204)
create() {
  return 'This action adds a new cat';
}
```

> **Mẹo**: Import `HttpCode` từ gói `@nestjs/common`.

Thông thường, status code của bạn không tĩnh mà phụ thuộc vào các yếu tố khác nhau. Trong trường hợp đó, bạn có thể sử dụng response object thư viện (bằng cách inject `@Res()`) (hoặc trong trường hợp lỗi, hãy ném ra một exception).

## Headers

Để chỉ định một response header tùy chỉnh, bạn có thể sử dụng decorator `@Header()` hoặc response object thư viện (và gọi `res.header()`).

```typescript
@Post()
@Header('Cache-Control', 'none')
create() {
  return 'This action adds a new cat';
}
```

> **Mẹo**: Import `Header` từ gói `@nestjs/common`.

## Redirection (Chuyển hướng)

Để chuyển hướng một response đến một URL cụ thể, bạn có thể sử dụng decorator `@Redirect()` hoặc response object thư viện (và gọi `res.redirect()`).

`@Redirect()` nhận hai đối số tùy chọn: `url` và `statusCode`. Cả hai đều là tùy chọn. Giá trị mặc định của `statusCode` là `302` (Found) nếu bị bỏ qua.

```typescript
@Get()
@Redirect('https://nestjs.com', 301)
```

Đôi khi bạn có thể muốn xác định mã trạng thái HTTP hoặc URL chuyển hướng một cách động. Bạn có thể làm điều này bằng cách trả về một object từ phương thức handler route với hình dạng như sau:

```typescript
{
  "url": string,
  "statusCode": number
}
```

Các giá trị trả về sẽ ghi đè bất kỳ đối số nào được truyền cho decorator `@Redirect()`. Ví dụ:

```typescript
@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
getDocs(@Query('version') version) {
  if (version && version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}
```

## Route parameters (Tham số đường dẫn)

Các route với đường dẫn tĩnh sẽ không hoạt động khi bạn cần chấp nhận dữ liệu động như một phần của request (ví dụ: `GET /cats/1` để lấy con mèo có id `1`). Để định nghĩa các route với tham số, chúng ta có thể thêm các **token** tham số vào đường dẫn của route để bắt giá trị động tại vị trí đó trong URL request. Token tham số đường dẫn trong ví dụ `@Get()` bên dưới minh họa cách sử dụng này. Các tham số route được khai báo theo cách này có thể được truy cập bằng decorator `@Param()`, nên được thêm vào chữ ký phương thức.

```typescript
@Get(':id')
findOne(@Param() params: any): string {
  console.log(params.id);
  return `This action returns a #${params.id} cat`;
}
```

`@Param()` được sử dụng để decorate tham số phương thức (`params` trong ví dụ trên), và làm cho các tham số route khả dụng dưới dạng thuộc tính của tham số phương thức đó. Như code trên, chúng ta có thể truy cập tham số `id` bằng cách tham chiếu `params.id`.

Bạn cũng có thể truyền một token tham số cụ thể cho decorator, sau đó tham chiếu trực tiếp đến tham số route bằng tên trong phần thân phương thức.

```typescript
@Get(':id')
findOne(@Param('id') id: string): string {
  return `This action returns a #${id} cat`;
}
```

> **Mẹo**: Import `Param` từ gói `@nestjs/common`.

## Sub-Domain Routing (Định tuyến tên miền phụ)

Decorator `@Controller` có thể nhận tùy chọn `host` để yêu cầu router HTTP của các request gửi đến phải khớp với một giá trị cụ thể.

```typescript
@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    return 'Admin page';
  }
}
```

> **Cảnh báo**: Vì **Fastify** thiếu hỗ trợ cho các router lồng nhau, khi sử dụng sub-domain routing, trình điều hợp Express (mặc định) nên được sử dụng thay thế.

Tương tự như `route` path, tùy chọn `host` có thể sử dụng các token để bắt giá trị động tại vị trí đó trong tên máy chủ. Token tham số máy chủ trong ví dụ decorator `@Controller()` bên dưới minh họa việc sử dụng này. Các tham số máy chủ được khai báo theo cách này có thể được truy cập bằng decorator `@HostParam()`, nên được thêm vào chữ ký phương thức.

```typescript
@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  getInfo(@HostParam('account') account: string) {
    return account;
  }
}
```

## Scopes (Phạm vi)

Đối với những người đến từ các nền tảng ngôn ngữ lập trình khác nhau, có thể sẽ bất ngờ khi biết rằng trong Nest, hầu hết mọi thứ đều được chia sẻ qua các request đến. Chúng ta có connection pool tới cơ sở dữ liệu, các service toàn cục (singleton), v.v. Hãy nhớ rằng Node.js không tuân theo mô hình Multi-threaded Stateless Request/Response (Đa luồng không trạng thái), trong đó mọi request được xử lý bởi một thread riêng biệt. Do đó, việc sử dụng các instance đơn lẻ (singleton) là an toàn hoàn toàn cho các ứng dụng của chúng ta.

Tuy nhiên, có những trường hợp biên (edge-cases) khi vòng đời dựa trên request (request-based lifetime) của controller có thể là hành vi mong muốn, ví dụ: bộ nhớ đệm theo từng request trong các ứng dụng GraphQL, theo dõi request (request tracking) hoặc đa thuê bao (multi-tenancy). Tìm hiểu cách kiểm soát scope [tại đây](https://docs.nestjs.com/fundamentals/injection-scopes).

## Asynchronicity (Bất đồng bộ)

Chúng ta yêu thích JavaScript hiện đại và chúng ta biết rằng việc trích xuất dữ liệu hầu hết là **bất đồng bộ**. Đó là lý do tại sao Nest hỗ trợ và hoạt động tốt với các hàm `async`.

> **Mẹo**: Tìm hiểu thêm về tính năng `async / await` [tại đây](https://www.google.com/search?q=https://kamilmysliwiec.com/typescript-2-1-introduction-async-await).

Mọi hàm async đều phải trả về một `Promise`. Điều này có nghĩa là bạn có thể trả về một giá trị hoãn lại (deferred value) mà Nest sẽ tự giải quyết (resolve). Hãy xem ví dụ dưới đây:

```typescript
@Get()
async findAll(): Promise<any[]> {
  return [];
}
```

Đoạn code trên hoàn toàn hợp lệ. Hơn nữa, Nest route handler thậm chí còn mạnh mẽ hơn khi có thể trả về các `Observable` của thư viện RxJS. Nest sẽ tự động subscribe (đăng ký) vào nguồn bên dưới và lấy giá trị được phát ra cuối cùng (khi stream hoàn thành).

```typescript
@Get()
findAll(): Observable<any[]> {
  return of([]);
}
```

Cả hai cách tiếp cận đều hoạt động và bạn có thể sử dụng bất cứ thứ gì phù hợp với yêu cầu của mình.

## Request payloads

Ví dụ trước về trình xử lý POST của chúng ta không chấp nhận bất kỳ tham số nào từ client. Hãy sửa lỗi này bằng cách thêm decorator `@Body()` vào đây.

Nhưng trước tiên (nếu bạn sử dụng TypeScript), chúng ta cần xác định lược đồ **DTO** (Data Transfer Object). DTO là một object xác định cách dữ liệu sẽ được gửi qua mạng. Chúng ta có thể xác định lược đồ DTO bằng cách sử dụng các interface hoặc các class đơn giản. Thú vị là, chúng tôi khuyên bạn nên sử dụng **class** ở đây. Tại sao? Các class là một phần của tiêu chuẩn ES6 JavaScript và do đó chúng được bảo toàn dưới dạng các thực thể thực trong JavaScript đã biên dịch. Mặt khác, vì các interface TypeScript bị loại bỏ trong quá trình biên dịch (transpilation), Nest không thể tham chiếu đến chúng trong thời gian chạy (runtime). Điều này quan trọng vì các tính năng như **Pipes** (ống dẫn) cho phép thực hiện các khả năng bổ sung khi chúng có quyền truy cập vào metatype của biến trong thời gian chạy.

Hãy tạo class `CreateCatDto`:

```typescript
// create-cat.dto.ts
export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}
```

Nó chỉ có ba thuộc tính cơ bản. Sau đó, chúng ta có thể sử dụng DTO mới tạo bên trong `CatsController`:

```typescript
// cats.controller.ts
@Post()
async create(@Body() createCatDto: CreateCatDto) {
  return 'This action adds a new cat';
}
```

> **Mẹo**: `ValidationPipe` của Nest có thể lọc ra các thuộc tính không được whitelist trong method handler (những thuộc tính không có trong DTO).

## Getting up and running (Bắt đầu chạy)

Sau khi định nghĩa xong controller, Nest vẫn chưa biết rằng `CatsController` tồn tại và kết quả là sẽ không tạo instance của class này.

Các controller luôn thuộc về một module, đó là lý do tại sao chúng ta đưa mảng `controllers` vào trong decorator `@Module()`. Vì chúng ta chưa định nghĩa bất kỳ module nào khác ngoại trừ module gốc `AppModule`, chúng ta sẽ sử dụng nó để giới thiệu `CatsController`:

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller';

@Module({
  controllers: [CatsController],
})
export class AppModule {}
```

Chúng ta đã gắn metadata vào class module bằng cách sử dụng decorator `@Module()`, và Nest giờ đây có thể phản ánh (reflect) controller nào phải được mount (gắn).

## Library-specific approach (Cách tiếp cận đặc thù thư viện)

Cho đến nay, chúng ta đã thảo luận về cách thao tác response tiêu chuẩn của Nest. Cách thứ hai để thao tác response là sử dụng response object của thư viện. Để inject một response object cụ thể, chúng ta cần sử dụng decorator `@Res()`. Để hiển thị sự khác biệt, hãy viết lại `CatsController` thành như sau:

```typescript
import { Controller, Get, Post, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Res() res: Response) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  findAll(@Res() res: Response) {
    res.status(HttpStatus.OK).json([]);
  }
}
```

Mặc dù cách tiếp cận này hoạt động và thực sự cho phép linh hoạt hơn theo một số cách (cung cấp toàn quyền kiểm soát headers, thao tác thư viện cụ thể, v.v.), nhưng nó nên được sử dụng cẩn thận. Nhìn chung, cách tiếp cận này ít rõ ràng hơn và có một số nhược điểm. Nhược điểm chính là code của bạn trở nên phụ thuộc vào nền tảng (vì các thư viện bên dưới có thể có API khác nhau trên object response), và khó kiểm thử hơn (bạn sẽ phải mock object response, v.v.).

Ngoài ra, trong ví dụ trên, bạn mất khả năng tương thích với các tính năng của Nest phụ thuộc vào việc xử lý response tiêu chuẩn của Nest, chẳng hạn như Interceptors và decorator `@HttpCode()` / `@Header()`. Để khắc phục điều này, bạn có thể đặt tùy chọn `passthrough` thành `true`, như sau:

```typescript
@Get()
findAll(@Res({ passthrough: true }) res: Response) {
  res.status(HttpStatus.OK);
  return [];
}
```

Bây giờ bạn có thể tương tác với object response gốc (ví dụ: đặt cookie hoặc header tùy thuộc vào các điều kiện nhất định), nhưng hãy để phần còn lại cho framework xử lý.
