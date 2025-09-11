# E-commerce Backend API

A modern e-commerce backend API built with NestJS, TypeORM, and MySQL.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: User registration, login, and profile management
- **Product Management**: CRUD operations for products with stock management
- **Security**: Helmet, CORS, rate limiting, input validation
- **Documentation**: Swagger/OpenAPI integration
- **Database**: TypeORM with MySQL support
- **Caching**: Redis caching support
- **Logging**: Winston logger integration
- **Health Checks**: Application and database health endpoints

## Tech Stack

- **Framework**: NestJS
- **Database**: MySQL with TypeORM
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI
- **Security**: Helmet, CORS, Throttling
- **Logging**: Winston
- **Caching**: Cache Manager

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ecommerce-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE ecommerce;
```

5. Run the application:
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

### API Documentation

Once the application is running, visit:
- API Docs: `http://localhost:3000/api/docs`
- Health Check: `http://localhost:3000/api/v1/health`

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login user

### Products
- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create product (Admin only)
- `PATCH /api/v1/products/:id` - Update product (Admin only)
- `DELETE /api/v1/products/:id` - Delete product (Admin only)
- `PATCH /api/v1/products/:id/stock` - Update stock (Admin only)

### Health
- `GET /api/v1/health` - Application health check
- `GET /api/v1/health/database` - Database health check

## Project Structure

```
src/
├── common/                 # Shared utilities
│   ├── decorators/        # Custom decorators
│   ├── dto/              # Common DTOs
│   ├── filters/          # Exception filters
│   ├── guards/           # Authorization guards
│   └── interceptors/     # Response interceptors
├── config/               # Configuration files
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── cache.config.ts
├── modules/              # Feature modules
│   ├── auth/            # Authentication module
│   ├── users/           # User management
│   ├── products/        # Product management
│   └── health/          # Health checks
├── shared/              # Shared services
│   ├── constants/       # Application constants
│   └── services/        # Shared services
├── app.module.ts        # Root module
└── main.ts             # Application entry point
```

## Available Scripts

```bash
# Development
npm run start:dev        # Start with hot reload
npm run start:debug      # Start in debug mode

# Production
npm run build           # Build the project
npm run start:prod      # Start production server

# Testing
npm run test            # Run unit tests
npm run test:e2e        # Run end-to-end tests
npm run test:cov        # Run tests with coverage

# Code Quality
npm run lint            # Run ESLint
npm run format          # Format code with Prettier
```

## Environment Variables

See `.env.example` for all available environment variables.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the UNLICENSED License.
