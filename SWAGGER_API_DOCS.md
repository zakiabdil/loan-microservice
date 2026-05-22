# Swagger/API Documentation - Smart Lending Platform

## 📋 Daftar Isi
- [Pengenalan](#pengenalan)
- [Apa itu Swagger/OpenAPI](#apa-itu-swaggeropenapi)
- [Implementasi pada Project](#implementasi-pada-project)
- [Setup dan Instalasi](#setup-dan-instalasi)
- [Cara Menggunakan Swagger UI](#cara-menggunakan-swagger-ui)
- [Struktur Implementasi](#struktur-implementasi)
- [Alur Integrasi Sistem](#alur-integrasi-sistem)
- [Contoh API Calls](#contoh-api-calls)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Pengenalan

Swagger/OpenAPI Documentation telah diimplementasikan pada layanan **loan-core** (Loan Core Service) dari Smart Lending Platform microservices. Fitur ini memungkinkan:

✅ **Dokumentasi API Otomatis** - Dokumentasi selalu up-to-date dengan kode  
✅ **Interactive API Testing** - Menguji endpoint langsung dari browser  
✅ **Machine-Readable Format** - Format JSON/YAML untuk integrasi tools  
✅ **Client Code Generation** - Generate client SDK dari spesifikasi  
✅ **Better Developer Experience** - Developer dapat memahami API dengan cepat  

---

## Apa itu Swagger/OpenAPI

### Definisi

**Swagger** (sekarang dikenal sebagai **OpenAPI Specification**) adalah standar industri untuk dokumentasi REST API yang:

1. **Machine-Readable** - Dapat diproses oleh tools/scripts
2. **Human-Readable** - Mudah dipahami oleh developer
3. **Framework Agnostic** - Dapat digunakan dengan framework apapun
4. **Version-Independent** - Dapat mendokumentasikan API version apapun

### Manfaat Implementasi Swagger

- **Dokumentasi Terintegrasi** - Dokumentasi berada dalam satu tempat
- **Testing Tanpa Tools Eksternal** - Bisa test endpoint langsung di browser
- **Auto-generated Client Code** - Dapat generate SDK dalam berbagai bahasa
- **API Contract Definition** - Mendefinisikan kontrak API secara jelas
- **Better Collaboration** - Tim frontend dan backend lebih mudah berkolaborasi

---

## Implementasi pada Project

### 1. Dependency Swagger

Pada service **loan-core**, dependency Swagger ditambahkan sebagai berikut:

```json
{
  "dependencies": {
    "@nestjs/swagger": "^7.1.0",
    "swagger-ui-express": "^5.0.0"
  }
}
```

**Penjelasan:**
- **`@nestjs/swagger`** - Library NestJS untuk mengintegrasikan OpenAPI Specification pada framework NestJS. Menyediakan decorator dan utility untuk mendokumentasikan API.
- **`swagger-ui-express`** - Express middleware untuk menampilkan Swagger UI berbasis Express. Menyediakan interface interaktif untuk melihat dan test API endpoints.

### 2. Konfigurasi Swagger pada Main Application

Swagger dikonfigurasi pada file [services/loan-core/src/main.ts](services/loan-core/src/main.ts) menggunakan `DocumentBuilder` dan `SwaggerModule`:

```typescript
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerConfig = new DocumentBuilder()
    .setTitle("Smart Lending Platform - Loan Core API")
    .setDescription(
      "Dokumentasi API untuk service loan-core pada Smart Lending Platform"
    )
    .setVersion("1.0.0")
    .addTag("Loans")
    .addTag("Health")
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup("api-docs", app, document);

  await app.listen(config.port);
}
bootstrap();
```

**Penjelasan komponen:**

| Komponen | Fungsi |
|----------|--------|
| `DocumentBuilder()` | Class untuk membangun OpenAPI specification document |
| `.setTitle()` | Menetapkan judul API yang akan ditampilkan |
| `.setDescription()` | Menetapkan deskripsi lengkap dari API |
| `.setVersion()` | Menetapkan versi API |
| `.addTag()` | Membuat tag untuk mengelompokkan endpoints |
| `.build()` | Build configuration menjadi OpenAPI spec |
| `SwaggerModule.createDocument()` | Generate OpenAPI document dari app module |
| `SwaggerModule.setup()` | Serve Swagger UI di path `/api-docs` |

### 3. Penambahan Dokumentasi pada Controller

Swagger menggunakan **decorator** untuk mendokumentasikan endpoint API. Implementasi pada [services/loan-core/src/loan/loan.controller.ts](services/loan-core/src/loan/loan.controller.ts):

```typescript
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody
} from "@nestjs/swagger";

@ApiTags("Loans")
@Controller("loans")
export class LoanController {

  @Post("apply")
  @ApiOperation({
    summary: "Mengajukan pinjaman baru"
  })
  @ApiBody({
    schema: {
      example: {
        userId: "USER-001",
        amount: 5000000,
        term: 12
      }
    }
  })
  @ApiResponse({
    status: 201,
    description: "Pengajuan pinjaman berhasil dikirim"
  })
  async apply(@Body() dto: ApplyLoanDto) {
    return this.loanService.apply(dto);
  }
}
```

**Penjelasan Decorator:**

| Decorator | Fungsi | Contoh |
|-----------|--------|--------|
| `@ApiTags()` | Mengelompokkan endpoint dalam kategori | `@ApiTags("Loans")` mengelompokkan di tab "Loans" |
| `@ApiOperation()` | Memberikan deskripsi singkat endpoint | `summary: "Mengajukan pinjaman baru"` |
| `@ApiBody()` | Mendokumentasikan request body | Menunjukkan schema dan contoh request |
| `@ApiResponse()` | Mendokumentasikan response API | Status code, deskripsi, schema response |
| `@ApiParam()` | Mendokumentasikan path parameter | Untuk endpoint dengan path variable |

#### Contoh Lengkap:

```typescript
@ApiTags("Loans")
@Controller("loans")
export class LoanController {

  @Post("apply")
  @ApiOperation({
    summary: "Mengajukan pinjaman baru"
  })
  @ApiBody({
    schema: {
      example: {
        userId: "USER-001",
        amount: 5000000,
        term: 12
      }
    }
  })
  @ApiResponse({
    status: 201,
    description: "Pengajuan pinjaman berhasil dikirim"
  })
  @ApiResponse({
    status: 400,
    description: "Request body tidak valid"
  })
  @ApiResponse({
    status: 500,
    description: "Terjadi error pada server"
  })
  async apply(@Body() dto: ApplyLoanDto) {
    return this.saga.execute(dto);
  }

  @Get("health")
  @ApiOperation({
    summary: "Check loan service health status"
  })
  @ApiResponse({
    status: 200,
    description: "Service is healthy"
  })
  health() {
    return { status: "ok", service: "loan-core" };
  }
}
```

---

## Setup dan Instalasi

### Step 1: Install Dependencies

```bash
cd services/loan-core
npm install
```

Dependencies akan otomatis terinstall berdasarkan package.json yang sudah diupdate dengan `@nestjs/swagger` dan `swagger-ui-express`.

### Step 2: Build dan Run

**Menggunakan npm (production):**
```bash
npm run build
npm start
```

**Untuk development dengan hot-reload:**
```bash
npm run start:dev
```

**Menggunakan Docker Compose (recommended):**
```bash
docker-compose up -d
```

### Step 3: Akses Swagger UI

Buka browser dan navigasi ke:
```
http://localhost:3001/api-docs
```

> **Catatan:** 
> - Default port loan-core adalah **3001** (jika menggunakan Docker) atau port yang dikonfigurasi di `.env`
> - Swagger UI akan menampilkan semua endpoint yang sudah didokumentasikan
> - Swagger JSON spec dapat diakses di `http://localhost:3001/api-docs-json`

---

## Cara Menggunakan Swagger UI

### 1. Melihat Dokumentasi Endpoints

Ketika mengakses `/api-docs`, Anda akan melihat interface Swagger UI yang menampilkan:

```
┌─────────────────────────────────────────────────┐
│  Smart Lending Platform - Loan Core API        │
│  Version 1.0.0                                  │
│  Dokumentasi API untuk service loan-core...    │
└─────────────────────────────────────────────────┘

TAGS:
├── Loans
│   ├── POST /loans/apply
│   └── GET /loans/health
└── Health
    └── GET /health
```

### 2. Melihat Detail Endpoint

Klik pada salah satu endpoint (misalnya `POST /loans/apply`) untuk melihat:
- **Summary** - Deskripsi singkat operasi
- **Parameters** - Path/query parameters (jika ada)
- **Request Body** - Schema dan contoh request
- **Responses** - Semua possible response codes dengan description

### 3. Testing Endpoint Interaktif

**Untuk test POST /loans/apply:**
1. Klik endpoint `POST /loans/apply`
2. Klik tombol **"Try it out"**
3. Modify request body dengan data (atau gunakan contoh yang sudah ada):
   ```json
   {
     "userId": "USER-001",
     "amount": 5000000,
     "term": 12
   }
   ```
4. Klik tombol **"Execute"**
5. Lihat response di bawah dengan status code dan response body

### 4. Melihat Response Format

Response akan menampilkan:
- **Status Code** - HTTP response code (201, 400, 500, dll)
- **Response Body** - Data yang dikembalikan
- **Response Headers** - Header yang dikirim
- **Execution Time** - Waktu eksekusi request

---

## Struktur Implementasi

### Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    Browser / API Client                       │
│                   (Developer/Tester)                          │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     v
         ┌──────────────────────────────────┐
         │     http://localhost:3001/api-docs
         │                                   │
         │        Swagger UI Interface       │
         └────────┬──────────────────────────┘
                  │
        ┌─────────┴──────────────────────────┐
        │                                    │
        v                                    v
   ┌─────────────────────┐  ┌──────────────────────────┐
   │   Interactive UI    │  │ OpenAPI JSON Document    │
   │  - Browse endpoints │  │ (machine-readable)       │
   │  - Test API calls   │  │                          │
   │  - View schemas     │  │ Format: JSON/YAML        │
   └─────────────────────┘  └──────────────────────────┘
        │                          │
        └─────────────┬────────────┘
                      v
         ┌──────────────────────────────┐
         │    loan-core Service         │
         │  - Controllers dengan        │
         │    @Api* decorators          │
         │  - Endpoints logic           │
         └──────────────────────────────┘
```

### File Structure

```
services/loan-core/
├── src/
│   ├── main.ts                          # Swagger setup
│   ├── app.module.ts
│   ├── loan/
│   │   ├── loan.controller.ts           # @Api* decorators
│   │   ├── loan.service.ts
│   │   ├── loan.saga.ts
│   │   └── loan.module.ts
│   ├── health/
│   │   ├── health.controller.ts         # @Api* decorators
│   │   └── health.module.ts
│   └── ...
├── package.json                         # @nestjs/swagger, swagger-ui-express
└── tsconfig.json
```

---

## Alur Integrasi Sistem

### How Swagger Works in Microservices

```
1. Application Startup
   ↓
   ├─ Load NestJS AppModule
   ├─ Scan all controllers untuk @Api* decorators
   └─ Create OpenAPI specification

2. Swagger Configuration
   ↓
   ├─ DocumentBuilder membuat OpenAPI document
   ├─ SwaggerModule.createDocument() generate spec
   └─ SwaggerModule.setup("api-docs") serve UI

3. Developer Access
   ↓
   ├─ Browser: http://localhost:3001/api-docs
   ├─ Swagger UI loaded
   └─ Display all endpoints + schemas

4. Interactive Testing
   ↓
   ├─ Developer select endpoint
   ├─ Fill request parameters/body
   ├─ Click "Execute"
   ├─ Request sent ke server
   ├─ Response ditampilkan
   └─ Developer understand API behavior
```

### Integration dengan Saga Pattern

```
┌─────────────────────────────────────────────────────┐
│  Swagger UI Documentation                           │
│  Developer melihat endpoint POST /loans/apply       │
│  - Summary: "Mengajukan pinjaman baru"              │
│  - Body example: { userId, amount, term }           │
│  - Response 201: Pengajuan berhasil dikirim         │
└──────────────────┬──────────────────────────────────┘
                   │
                   v
        ┌──────────────────────────┐
        │  Developer Submit Loan    │
        │  (via Swagger UI test)    │
        └──────────────┬────────────┘
                       │
                       v
        ┌──────────────────────────────────────┐
        │  loan-core receives request          │
        │  LoanController.apply()               │
        └──────────────────┬────────────────────┘
                           │
                           v
        ┌──────────────────────────────────────────────┐
        │  Saga Orchestrator starts                    │
        │  - Step 1: KYC Check                        │
        │  - Step 2: Credit Check                     │
        │  - Step 3: Risk Assessment                  │
        │  - Step 4: Blacklist Check                  │
        └──────────────────┬──────────────────────────┘
                           │
                ┌──────────┴──────────┐
                │                     │
                v                     v
        ┌──────────────┐      ┌──────────────┐
        │  SUCCESS     │      │  FAILURE     │
        │  APPROVED    │      │  REJECTED    │
        │              │      │  (Compensation)
        └──────────────┘      └──────────────┘
                │                     │
                └──────────┬──────────┘
                           │
                           v
        ┌──────────────────────────────────────┐
        │  Response returned ke Swagger        │
        │  Status: 201 / 400 / 500             │
        │  Body: Loan decision result          │
        └──────────────────────────────────────┘
                           │
                           v
        ┌──────────────────────────────────────┐
        │  Developer lihat response di UI       │
        │  - Understand API behavior           │
        │  - Know how to implement client      │
        └──────────────────────────────────────┘
```

---

## Contoh API Calls

### 1. Test dengan curl

```bash
# Submit Loan Application
curl -X POST http://localhost:3001/loans/apply \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER-001",
    "amount": 5000000,
    "term": 12
  }'

# Response Success:
# HTTP 201 Created
# {
#   "applicationId": "550e8400-e29b-41d4-a716-446655440000",
#   "userId": "USER-001",
#   "status": "APPROVED",
#   "amount": 5000000
# }
```

### 2. Test dengan Postman

```
1. Method: POST
2. URL: http://localhost:3001/loans/apply
3. Tab: Headers
   Key: Content-Type
   Value: application/json
4. Tab: Body (raw, JSON)
   {
     "userId": "USER-001",
     "amount": 5000000,
     "term": 12
   }
5. Click "Send"
```

### 3. Test Health Check Endpoint

```bash
# Check health status
curl http://localhost:3001/health

# Response:
# {
#   "status": "up",
#   "service": "loan-core",
#   "timestamp": "2026-05-22T10:30:45.000Z",
#   "checks": {
#     "kafka": {
#       "status": "up"
#     },
#     "database": {
#       "status": "up",
#       "details": { "version": "15.0" }
#     }
#   },
#   "uptime": 3600000
# }
```

### 4. Access Swagger JSON Specification

```bash
# Get OpenAPI JSON specification
curl http://localhost:3001/api-docs-json

# Gunakan untuk:
# - Import ke Postman
# - Generate client SDK
# - Dokumentasi external tools
```

---

## Best Practices

### 1. Dokumentasi yang Jelas dan Lengkap

✅ **GOOD:**
```typescript
@ApiOperation({
  summary: "Mengajukan pinjaman baru"
})
@ApiBody({
  schema: {
    example: {
      userId: "USER-001",
      amount: 5000000,
      term: 12
    }
  }
})
@ApiResponse({
  status: 201,
  description: "Pengajuan pinjaman berhasil dikirim"
})
```

❌ **BAD:**
```typescript
@ApiOperation({
  summary: "Apply"
})
async apply() { }
```

### 2. Lengkap Response Documentation

✅ **GOOD:**
```typescript
@ApiResponse({ status: 201, description: "Created" })
@ApiResponse({ status: 400, description: "Bad Request" })
@ApiResponse({ status: 500, description: "Internal Server Error" })
```

❌ **BAD:**
```typescript
@ApiResponse({ status: 200 })
```

### 3. Gunakan Tags untuk Organisasi

✅ **GOOD:**
```typescript
@ApiTags("Loans")
@Controller("loans")

@ApiTags("Health")
@Controller("health")
```

### 4. Provide Example Values

✅ **GOOD:**
```typescript
@ApiBody({
  schema: {
    example: {
      userId: "USER-001",
      amount: 5000000,
      term: 12
    }
  }
})
```

### 5. Keep Documentation Updated

⚠️ **IMPORTANT:** Setiap kali mengubah endpoint atau response, update decorator juga!

```typescript
// Jika mengubah request/response
// HARUS update decorator @Api* juga
```

---

## Troubleshooting

### ❌ Swagger UI tidak dapat diakses (404)

**Masalah:** URL `http://localhost:3001/api-docs` menampilkan 404

**Solusi:**
1. Pastikan service loan-core sudah running
2. Cek port yang benar (default: 3001)
3. Pastikan `SwaggerModule.setup("api-docs", app, document)` ada di main.ts
4. Restart service: `npm run start:dev` atau `docker-compose restart loan-core`

### ❌ Decorators tidak ter-scan

**Masalah:** Endpoint tidak muncul di Swagger UI

**Solusi:**
1. Pastikan import dari `@nestjs/swagger` sudah benar
2. Pastikan decorator sudah ditambahkan ke method
3. Verifikasi syntax decorator (gunakan camelCase)
4. Rebuild TypeScript: `npm run build`

### ❌ Dependencies tidak terinstall

**Masalah:** Error `Cannot find module '@nestjs/swagger'`

**Solusi:**
```bash
# Install dependencies baru
npm install

# Atau jika menggunakan Docker
docker-compose down
docker-compose up --build
```

### ❌ Port conflict

**Masalah:** `EADDRINUSE: address already in use :::3001`

**Solusi:**
```bash
# Kill process yang menggunakan port 3001
# Windows: netstat -ano | findstr :3001, lalu taskkill /PID <pid> /F
# Linux/Mac: lsof -i :3001, lalu kill -9 <pid>

# Atau ubah port di config
```

---

## Testing dengan Tools Lain

### VS Code REST Client Extension

Buat file `test.http`:
```http
### Test Loan Application
POST http://localhost:3001/loans/apply
Content-Type: application/json

{
  "userId": "USER-001",
  "amount": 5000000,
  "term": 12
}

### Check Health
GET http://localhost:3001/health
```

Kemudian klik "Send Request" di setiap request.

### Generate Client SDK

Menggunakan OpenAPI Generator:
```bash
# Generate TypeScript client
openapi-generator-cli generate \
  -i http://localhost:3001/api-docs-json \
  -g typescript-axios \
  -o generated-client

# Generate Python client
openapi-generator-cli generate \
  -i http://localhost:3001/api-docs-json \
  -g python \
  -o generated-client-python
```

---

## Kesimpulan

**Swagger/OpenAPI Documentation** memberikan:

1. ✅ **Developer-Friendly** - Interface intuitif untuk memahami API
2. ✅ **Interactive Testing** - Test endpoint langsung tanpa tools eksternal
3. ✅ **Auto-Generated** - Dokumentasi selalu sesuai dengan kode
4. ✅ **Integration Ready** - Format standard untuk integrasi tools
5. ✅ **Professional** - Membuat API terlihat profesional dan well-documented

Dengan implementasi ini, Smart Lending Platform memiliki dokumentasi API yang **professional**, **up-to-date**, dan **mudah digunakan**.

---

## Referensi

- [NestJS Swagger Documentation](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://spec.openapis.org/)
- [Swagger Editor](https://editor.swagger.io/)
- [Smart Lending Platform README](./README.md)

---

**Last Updated:** May 22, 2026  
**Implementation Status:** ✅ Complete  
**Services:** loan-core (3001)

1. **Machine-Readable** - Dapat diproses oleh tools/scripts
2. **Human-Readable** - Mudah dipahami oleh developer
3. **Framework Agnostic** - Dapat digunakan dengan framework apapun
4. **Version-Independent** - Dapat mendokumentasikan API version apapun

### Komponen Utama OpenAPI

```
OpenAPI Specification
├── Info (Metadata - title, version, description)
├── Servers (Base URL informasi)
├── Paths (Endpoint definitions)
│   ├── /loans/apply (POST)
│   ├── /loans/health (GET)
│   └── /health (GET)
├── Components (Reusable components)
│   ├── Schemas (Data models)
│   ├── Responses (Standard responses)
│   └── Parameters (Query/path parameters)
└── Security (Authentication schemes)
```

---

## Implementasi pada Project

### Files yang Dimodifikasi/Ditambahkan

#### 1. **services/loan-core/package.json**
Dependencies baru yang ditambahkan:
```json
{
  "dependencies": {
    "@nestjs/swagger": "^7.1.0",
    "swagger-ui-express": "^5.0.0"
  }
}
```

**Penjelasan:**
- `@nestjs/swagger` - Library NestJS untuk mengintegrasikan OpenAPI/Swagger
- `swagger-ui-express` - Express middleware untuk serve Swagger UI interface

#### 2. **services/loan-core/src/main.ts**
Setup Swagger configuration di entry point aplikasi:

```typescript
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

// ... di dalam bootstrap()
const swaggerConfig = new DocumentBuilder()
  .setTitle("Smart Lending Platform - Loan Core API")
  .setDescription("Microservice untuk orchestration proses pengajuan pinjaman dengan Saga pattern")
  .setVersion("1.0.0")
  .addTag("Loans", "Endpoints untuk operasi pengajuan pinjaman")
  .addTag("Health", "Endpoints untuk health check sistem")
  .build();

const document = SwaggerModule.createDocument(app, swaggerConfig);
SwaggerModule.setup("api-docs", app, document);
```

**Penjelasan:**
- `DocumentBuilder` - Membangun OpenAPI document dengan metadata
- `SwaggerModule.createDocument()` - Generate OpenAPI document dari app module
- `SwaggerModule.setup()` - Serve Swagger UI di path `/api-docs`

#### 3. **services/loan-core/src/loan/loan.controller.ts**
Menambahkan API decorators untuk dokumentasi endpoint:

```typescript
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';

@ApiTags('Loans')
@Controller('loans')
export class LoanController {
  
  @Post('apply')
  @ApiOperation({
    summary: 'Mengajukan permohonan pinjaman baru',
    description: 'Mengirimkan permohonan pinjaman yang akan diproses melalui Saga orchestrator...'
  })
  @ApiBody({
    type: Object,
    schema: {
      example: {
        userId: 'USER-123',
        amount: 5000000,
        term: 12,
        purpose: 'Business Capital'
      }
    }
  })
  @ApiResponse({
    status: 201,
    description: 'Permohonan berhasil disubmit...'
  })
  async apply(@Body() dto: ApplyLoanDto) {
    return this.saga.execute(dto);
  }
}
```

**Decorator Explanations:**
- `@ApiTags()` - Mengelompokkan endpoints dalam kategori
- `@ApiOperation()` - Mendokumentasikan operation detail
- `@ApiBody()` - Menunjukkan request body structure dengan contoh
- `@ApiResponse()` - Menunjukkan possible responses dengan status codes

#### 4. **services/loan-core/src/health/health.controller.ts**
Menambahkan API documentation untuk health check endpoint:

```typescript
@ApiTags('Health')
@Controller("health")
export class HealthController {
  
  @Get()
  @ApiOperation({
    summary: 'Comprehensive Health Check',
    description: 'Mengecek status kesehatan lengkap dari loan-core service...'
  })
  @ApiResponse({
    status: 200,
    description: 'Service dan semua dependencies dalam kondisi baik',
    schema: { /* example response */ }
  })
  async check() { }
}
```

---

## Setup dan Instalasi

### Step 1: Install Dependencies

```bash
cd services/loan-core
npm install
```

Dependencies akan otomatis terinstall berdasarkan package.json yang sudah diupdate.

### Step 2: Build dan Run

**Menggunakan TypeScript compiler:**
```bash
npm run build
npm start
```

**Untuk development dengan hot-reload:**
```bash
npm run start:dev
```

**Menggunakan Docker Compose:**
```bash
docker-compose up -d
```

### Step 3: Akses Swagger UI

Buka browser dan navigasi ke:
```
http://localhost:3001/api-docs
```

> **Catatan:** Port default loan-core adalah 3001. Jika menggunakan port berbeda, sesuaikan URL di atas.

---

## Cara Menggunakan Swagger UI

### 1. **Melihat Dokumentasi**

Ketika mengakses `/api-docs`, Anda akan melihat:

```
┌─────────────────────────────────────────────────┐
│  Smart Lending Platform - Loan Core API         │
│  Version 1.0.0                                  │
└─────────────────────────────────────────────────┘
│                                                   │
│  TAGS:                                            │
│  ├── Loans (Endpoints untuk operasi pinjaman)  │
│  └── Health (Endpoints untuk health check)     │
│                                                   │
│  ENDPOINTS:                                       │
│  ├── POST /loans/apply                          │
│  ├── GET /loans/health                          │
│  └── GET /health                                │
└─────────────────────────────────────────────────┘
```

### 2. **Testing API Endpoint**

**Untuk POST /loans/apply:**
1. Klik endpoint tersebut
2. Scroll ke "Try it out" button
3. Modify request body dengan data:
   ```json
   {
     "applicationId": "APP-2024-001",
     "userId": "USER-123",
     "amount": 5000000,
     "term": 12,
     "purpose": "Business Capital",
     "product": "Business Loan",
     "type": "unsecured"
   }
   ```
4. Klik "Execute" button
5. Lihat response di bawah

**Response Example:**
```json
{
  "applicationId": "APP-2024-001",
  "userId": "USER-123",
  "status": "PENDING",
  "result": "pending"
}
```

### 3. **Mengecek Status Kesehatan**

**Untuk GET /health:**
1. Klik endpoint
2. Klik "Try it out"
3. Klik "Execute"
4. Lihat response comprehensive health check

---

## Struktur Implementasi

### Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    Browser / API Client                       │
└────────────────────┬─────────────────────────────────────────┘
                     │
                     v
         ┌──────────────────────────┐
         │   loan-core Service      │
         │   (NestJS Application)   │
         └────────┬─────────────────┘
                  │
        ┌─────────┴──────────┐
        │                    │
        v                    v
   ┌────────────┐      ┌──────────────┐
   │ Controllers│      │ Swagger Setup│
   │ (with      │      │ (main.ts)    │
   │  decorators)      │              │
   │            │      └──────┬───────┘
   └────────────┘             │
        │                     │
        └─────────┬───────────┘
                  │
        ┌─────────v──────────┐
        │  OpenAPI Document  │
        │  (JSON/YAML)       │
        └─────────┬──────────┘
                  │
        ┌─────────v──────────┐
        │  Swagger UI        │
        │  (/api-docs)       │
        └────────────────────┘
```

### Metadata Flow

```
1. Application Load
   ↓
2. Controllers scanned for @Api* decorators
   ↓
3. DocumentBuilder creates OpenAPI specification
   ↓
4. SwaggerModule.createDocument() generates JSON document
   ↓
5. SwaggerModule.setup() serves Swagger UI
   ↓
6. Browser can access http://localhost:3001/api-docs
```

---

## Alur Integrasi Sistem

### Bagaimana Swagger Bekerja dalam Microservices

```
┌─────────────────────────────────────────────────────────────────┐
│                      API Client / Developer                      │
└─────────┬───────────────────────────────────────────────────────┘
          │
          │ 1. Access /api-docs
          v
┌────────────────────────────────────────────────────────────────┐
│                      loan-core Service                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Swagger UI loaded from /api-docs                        │  │
│  │  - Shows all available endpoints                         │  │
│  │  - Shows request/response schemas                        │  │
│  │  - Interactive testing available                         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  2. Developer selects /loans/apply endpoint             │  │
│  │     - Sees required parameters                          │  │
│  │     - Sees example request body                         │  │
│  │     - Sees possible response codes (201, 400, 500)     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  3. Developer sends test request                        │  │
│  │     - Request routed ke LoanController.apply()          │  │
│  │     - Saga orchestrator dijalankan                      │  │
│  │     - Result dikembalikan                               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  4. Response ditampilkan di Swagger UI                  │  │
│  │     - Response status code                              │  │
│  │     - Response body                                     │  │
│  │     - Response time                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  5. Developer understands API behavior                  │  │
│  │     - Dapat mengimplementasi client-side                │  │
│  │     - Dapat generate SDK jika diperlukan                │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

### Kaitan dengan Saga Pattern

```
API Documentation (Swagger UI)
           │
           │ Developer melihat /loans/apply endpoint
           │
           v
    ┌─────────────────────┐
    │  Submit Loan Request│
    │  (ApplyLoanDto)     │
    └──────────┬──────────┘
               │
               v
    ┌─────────────────────────────────────────────┐
    │  loan-core Saga Orchestrator                │
    │  - Dokumentasi menjelaskan proses ini       │
    │  - Swagger shows request/response structure │
    └──────────┬──────────────────────────────────┘
               │
    ┌──────────┴──────────────────────────────────┐
    │                                              │
    v                                              v
┌──────────┐  ┌──────────┐  ┌────────┐  ┌──────────────┐
│   KYC    │→ │  Credit  │→ │ Risk   │→ │  Blacklist   │
│  Check   │  │  Check   │  │ Check  │  │  Check       │
└──────────┘  └──────────┘  └────────┘  └──────────────┘
    │             │            │              │
    └─────────────┴────────────┴──────────────┘
                  │
                  v
         ┌────────────────────┐
         │  Final Decision:   │
         │  APPROVED/REJECTED │
         │                    │
         │  (Status visible   │
         │   via Health Check │
         │   endpoint)        │
         └────────────────────┘
```

---

## Contoh API Calls

### 1. Test dengan curl

```bash
# Submit Loan Application
curl -X POST http://localhost:3001/loans/apply \
  -H "Content-Type: application/json" \
  -d '{
    "applicationId": "APP-2024-001",
    "userId": "USER-123",
    "amount": 5000000,
    "term": 12,
    "purpose": "Business Capital",
    "product": "Business Loan",
    "type": "unsecured"
  }'

# Response:
# {
#   "applicationId": "APP-2024-001",
#   "userId": "USER-123",
#   "status": "PENDING",
#   "result": "pending"
# }
```

### 2. Test dengan Postman

```
1. Method: POST
2. URL: http://localhost:3001/loans/apply
3. Headers:
   - Content-Type: application/json
4. Body (raw JSON):
   {
     "applicationId": "APP-2024-001",
     "userId": "USER-123",
     "amount": 5000000,
     "term": 12,
     "purpose": "Business Capital",
     "product": "Business Loan",
     "type": "unsecured"
   }
5. Click Send
```

### 3. Test Health Check Endpoint

```bash
# Get comprehensive health information
curl http://localhost:3001/health

# Response:
# {
#   "status": "up",
#   "service": "loan-core",
#   "timestamp": "2024-05-13T10:30:45.000Z",
#   "checks": {
#     "kafka": {
#       "status": "up",
#       "timestamp": "2024-05-13T10:30:45.000Z"
#     },
#     "database": {
#       "status": "up",
#       "details": {
#         "version": "15.0"
#       },
#       "timestamp": "2024-05-13T10:30:45.000Z"
#     }
#   },
#   "uptime": 3600000
# }
```

### 4. Generate SDK/Client Code

Swagger/OpenAPI dapat digunakan dengan tools seperti:

**OpenAPI Generator:**
```bash
# Generate TypeScript client
openapi-generator-cli generate -i http://localhost:3001/api-docs-json \
  -g typescript-axios \
  -o generated-client

# Generate Python client
openapi-generator-cli generate -i http://localhost:3001/api-docs-json \
  -g python \
  -o generated-client-python
```

---

## Best Practices

### 1. **Dokumentasi yang Jelas**

✅ **GOOD:**
```typescript
@ApiOperation({
  summary: 'Mengajukan permohonan pinjaman baru',
  description: 'Mengirimkan permohonan pinjaman yang akan diproses melalui Saga orchestrator. Proses ini melakukan KYC check, credit check, risk assessment, dan blacklist check secara berurutan.'
})
```

❌ **BAD:**
```typescript
@ApiOperation({
  summary: 'Apply for loan'
})
```

### 2. **Lengkap Response Documentation**

✅ **GOOD:**
```typescript
@ApiResponse({
  status: 201,
  description: 'Permohonan berhasil disubmit',
  schema: { example: { applicationId: 'APP-2024-001', status: 'PENDING' } }
})
@ApiResponse({
  status: 400,
  description: 'Data tidak valid atau format salah'
})
@ApiResponse({
  status: 500,
  description: 'Terjadi error pada server'
})
```

### 3. **Gunakan Tags untuk Organisasi**

✅ **GOOD:**
```typescript
@ApiTags('Loans')
@Controller('loans')

@ApiTags('Health')
@Controller('health')
```

### 4. **Provide Example Values**

✅ **GOOD:**
```typescript
@ApiBody({
  schema: {
    example: {
      userId: 'USER-123',
      amount: 5000000,
      term: 12
    }
  }
})
```

### 5. **Keep Documentation Updated**

⚠️ **IMPORTANT:** Setiap kali mengubah endpoint/response, update decorator juga!

```typescript
// Jika mengubah response shape
@ApiResponse({
  status: 200,
  schema: { /* update ini */ }
})
```

---

## Troubleshooting

### ❌ Swagger UI tidak dapat diakses

**Masalah:** URL `http://localhost:3001/api-docs` tidak bisa diakses

**Solusi:**
1. Pastikan service loan-core sudah running
2. Pastikan port 3001 tidak sedang digunakan service lain
3. Check logs untuk error message
4. Restart service: `npm run start:dev`

### ❌ Decorators tidak ter-scan

**Masalah:** Endpoint tidak muncul di Swagger UI

**Solusi:**
1. Pastikan import dari `@nestjs/swagger` sudah benar
2. Pastikan decorator sudah ditambahkan ke controller
3. Pastikan syntax decorator benar (gunakan camelCase)
4. Restart development server

### ❌ Request body tidak valid

**Masalah:** Saat test di Swagger, request selalu error 400

**Solusi:**
1. Verifikasi request body sesuai schema di dokumentasi
2. Pastikan semua required fields sudah ada
3. Pastikan type data benar (string, number, dll)
4. Check console log di server untuk error detail

### ❌ Dependencies error

**Masalah:** `Cannot find module '@nestjs/swagger'`

**Solusi:**
1. Install dependencies: `npm install`
2. Hapus node_modules dan lock file: `rm -rf node_modules package-lock.json`
3. Install ulang: `npm install`
4. Rebuild TypeScript: `npm run build`

### ❌ Port conflict

**Masalah:** `EADDRINUSE: address already in use :::3001`

**Solusi:**
1. Cek port yang sedang berjalan: `netstat -ano | grep 3001`
2. Kill process: `kill -9 <PID>`
3. Atau ubah port di `.env` atau config file

---

## Integrasi dengan Development Tools

### VS Code Extensions

**Recommended Extensions:**
- **REST Client** - Untuk mengirim HTTP requests langsung dari editor
- **Thunder Client** - Alternative untuk Postman
- **Swagger Viewer** - Untuk preview OpenAPI docs

### CI/CD Integration

Dokumentasi OpenAPI dapat diintegrasikan ke CI/CD:

```yaml
# Example GitHub Actions workflow
name: API Documentation

on: [push]

jobs:
  docs:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Generate API Docs
        run: |
          npm install
          npm run build
          npm start &
          sleep 5
          curl http://localhost:3001/api-docs > openapi.json
      - name: Upload to documentation site
        run: # upload openapi.json
```

---

## Kesimpulan

**Swagger/OpenAPI Documentation** adalah implementasi yang powerful untuk:

1. ✅ **Developer Experience** - Developer dapat dengan mudah memahami API
2. ✅ **Testing** - Interactive testing tersedia di UI
3. ✅ **Automation** - Machine-readable format untuk generate client SDK
4. ✅ **Maintenance** - Documentation always synced dengan kode
5. ✅ **Integration** - Mudah diintegrasikan dengan tools dan services lain

Dengan implementasi ini, Smart Lending Platform memiliki dokumentasi API yang professional, up-to-date, dan mudah digunakan oleh seluruh team developer.

---

## Referensi

- [NestJS Swagger Documentation](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://spec.openapis.org/)
- [Swagger Editor](https://editor.swagger.io/)
- [OpenAPI Generator](https://openapi-generator.tech/)
- [Smart Lending Platform - README](./README.md)

---

**Last Updated:** May 13, 2024  
**Maintained By:** Enterprise Software Architecture Team
