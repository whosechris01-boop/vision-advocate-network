# Vision Advocate Network

## Overview
The Vision Advocate Network is a fully functional, responsive web application designed to connect advocates and provide resources for vision-related issues. This project consists of a Next.js frontend, a Node.js/Express backend, and a PostgreSQL database managed with Prisma ORM.

## Project Structure
```
vision-advocate-network
├── apps
│   ├── web                # Frontend application
│   └── api                # Backend application
├── prisma                 # Prisma schema
├── .env.example           # Example environment variables
├── docker-compose.yml     # Docker configuration
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- PostgreSQL
- Docker (optional, for containerized setup)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/vision-advocate-network.git
   cd vision-advocate-network
   ```

2. Install dependencies for the frontend:
   ```
   cd apps/web
   npm install
   ```

3. Install dependencies for the backend:
   ```
   cd ../api
   npm install
   ```

### Configuration

1. Copy the `.env.example` to `.env` and fill in the required environment variables:
   ```
   cp .env.example .env
   ```

2. Set up the PostgreSQL database and update the connection string in the `.env` file.

### Running the Application

#### Frontend
To run the frontend application:
```
cd apps/web
npm run dev
```
The application will be available at `http://localhost:3000`.

#### Backend
To run the backend application:
```
cd apps/api
npm run dev
```
The API will be available at `http://localhost:5000`.

### Docker Setup
To run the application using Docker, execute:
```
docker-compose up
```

### Deployment
- **Frontend**: Deploy the frontend on Vercel.
- **Backend**: Deploy the backend on Railway or Render.

## Features
- User registration and authentication
- Event management
- Resource sharing for vision advocacy
- Responsive design for mobile and desktop

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.