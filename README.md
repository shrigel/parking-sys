# Parking REST API

REST API sederhana untuk sistem pemesanan parkir yang dibangun menggunakan **Node.js**, **Express.js**, **Sequelize**, **MySQL**, dan **JWT Authentication**.

---

## Tech Stack

- Node.js
- Express.js
- Sequelize ORM
- MySQL / MariaDB
- JSON Web Token (JWT)
- bcrypt
- dotenv

---

## Project Structure

```
├── config
│   └── database.js
├── controller
│   ├── ParkController.js
│   └── UserController.js
├── database
│   └── parking.sql
├── middleware
│   └── Authenticate.js
├── model
│   ├── Park.js
│   └── User.js
├── routes
│   └── route.js
├── app.js
├── package.json
└── README.md
```

---

# Features

## Authentication

- Register
- Login
- JWT Authentication
- Get Current User

## User Management

- Create User
- Get All Users
- Get User Detail
- Update User
- Delete User

## Parking Management

- Create Parking Order
- View Own Parking Orders
- Update Parking Order
- Cancel Parking Order

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/shrigel/parking-sys
```

Masuk ke folder project

```bash
cd parking
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Import Database

Import file

```
database/parking.sql
```

ke MySQL atau MariaDB.

---

## 4. Buat File `.env`

Buat file `.env` pada root project.

Contoh:

```env
PORT=3000

DB_HOST=localhost
DB_NAME=parking
DB_USER=root
DB_PASS=
DB_DIALECT=mysql

JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
```

---

## 5. Jalankan Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Server akan berjalan di

```
http://localhost:3000
```

---

# Database Schema

## users

| Column | Type |
|---------|------|
| id | int |
| username | varchar |
| email | varchar |
| password | varchar |

---

## parks

| Column | Type |
|---------|------|
| id | int |
| user_id | int |
| duration | int |
| total | int |
| plate_no | varchar |

Relationship

```
User (1)
   |
   | id
   |
Park (Many)
```

---

# Authentication

Endpoint yang membutuhkan login menggunakan JWT.

Tambahkan header:

```
Authorization: <access_token>
```

Contoh:

```
Authorization: eyJhbGciOiJIUzI1NiIs...
```

---

# API Endpoints

## Authentication

### Register

**POST**

```
/user/register
```

Body

```json
{
    "username": "john",
    "email": "john@mail.com",
    "password": "123456"
}
```

Response

```json
{
    "accessToken": "JWT_TOKEN"
}
```

---

### Login

**POST**

```
/login
```

Body

```json
{
    "username": "john",
    "password": "123456"
}
```

Username dapat diisi menggunakan **username** ataupun **email**.

Response

```json
{
    "accessToken": "JWT_TOKEN"
}
```

---

### Get Current User

**GET**

```
/user/me
```

Header

```
Authorization: JWT_TOKEN
```

---

# User API

## Create User

**POST**

```
/user
```

Body

```json
{
    "username": "john",
    "email": "john@mail.com",
    "password": "123456"
}
```

---

## Get All Users

**GET**

```
/user
```

---

## Get User Detail

**GET**

```
/user/:id
```

---

## Update User

**PUT**

```
/user/:id
```

Body

```json
{
    "username": "john_new",
    "email": "john_new@mail.com",
    "password": "newpassword"
}
```

Semua field bersifat opsional.

---

## Delete User

**DELETE**

```
/user/:id
```

---

# Parking API

Semua endpoint berikut membutuhkan JWT Authentication.

---

## Create Parking Order

**POST**

```
/parking
```

Body

```json
{
    "duration": 4,
    "plate_no": "BE1234AA"
}
```

Harga parkir dihitung otomatis.

```
Total = duration × 3000
```

---

## Get My Parking Orders

**GET**

```
/parking
```

Response akan menampilkan seluruh data parkir milik user yang sedang login.

---

## Update Parking Order

**PUT**

```
/parking/:id
```

Body

```json
{
    "duration": 6,
    "plate_no": "BE9876ZZ"
}
```

Total akan dihitung ulang secara otomatis.

---

## Cancel Parking Order

**DELETE**

```
/parking/:id
```

Menghapus data parkir milik user yang sedang login.

---

# HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |

---

# Business Rules

- Email harus unik.
- Password disimpan dalam bentuk hash menggunakan **bcrypt**.
- Login dapat menggunakan **username** ataupun **email**.
- JWT digunakan untuk autentikasi endpoint tertentu.
- User hanya dapat melihat data parkir miliknya sendiri.
- User hanya dapat mengubah data parkir miliknya sendiri.
- User hanya dapat menghapus data parkir miliknya sendiri.
- Total biaya parkir dihitung otomatis menggunakan rumus:

```
total = duration × 3000
```

---

# Scripts

Menjalankan server development

```bash
npm run dev
```

Menjalankan server production

```bash
npm start
```

---

# Dependencies

- express
- sequelize
- mysql2
- bcrypt
- jsonwebtoken
- dotenv
- body-parser

---

# Author

Parking REST API dibuat sebagai pembelajaran implementasi:

- Express.js
- Sequelize ORM
- JWT Authentication
- RESTful API
- MySQL Database