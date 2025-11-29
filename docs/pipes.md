Dưới đây là nội dung cốt lõi của trang **Pipes** trong tài liệu NestJS được chuyển ngữ sang tiếng Việt và định dạng Markdown.

---

# Pipes (Ống xử lý)

Một Pipe là một lớp (class) được trang bị decorator `@Injectable()` và thực hiện interface `PipeTransform`.

[Image: Sơ đồ luồng đi của Pipe trong NestJS - nằm giữa Client và Route Handler]

Pipes có hai trường hợp sử dụng điển hình:

1.  **Transformation (Chuyển đổi):** Chuyển đổi dữ liệu đầu vào sang dạng mong muốn (ví dụ: chuyển từ chuỗi `"1"` sang số nguyên `1`).
2.  **Validation (Xác thực):** Đánh giá dữ liệu đầu vào. Nếu hợp lệ, dữ liệu được truyền tiếp; nếu không, nó sẽ ném ra ngoại lệ (exception) và ngăn không cho code xử lý tiếp theo chạy.

Trong cả hai trường hợp, pipes hoạt động trên các `arguments` (tham số) được xử lý bởi [controller route handler](https://docs.nestjs.com/controllers). Nest chèn một pipe ngay trước khi phương thức của controller được gọi. Pipe nhận các tham số đầu vào của phương thức và hoạt động trên chúng. Bất kỳ hoạt động chuyển đổi hoặc xác thực nào cũng diễn ra tại thời điểm này, sau đó trình xử lý route (route handler) mới được gọi với các tham số đã (có thể) được chuyển đổi.

> **Lưu ý:** Pipes chạy bên trong vùng ngoại lệ (exceptions zone). Điều này có nghĩa là khi một Pipe ném ra ngoại lệ, nó sẽ được xử lý bởi lớp ngoại lệ (exceptions layer) (bộ lọc ngoại lệ toàn cục hoặc bất kỳ bộ lọc nào được áp dụng cho ngữ cảnh hiện tại). Do đó, nếu Pipe xảy ra lỗi, controller method sẽ không bao giờ được thực thi.

## Built-in pipes (Các Pipe có sẵn)

Nest cung cấp sẵn chín pipes hữu ích ngay lập tức:

- `ValidationPipe`
- `ParseIntPipe`
- `ParseFloatPipe`
- `ParseBoolPipe`
- `ParseArrayPipe`
- `ParseUUIDPipe`
- `ParseEnumPipe`
- `DefaultValuePipe`
- `ParseFilePipe`

Tất cả đều được export từ gói `@nestjs/common`.

## Binding pipes (Gắn kết Pipe)

Để sử dụng một pipe, chúng ta cần gắn (bind) một instance của pipe đó vào ngữ cảnh thích hợp. Trong ví dụ về `ParseIntPipe`, chúng ta muốn gắn pipe này với một tham số cụ thể của phương thức.

```typescript
@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  return this.catsService.findOne(id);
}
```

Điều này đảm bảo rằng:

1.  Nếu chúng ta gọi `GET localhost:3000/abc`, Nest sẽ ném lỗi:
    ```json
    {
      "statusCode": 400,
      "message": "Validation failed (numeric string is expected)",
      "error": "Bad Request"
    }
    ```
2.  Nếu gọi `GET localhost:3000/1`, biến `id` sẽ nhận giá trị số `1` (thay vì chuỗi "1").

Bạn cũng có thể khởi tạo Pipe với các tùy chọn tùy chỉnh (custom status code):

```typescript
@Get(':id')
async findOne(
  @Param('id', new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
  id: number,
) {
  return this.catsService.findOne(id);
}
```

## Custom pipes (Pipe tùy chỉnh)

Bạn có thể tự viết Pipe của riêng mình. Ví dụ một `ValidationPipe` đơn giản nhận giá trị đầu vào và trả về ngay lập tức (identity function):

```typescript
import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

@Injectable()
export class ValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    return value;
  }
}
```

> **Lưu ý:** `PipeTransform<T, R>` là một generic interface, trong đó `T` là kiểu dữ liệu đầu vào `value`, và `R` là kiểu dữ liệu trả về của phương thức `transform()`.

Phương thức `transform()` có hai tham số:

- `value`: Dữ liệu tham số đang được xử lý.
- `metadata`: Dữ liệu mô tả về tham số đó (kiểu dữ liệu, tên decorator, v.v.).

## Schema based validation (Xác thực dựa trên lược đồ)

Thông thường, chúng ta muốn xác thực toàn bộ body của request (thường là một DTO - Data Transfer Object).

NestJS hỗ trợ mạnh mẽ việc sử dụng thư viện **Zod** hoặc **Joi** để tạo schema validation. Tuy nhiên, cách phổ biến nhất trong NestJS là sử dụng **Class Validator**.

### Class validator

Kỹ thuật này yêu cầu thư viện `class-validator` và `class-transformer`. Nó cho phép sử dụng các decorator ngay trong file DTO.

```bash
$ npm i --save class-validator class-transformer
```

**Tạo DTO:**

```typescript
import { IsString, IsInt } from 'class-validator';

export class CreateCatDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  breed: string;
}
```

**Sử dụng ValidationPipe (có sẵn của Nest):**

Nest cung cấp `ValidationPipe` hoạt động hoàn hảo với `class-validator`.

```typescript
// main.ts - Gắn global
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe()); // Áp dụng cho toàn bộ ứng dụng
  await app.listen(3000);
}
```

Hoặc gắn cục bộ tại method:

```typescript
@Post()
@UsePipes(new ValidationPipe())
async create(@Body() createCatDto: CreateCatDto) {
  this.catsService.create(createCatDto);
}
```

## Transformation (Chuyển đổi dữ liệu)

Ngoài xác thực, Pipes cũng dùng để chuyển đổi dữ liệu. Giá trị trả về từ hàm `transform` sẽ ghi đè lên giá trị gốc của tham số.

Điều này hữu ích khi dữ liệu truyền từ client (thường là string qua network) cần được chuyển thành kiểu dữ liệu đúng (Int, Boolean) hoặc cung cấp giá trị mặc định.

**DefaultValuePipe:**
Đôi khi tham số có thể là `null` hoặc `undefined`. Bạn có thể dùng `DefaultValuePipe` để gán giá trị mặc định trước khi các pipe khác (như `ParseBoolPipe`) chạy.

```typescript
@Get()
async findAll(
  @Query('activeOnly', new DefaultValuePipe(false), ParseBoolPipe) activeOnly: boolean,
  @Query('page', new DefaultValuePipe(0), ParseIntPipe) page: number,
) {
  return this.catsService.findAll({ activeOnly, page });
}
```

---

**Tóm lại:**

- **Pipes** dùng để **Xác thực** (Validation) hoặc **Chuyển đổi** (Transformation).
- Nest có sẵn nhiều Pipes (`ParseIntPipe`, `ValidationPipe`,...).
- Có thể dùng thư viện `class-validator` kết hợp với `ValidationPipe` để xác thực DTO dễ dàng.
- Pipes có thể được gắn ở mức tham số (param-scoped), phương thức (method-scoped), controller, hoặc toàn cục (global-scoped).
