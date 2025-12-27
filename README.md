# GearGuard: The Ultimate Maintenance Tracker

A modern, responsive web application for tracking and managing maintenance work orders, built with Node.js, Express, React, and Firebase.

## Features

- 🔐 **Firebase Authentication**: Secure authentication system with multiple options
  - Email/password authentication with Firebase
  - Google Sign-In integration (fast, optimized)
  - Password requirements: uppercase, lowercase, special character, >8 characters
  - Specific error messages: "Account not exist" and "Invalid Password"
  - Forget Password functionality
  - Optimized authentication flow for fast sign-up/login

- 💾 **Dual Storage System**: Reliable data persistence
  - **Primary**: Fast local API (Express.js) for immediate saves
  - **Backup**: Cloud Firestore database for data redundancy
  - Background sync ensures no data loss
  - Optimized save operations for fast user experience

- 📊 **Dashboard**: Comprehensive dashboard with navigation tabs and summary cards
  - Critical Equipment card (red) - shows at-risk machines
  - Technician Load card (blue) - workforce utilization percentage
  - Open Requests card (green) - pending and overdue requests
  - Table view with Subjects, Employee, Technician, Category, Stage, Company

- 🔧 **Maintenance Requests**: Full maintenance request management
  - Create requests for Equipment or Work Centers
  - Stage tracking: New Request > In Progress > Repaired > Scrap
  - Priority levels (1-3)
  - Internal maintenance panel with team, technician, scheduled date
  - Notes and Instructions tabs
  - Worksheet functionality for detailed tracking

- 🖥️ **Equipment Management**: Complete equipment lifecycle
  - Equipment list with search functionality
  - Equipment form with all details (name, category, employee, serial number, etc.)
  - Maintenance button to view all requests for specific equipment

- 🏭 **Work Centers**: Advanced work center management
  - Code, Tag, Alternative Work Centers
  - Cost per hour, Capacity Time Efficiency, OEE Target

- 👥 **Teams**: Team member creation and management

- 📁 **Equipment Categories**: Define equipment categories with responsible person

- 📅 **Maintenance Calendar**: Weekly calendar view for scheduled requests

- 📈 **Reporting**: Maintenance reports for tracking processes

- 🔧 **Component Categories**: Define and manage component categories

- 📋 **Activity Tracking**: Track activities for each work order

- 📱 **Responsive Design**: Modern, elegant UI that works on all devices

- 🎨 **Professional UI**: Beautiful color scheme with Tailwind CSS and navigation tabs

- ⚡ **Performance Optimized**: 
  - Fast save operations (API-first approach)
  - Background Firestore sync (non-blocking)
  - Optimized Google Sign-In flow
  - Smart server startup sequencing

## Tech Stack

### Frontend
- **React.js** (v18.2.0) - UI framework
- **React Router** (v6.20.0) - Client-side routing
- **Tailwind CSS** (v3.3.6) - Styling framework
- **React Icons** (v4.12.0) - Icon library
- **Axios** (v1.6.2) - HTTP client
- **Firebase** (v12.7.0) - Authentication and Firestore database

### Backend
- **Node.js** - Runtime environment
- **Express.js** (v4.18.2) - Web framework
- **Firebase Admin SDK** (v12.7.0) - Server-side Firebase integration
- **bcryptjs** (v2.4.3) - Password hashing
- **jsonwebtoken** (v9.0.2) - JWT tokens
- **UUID** (v9.0.1) - Unique ID generation

### Development Tools
- **Concurrently** (v8.2.0) - Run multiple commands
- **Nodemon** (v3.0.1) - Auto-restart server
- **wait-on** - Wait for server to be ready

### Storage
- **Firebase Firestore** - Cloud NoSQL database (primary data persistence)
- **Express API** - Local in-memory storage (fast operations, development use)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase project setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Geargaurd
```

### 2. Install Dependencies

Install dependencies for both server and client:

```bash
npm run install-all
```

Or install separately:

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
```

### 3. Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password provider
   - Enable Google Sign-In provider
3. Create a Firestore database:
   - Go to Firestore Database
   - Create database in production mode (or test mode for development)
   - Set up security rules as needed
4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Copy the Firebase configuration

### 4. Configure Firebase

Update `client/src/firebase/config.js` with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
```

### 5. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
```

### 6. Run the Application

Run both server and client concurrently (recommended):

```bash
npm run dev
```

This will:
1. Start the Express server on port 5000
2. Wait for the server to be ready
3. Start the React development server on port 3000

Or run separately:

```bash
# Terminal 1 - Start server
npm run server

# Terminal 2 - Start client
npm run client
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Project Structure

```
GearGuard/
├── server/
│   ├── routes/
│   │   ├── auth.js
│   │   ├── workorders.js
│   │   ├── maintenance.js
│   │   ├── components.js
│   │   ├── workcenters.js
│   │   ├── equipment.js
│   │   ├── equipmentCategories.js
│   │   ├── teams.js
│   │   └── activities.js
│   ├── firebase/
│   │   └── admin.js
│   └── index.js
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js
│   │   │   └── NavTabs.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── firebase/
│   │   │   ├── config.js
│   │   │   └── database.js
│   │   ├── services/
│   │   │   └── firestoreService.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── SignUp.js
│   │   │   ├── Dashboard.js
│   │   │   ├── MaintenanceRequests.js
│   │   │   ├── EquipmentList.js
│   │   │   ├── EquipmentForm.js
│   │   │   ├── WorkOrders.js
│   │   │   ├── WorkOrderForm.js
│   │   │   ├── WorkCenters.js
│   │   │   ├── Teams.js
│   │   │   ├── EquipmentCategories.js
│   │   │   ├── ComponentCategories.js
│   │   │   ├── MaintenanceCalendar.js
│   │   │   └── Reporting.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Usage

1. **Sign Up**: 
   - Create a new account with email/password
   - Or use Google Sign-In for quick access
   - Password validation: uppercase, lowercase, special char, >8 chars

2. **Login**: 
   - Sign in with email/password or Google
   - Specific error messages for failed attempts
   - Remember me functionality

3. **Dashboard**: 
   - View summary cards (Critical Equipment, Technician Load, Open Requests)
   - Navigate using tabs: Maintenance, Dashboard, Maintenance Calendar, Equipment, Reporting, Teams
   - Search and view maintenance requests table

4. **Maintenance Requests**: 
   - Create new requests for Equipment or Work Centers
   - Track stages: New Request > In Progress > Repaired > Scrap
   - Set priority, assign teams and technicians
   - Add notes and instructions
   - Fast save operations with automatic background sync

5. **Equipment**: 
   - View equipment list with search
   - Create/edit equipment with all details
   - Click Maintenance button to view all requests for that equipment

6. **Work Centers**: Manage work centers with Code, Tag, OEE Target, Capacity Time Efficiency

7. **Teams**: Create and manage maintenance teams

8. **Equipment Categories**: Define equipment categories

9. **Maintenance Calendar**: View scheduled requests in weekly calendar

10. **Reporting**: Generate maintenance reports

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user (Legacy - Firebase Auth is primary)
- `POST /api/auth/login` - Login user (Legacy - Firebase Auth is primary)

### Work Orders
- `GET /api/workorders` - Get all work orders
- `GET /api/workorders/:id` - Get single work order
- `POST /api/workorders` - Create work order
- `PUT /api/workorders/:id` - Update work order
- `DELETE /api/workorders/:id` - Delete work order

### Components
- `GET /api/components` - Get all component categories
- `POST /api/components` - Create component category
- `PUT /api/components/:id` - Update component category
- `DELETE /api/components/:id` - Delete component category

### Work Centers
- `GET /api/workcenters` - Get all work centers
- `POST /api/workcenters` - Create work center
- `PUT /api/workcenters/:id` - Update work center
- `DELETE /api/workcenters/:id` - Delete work center

### Maintenance Requests
- `GET /api/maintenance` - Get all maintenance requests
- `GET /api/maintenance/:id` - Get single maintenance request
- `POST /api/maintenance` - Create maintenance request
- `PUT /api/maintenance/:id` - Update maintenance request
- `DELETE /api/maintenance/:id` - Delete maintenance request

### Equipment
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment/:id` - Get single equipment
- `POST /api/equipment` - Create equipment
- `PUT /api/equipment/:id` - Update equipment
- `DELETE /api/equipment/:id` - Delete equipment

### Equipment Categories
- `GET /api/equipment-categories` - Get all equipment categories
- `POST /api/equipment-categories` - Create equipment category
- `PUT /api/equipment-categories/:id` - Update equipment category
- `DELETE /api/equipment-categories/:id` - Delete equipment category

### Teams
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Activities
- `GET /api/activities/workorder/:workOrderId` - Get activities for work order
- `POST /api/activities` - Create activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

## Data Storage Architecture

### Dual Storage System

The application uses a dual-storage approach for optimal performance and reliability:

1. **Primary Storage (Fast)**: Express API with in-memory storage
   - Used for immediate save operations
   - Provides fast user feedback
   - Local server, minimal latency

2. **Backup Storage (Persistent)**: Firebase Firestore
   - Cloud-based NoSQL database
   - Automatic background sync
   - Data redundancy and persistence
   - No blocking operations

### Save Flow

1. Data is saved to API first (fast, immediate feedback)
2. User sees immediate response (navigation/UI update)
3. Firestore sync happens in background (non-blocking)
4. If Firestore sync fails, data is still saved in API

## Performance Optimizations

- **Fast Save Operations**: API-first approach ensures immediate user feedback
- **Background Sync**: Firestore operations don't block the UI
- **Optimized Authentication**: Google Sign-In flow optimized for speed
- **Smart Startup**: Server starts before client to prevent connection errors
- **Non-blocking Operations**: Critical path operations are prioritized

## Development

### Current Storage

- **Development**: In-memory storage (Express API) + Firebase Firestore (cloud backup)
- **Production Ready**: Firebase Firestore is production-ready and scalable

### Building for Production

```bash
# Build React app
npm run build

# The build folder will be in client/build
# Serve it with your Node.js server or deploy to hosting service
```

## Firebase Security Rules (Recommended)

For development, you may want to use test mode. For production, implement proper security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Add more specific rules for other collections as needed
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## License

ISC

## Author

GearGuard Development Team

## Version

1.0.0 - Prototype
