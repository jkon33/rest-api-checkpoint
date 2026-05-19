# REST API with MongoDB, Express & Mongoose

A complete RESTful API built with Node.js, Express, and MongoDB Atlas that performs full CRUD (Create, Read, Update, Delete) operations on a user database.

## 🚀 Features

- ✅ **Complete CRUD Operations** - Create, Read, Update, and Delete users
- ✅ **MongoDB Atlas Integration** - Cloud database for 24/7 availability
- ✅ **Data Validation** - Automatic validation using Mongoose schemas
- ✅ **Error Handling** - Comprehensive error responses for invalid requests
- ✅ **RESTful Architecture** - Follows REST API best practices
- ✅ **Environment Configuration** - Secure configuration with dotenv
- ✅ **Request Logging** - Automatic logging of all API requests
- ✅ **Postman Ready** - Easy to test with Postman or any API client

## 📋 API Endpoints

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| GET | `/api/users` | Get all users | 200 OK |
| GET | `/api/users/:id` | Get user by ID | 200 OK |
| POST | `/api/users` | Create new user | 201 Created |
| PUT | `/api/users/:id` | Update user by ID | 200 OK |
| DELETE | `/api/users/:id` | Delete user by ID | 200 OK |
| GET | `/` | API information | 200 OK |

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web framework for Node.js |
| **MongoDB Atlas** | Cloud database service |
| **Mongoose** | MongoDB ODM for data modeling |
| **dotenv** | Environment variable management |
| **nodemon** | Development auto-restart tool |

## 📁 Project Structure
rest-api-checkpoint/
│
├── config/
│ └── .env # Environment variables
├── models/
│ └── User.js # User schema and model
├── node_modules/ # Dependencies
├── .gitignore # Git ignore file
├── package.json # NPM dependencies
├── package-lock.json # Locked dependencies
├── server.js # Main application file
└── README.md # Documentation




## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** (free tier) - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Postman** (for testing) - [Download](https://www.postman.com/downloads/)
- **Git** (optional, for version control)

## 🚀 Installation Guide

### Step 1: Clone or Create Project

```bash
# Create project directory
mkdir rest-api-checkpoint
cd rest-api-checkpoint

# Initialize npm project
npm init -y