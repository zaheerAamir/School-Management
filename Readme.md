# 📚 School Management API

A simple backend API to manage schools and fetch them based on proximity to a user's location.

---

## 🚀 Features

* Add a new school
* Fetch all schools sorted by distance from user location
* Health check endpoint
* Input validation (latitude & longitude)

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM

---

## 📦 Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/zaheerAamir/School-Management.git
cd school-management
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Setup Environment Variables

Create a `.env` file in the root directory and add:

```
DATABASE_URL="your_database_connection_string"
```

### Example (Render PostgreSQL):

```
DATABASE_URL="postgresql://username:password@host:port/dbname?sslmode=require"
```

---

### 4. Generate Prisma Client

```
npx prisma generate
```

---

### 5. Push schema to database

```
npx prisma db push
```

---

### 6. Start the server

```
npm run start
```

Server will run on:

```
http://localhost:8080
```

---

## 📌 API Endpoints

### 🔹 Health Check

```
GET /healthCheck
```

**Description:**
Checks if the server is running.

---

### 🔹 Add School

```
POST /addSchool
```

**Body:**

```
{
  "name": "ABC School",
  "address": "Some Address",
  "lat": 19.0760,
  "long": 72.8777
}
```

---

### 🔹 List Schools (Sorted by Distance)

```
GET /listSchools?lat=<latitude>&long=<longitude>
```

**Example:**

```
GET /listSchools?lat=19.0760&long=72.8777
```

---

## 🌐 Deployed API

> Replace the below with your deployed URLs

### Base URL:

```
https://school-management-wi8i.onrender.com
```

### Endpoints:

* Health Check:

```
https://school-management-wi8i.onrender.com/healthCheck
```

* Add School:

```
https://school-management-wi8i.onrender.com/addSchool
```

* List Schools:

```
https://school-management-wi8i.onrender.com/listSchools?lat=<lat>&long=<long>
```

---

## 🧠 How It Works

* Schools are stored in PostgreSQL
* When fetching schools:

  * User provides latitude & longitude
  * Distance is calculated using Haversine formula
  * Results are sorted by nearest distance

---

## ⚠️ Validations

* Latitude must be between -90 and 90
* Longitude must be between -180 and 180
* Inputs must be valid numbers

---

## 📄 License

This project is for assignment/demo purposes.

