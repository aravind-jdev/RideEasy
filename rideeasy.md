# 🚀 RideEasy

A unified urban mobility app for Chennai that helps users plan smarter journeys across multiple transport modes with a single QR-based ticket.

---

# 🧠 Project Overview

RideEasy enables users to:

- Discover optimal routes
- Compare travel options (time, cost, crowd)
- View complete journey breakdowns
- Use a single QR ticket for multi-transport journeys

> “Not just booking tickets, but helping users make smarter travel decisions.”

---

# ⚙️ Tech Stack

## 📱 Frontend
- React Native (Expo)
- React Navigation
- react-native-maps (optional)

## ⚙️ Backend
- Node.js
- Express.js

## 📦 Data (Current)
- JSON (Mock data)

## 🧠 Future Integration
- Google Maps API / Mapbox
- MongoDB / PostgreSQL
- Real-time transport APIs

---

# 🧩 Core Features (MVP)

### 🚀 Smart Route Suggestions
- Fastest
- Cheapest
- Least Crowded

### 📊 Crowd Indicator
- 🟢 Low
- 🟡 Medium
- 🔴 High

### 🧭 Multi-Transport Journey View
- Walk → Metro → Bus → Auto
- Timeline-based UI

---

# 🎟️ Ticketing System

- QR-based E-Ticket
- Unique Ticket ID (e.g., RE123456)
- Time-based validity (e.g., 90 mins)
- Covers entire journey

> One Journey = One Unified Ticket

---

# 🔄 User Flow

1. Enter source & destination
2. View route options
3. Select route
4. View journey breakdown
5. Confirm booking
6. Generate QR ticket
7. Validate (simulate scan)
8. Complete journey

---

# 🔌 API Endpoints

### POST `/routes`
Returns route options

### GET `/journey/:routeId`
Returns journey breakdown

### POST `/ticket/create`
Generates ticket + QR

### POST `/ticket/validate`
Validates ticket

---

# 🔄 Data Flow

Home → /routes → Route Selection → /journey → Journey View → /ticket/create → QR Ticket → /ticket/validate → Success

---

# 🧪 Mock Data (Current Phase)

- Uses static JSON files
- Predefined routes
- Time-based crowd logic

```json
{
  "routeId": "R1",
  "time": 30,
  "cost": 50,
  "crowd": "High"
}
```

---

# 🚀 Scaling to Real Data

## Principle
Do not change API structure — only change data source

## Upgrade Path

```
Mock JSON → External APIs + Database
```

## Routing

- Use Google Maps Directions API
- Do NOT build routing algorithms from scratch

## Route Scoring

```
score = time + (crowdWeight × crowdLevel) + costWeight × cost
```

---

# 🧠 Backend Design

```
/routes
   ├── getMockRoutes()
   ├── getRealRoutes()
```

```js
const routes = USE_MOCK ? getMockRoutes() : getRealRoutes();
```

---

# ▶️ Getting Started

## 1. Clone Repo
```
git clone <your-repo-url>
cd RideEasy
```

## 2. Backend Setup
```
cd backend
npm install
npm run dev
```

## 3. Frontend Setup
```
cd frontend
npm install
npx expo start
```

---

# 🎯 Key Design Decisions

- Unified ticket system
- QR-based validation
- Time-based validity
- Multi-modal journey support
- Scalable API design

---

# 🧠 Final Thought

RideEasy is built as a scalable system that starts simple with mock data but is designed to evolve into a real-world transport platform.

> “A smart mobility platform that simplifies urban commuting through intelligent route selection and unified ticketing.”

