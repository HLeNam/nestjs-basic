Dưới đây là bản dịch tiếng Việt nội dung trang tài liệu về CLI Usage của NestJS ở định dạng Markdown.

---

# Tham khảo lệnh CLI

## `nest new`

Tạo một dự án Nest mới (chế độ tiêu chuẩn).

```bash
$ nest new <name> [options]
$ nest n <name> [options]
```

### Mô tả

Tạo và khởi tạo một dự án Nest mới. Nhắc người dùng chọn trình quản lý gói (package manager).

- Tạo một thư mục với `<name>` đã cho
- Điền các file cấu hình vào thư mục
- Tạo các thư mục con cho mã nguồn (`/src`) và kiểm thử end-to-end (`/test`)
- Điền các file mặc định cho các thành phần ứng dụng và kiểm thử vào các thư mục con

### Tham số (Arguments)

| Tham số  | Mô tả             |
| :------- | :---------------- |
| `<name>` | Tên của dự án mới |

### Tùy chọn (Options)

| Tùy chọn                              | Mô tả                                                                                                                                                                                    |
| :------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--dry-run`                           | Báo cáo các thay đổi sẽ được thực hiện, nhưng không thay đổi hệ thống file.<br>**Alias**: `-d`                                                                                           |
| `--skip-git`                          | Bỏ qua việc khởi tạo kho lưu trữ git.<br>**Alias**: `-g`                                                                                                                                 |
| `--skip-install`                      | Bỏ qua việc cài đặt gói.<br>**Alias**: `-s`                                                                                                                                              |
| `--package-manager [package-manager]` | Chỉ định trình quản lý gói. Sử dụng `npm`, `yarn`, hoặc `pnpm`. Trình quản lý gói phải được cài đặt toàn cục (globally).<br>**Alias**: `-p`                                              |
| `--language [language]`               | Chỉ định ngôn ngữ lập trình (`TS` hoặc `JS`).<br>**Alias**: `-l`                                                                                                                         |
| `--collection [collectionName]`       | Chỉ định bộ sưu tập schematics. Sử dụng tên gói của gói npm đã cài đặt có chứa schematic.<br>**Alias**: `-c`                                                                             |
| `--strict`                            | Bắt đầu dự án với các cờ biên dịch TypeScript sau được bật: `strictNullChecks`, `noImplicitAny`, `strictBindCallApply`, `forceConsistentCasingInFileNames`, `noFallthroughCasesInSwitch` |

## `nest generate`

Tạo và/hoặc sửa đổi các file dựa trên một schematic.

```bash
$ nest generate <schematic> <name> [options]
$ nest g <schematic> <name> [options]
```

### Tham số (Arguments)

| Tham số       | Mô tả                                                                                           |
| :------------ | :---------------------------------------------------------------------------------------------- |
| `<schematic>` | Schematic hoặc `collection:schematic` cần tạo. Xem bảng bên dưới để biết các schematics có sẵn. |
| `<name>`      | Tên của thành phần được tạo.                                                                    |

### Schematics

| Tên           | Alias | Mô tả                                                                                                                                        |
| :------------ | :---- | :------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`         |       | Tạo một ứng dụng mới trong một monorepo (chuyển đổi sang monorepo nếu là cấu trúc tiêu chuẩn).                                               |
| `library`     | `lib` | Tạo một thư viện mới trong một monorepo (chuyển đổi sang monorepo nếu là cấu trúc tiêu chuẩn).                                               |
| `class`       | `cl`  | Tạo một class mới.                                                                                                                           |
| `controller`  | `co`  | Tạo khai báo controller.                                                                                                                     |
| `decorator`   | `d`   | Tạo một decorator tùy chỉnh.                                                                                                                 |
| `filter`      | `f`   | Tạo khai báo filter.                                                                                                                         |
| `gateway`     | `ga`  | Tạo khai báo gateway.                                                                                                                        |
| `guard`       | `gu`  | Tạo khai báo guard.                                                                                                                          |
| `interface`   | `itf` | Tạo một interface.                                                                                                                           |
| `interceptor` | `itc` | Tạo khai báo interceptor.                                                                                                                    |
| `middleware`  | `mi`  | Tạo khai báo middleware.                                                                                                                     |
| `module`      | `mo`  | Tạo khai báo module.                                                                                                                         |
| `pipe`        | `pi`  | Tạo khai báo pipe.                                                                                                                           |
| `provider`    | `pr`  | Tạo khai báo provider.                                                                                                                       |
| `resolver`    | `r`   | Tạo khai báo resolver.                                                                                                                       |
| `resource`    | `res` | Tạo một tài nguyên CRUD mới. Xem [CRUD (resource) generator](https://docs.nestjs.com/recipes/crud-generator) để biết thêm chi tiết. (Chỉ TS) |
| `service`     | `s`   | Tạo khai báo service.                                                                                                                        |

### Tùy chọn (Options)

| Tùy chọn                        | Mô tả                                                                                                        |
| :------------------------------ | :----------------------------------------------------------------------------------------------------------- |
| `--dry-run`                     | Báo cáo các thay đổi sẽ được thực hiện, nhưng không thay đổi hệ thống file.<br>**Alias**: `-d`               |
| `--project [project]`           | Dự án mà phần tử nên được thêm vào.<br>**Alias**: `-p`                                                       |
| `--flat`                        | Không tạo thư mục cho phần tử.                                                                               |
| `--collection [collectionName]` | Chỉ định bộ sưu tập schematics. Sử dụng tên gói của gói npm đã cài đặt có chứa schematic.<br>**Alias**: `-c` |
| `--spec`                        | Bắt buộc tạo file spec (mặc định)                                                                            |
| `--no-spec`                     | Vô hiệu hóa việc tạo file spec                                                                               |

## `nest build`

Biên dịch một ứng dụng hoặc không gian làm việc (workspace) vào thư mục đầu ra.

Ngoài ra, lệnh build còn chịu trách nhiệm cho:

- ánh xạ đường dẫn (nếu sử dụng path aliases) thông qua `tsconfig-paths`
- chú thích DTO với các decorator OpenAPI (nếu plugin CLI `@nestjs/swagger` được bật)
- chú thích DTO với các decorator GraphQL (nếu plugin CLI `@nestjs/graphql` được bật)

<!-- end list -->

```bash
$ nest build <name> [options]
```

### Tham số (Arguments)

| Tham số  | Mô tả                    |
| :------- | :----------------------- |
| `<name>` | Tên của dự án cần build. |

### Tùy chọn (Options)

| Tùy chọn                | Mô tả                                                                                                                                                                                               |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--path [path]`         | Đường dẫn đến file `tsconfig`.<br>**Alias** `-p`                                                                                                                                                    |
| `--config [path]`       | Đường dẫn đến file cấu hình `nest-cli`.<br>**Alias** `-c`                                                                                                                                           |
| `--watch`               | Chạy ở chế độ watch (live-reload).<br>Nếu bạn đang sử dụng `tsc` để biên dịch, bạn có thể gõ `rs` để khởi động lại ứng dụng (khi tùy chọn `manualRestart` được đặt thành `true`).<br>**Alias** `-w` |
| `--builder [name]`      | Chỉ định builder sử dụng để biên dịch (`tsc`, `swc`, hoặc `webpack`).<br>**Alias** `-b`                                                                                                             |
| `--webpack`             | Sử dụng webpack để biên dịch (không dùng nữa: hãy sử dụng `--builder webpack` thay thế).                                                                                                            |
| `--webpackPath`         | Đường dẫn đến cấu hình webpack.                                                                                                                                                                     |
| `--tsc`                 | Bắt buộc sử dụng `tsc` để biên dịch.                                                                                                                                                                |
| `--watchAssets`         | Theo dõi các file không phải TS (các asset như `.graphql`, v.v.). Xem Assets để biết thêm chi tiết.                                                                                                 |
| `--type-check`          | Bật kiểm tra kiểu (khi `SWC` được sử dụng).                                                                                                                                                         |
| `--all`                 | Build tất cả các dự án trong một monorepo.                                                                                                                                                          |
| `--preserveWatchOutput` | Giữ lại đầu ra console cũ trong chế độ watch thay vì xóa màn hình. (chỉ chế độ watch của `tsc`)                                                                                                     |

## `nest start`

Biên dịch và chạy một ứng dụng (hoặc dự án mặc định trong một workspace).

```bash
$ nest start <name> [options]
```

### Tham số (Arguments)

| Tham số  | Mô tả                   |
| :------- | :---------------------- |
| `<name>` | Tên của dự án cần chạy. |

### Tùy chọn (Options)

| Tùy chọn                | Mô tả                                                                                                                              |
| :---------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `--path [path]`         | Đường dẫn đến file `tsconfig`.<br>**Alias** `-p`                                                                                   |
| `--config [path]`       | Đường dẫn đến file cấu hình `nest-cli`.<br>**Alias** `-c`                                                                          |
| `--watch`               | Chạy ở chế độ watch (live-reload)<br>**Alias** `-w`                                                                                |
| `--builder [name]`      | Chỉ định builder sử dụng để biên dịch (`tsc`, `swc`, hoặc `webpack`).<br>**Alias** `-b`                                            |
| `--preserveWatchOutput` | Giữ lại đầu ra console cũ trong chế độ watch thay vì xóa màn hình. (chỉ chế độ watch của `tsc`)                                    |
| `--watchAssets`         | Chạy ở chế độ watch (live-reload), theo dõi các file không phải TS (assets). Xem Assets để biết thêm chi tiết.                     |
| `--debug [hostport]`    | Chạy ở chế độ debug (với cờ `--inspect`)<br>**Alias** `-d`                                                                         |
| `--webpack`             | Sử dụng webpack để biên dịch. (không dùng nữa: hãy sử dụng `--builder webpack` thay thế)                                           |
| `--webpackPath`         | Đường dẫn đến cấu hình webpack.                                                                                                    |
| `--tsc`                 | Bắt buộc sử dụng `tsc` để biên dịch.                                                                                               |
| `--exec [binary]`       | Binary để chạy (mặc định: `node`).<br>**Alias** `-e`                                                                               |
| `--no-shell`            | Không sinh ra các tiến trình con bên trong một shell (xem tài liệu phương thức `child_process.spawn()` của node).                  |
| `--env-file`            | Tải các biến môi trường từ một file tương đối so với thư mục hiện tại, làm cho chúng khả dụng cho các ứng dụng trên `process.env`. |
| `-- [key=value]`        | Các đối số dòng lệnh có thể được tham chiếu bằng `process.argv`.                                                                   |

## `nest add`

Import một thư viện đã được đóng gói như một thư viện nest, chạy schematic cài đặt của nó.

```bash
$ nest add <name> [options]
```

### Tham số (Arguments)

| Tham số  | Mô tả                        |
| :------- | :--------------------------- |
| `<name>` | Tên của thư viện cần import. |

## `nest info`

Hiển thị thông tin về các gói nest đã cài đặt và thông tin hệ thống hữu ích khác. Ví dụ:

```bash
$ nest info

 _   _             _      _      _____       _     _____
| \ | |           | |    | |    |_   _|     | |   |  _  |
|  \| |  ___  ___ | |_   | |      | |     __| |   | | | |
| . ` | / _ \/ __|| __|  | |      | |    / _` |   | | | |
| |\  ||  __/\__ \| |_   | |____ _| |_  | (_| |   \ \_/ /
\_| \_/ \___||___/ \__|  \_____/ \___/   \__,_|    \___/

[System Information]
OS Version     : macOS High Sierra
NodeJS Version : v20.18.0
[Nest Information]
microservices version : 10.0.0
websockets version    : 10.0.0
testing version       : 10.0.0
common version        : 10.0.0
core version          : 10.0.0
```
