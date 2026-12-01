# RegisterPro – Full Stack Registration Management System

A full-stack web application built to manage user registrations with a responsive Angular frontend, Node.js and Express.js backend, and MySQL database.

## Project Overview

RegisterPro is designed to simplify registration management through a centralized application. It allows users to create, view, update, and delete registration records with persistent database storage.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 22, TypeScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Database Driver | mysql2 |
| API Testing | Postman |
| Development Tools | Visual Studio Code, Git, GitHub |

## Key Features

- User registration form
- Form validation
- Create new registration records
- View registered users
- Update existing registration details
- Delete registration records
- Registration count dashboard
- MySQL database integration
- REST API integration
- Separate address table with relational database design
- Environment-based database configuration
- API testing using Postman

## Application Architecture

```text
          Angular Frontend
                 |
                 |
          HTTP Requests
                 |
                 v
        Node.js + Express.js
                 |
                 |
           REST APIs
                 |
                 v
            MySQL Database
                 |
                 v
       Persistent Registration Data
```

## Project Structure

```text
FullStackRegistration/
│
├── backend/
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── test-api.http
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   └── app/
│   │       └── services/
│   │           └── registration.ts
│   ├── angular.json
│   └── package.json
│
├── postman/
├── .postman/
├── Registration_API.postman_collection.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/pavan432-ops/RegisterPro.git
```

```bash
cd RegisterPro
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=registration_db
```

Replace the database password with your local MySQL password.

### 3. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE registration_db;
```

Ensure the required database tables are created before starting the application.

### 4. Start Backend Server

```bash
node server.js
```

Backend URL:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start Angular:

```bash
npx ng serve
```

Frontend URL:

```text
http://localhost:4200
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/register` | Retrieve registrations |
| POST | `/api/register` | Create registration |
| PUT | `/api/register/:id` | Update registration |
| DELETE | `/api/register/:id` | Delete registration |

## Database Design

The application uses MySQL for persistent data storage.

Main database tables:

- `registrations` – stores registration information.
- `registration_addresses` – stores address information linked to registrations.

The database uses a relational structure with foreign key relationships and cascading deletion.

## API Testing

Postman is used to test the REST APIs.

The project includes a Postman collection with registration API requests and automated response validation.

## Security

- Database credentials are stored in environment variables.
- `.env` files are excluded through `.gitignore`.
- `.env.example` is provided as a configuration template.
- Dependencies and generated build files are excluded from Git.

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Advanced search and filtering
- Pagination
- Export registration data
- Improved dashboard analytics

## Developer

**Sai Pavan Challa**

- GitHub: https://github.com/pavan432-ops
- LinkedIn: https://www.linkedin.com/in/challa27/
- Portfolio: https://sai-pavan-portfolio.pavansunny432.workers.dev/

---

*RegisterPro – A Full Stack Application demonstrating frontend development, REST API integration, database management, and CRUD operations.*
