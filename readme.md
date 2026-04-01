# 🚀 RideEasy – Project Documentation

---

# 🧠 1. Project Overview

RideEasy is a **unified urban mobility application** designed for Chennai that helps users:

- Discover optimal travel routes
- Compare routes based on time, cost, and crowd
- View complete journey breakdowns
- Generate a single **QR-based ticket** for multi-transport journeys

---

## 🎯 Core Idea

> “Not just booking tickets, but helping users make smarter travel decisions.”

---

# ⚙️ 2. Tech Stack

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
- Database (MongoDB / PostgreSQL)
- Real-time transport APIs

---

# 🧩 3. Core MVP Features

## 1. Smart Route Suggestions

- Provides 3 route types:
  - 🚀 Fastest
  - 💸 Cheapest
  - 😌 Least Crowded

## 2. Crowd Indicator

- Displays crowd level:
  - 🟢 Low
  - 🟡 Medium
  - 🔴 High

## 3. Multi-Transport Journey View

- Shows full journey:
  - Walk → Metro → Bus → Auto

- Timeline-based UI

---

# 🎟️ 4. Ticketing System

## ✅ Type: QR-Based E-Ticket

### Features:

- Unique Ticket ID (e.g., RE123456)
- QR Code for validation
- Time-based validity (e.g., 90 mins)
- Covers entire journey (multi-transport)

---

## 💡 Concept:

> One Journey = One Unified Ticket

---

# 🔄 5. Full User Flow

1. **Home Screen**
   - User enters source & destination

2. **Route Results**
   - Displays 3 route options

3. **Journey Breakdown**
   - Timeline view of steps

4. **Booking Confirmation**
   - Shows summary + cost

5. **Ticket Generation**
   - QR ticket created

6. **Validation**
   - Simulated scan

7. **Journey Completion**
   - Trip ends

---

# 🔌 6. API Structure

## 1. `/routes`

### Input:

- source, destination

### Output:

- List of route options

---

## 2. `/journey/:routeId`

### Output:

- Step-by-step journey breakdown

---

## 3. `/ticket/create`

### Output:

- Ticket ID
- QR data
- Validity

---

## 4. `/ticket/validate`

### Output:

- Ticket status (VALID / INVALID)

---

# 🔄 7. Data Flow

Home → `/routes` → Route Selection
→ `/journey` → Journey View
→ `/ticket/create` → QR Ticket
→ `/ticket/validate` → Success

---

# 🧪 8. Mock Data Implementation (Current Phase)

## 📦 Data Source:

- Static JSON files

## 💡 How it works:

- Routes are predefined
- Crowd is time-based or fixed
- No real APIs involved

---

## Example:

```json
{
  "routeId": "R1",
  "time": 30,
  "cost": 50,
  "crowd": "High"
}
```

---

## 🎯 Goal:

> Build a fully working system without real-world complexity

---

# 🚀 9. Scaling to Real Data (Future Phase)

## 🔥 Key Principle:

> Do NOT change API structure — only change data source

---

## 🔄 Upgrade Path:

### Current:

```
API → Mock JSON
```

### Future:

```
API → External APIs + Database
```

---

## 🧠 Routing Logic (Future)

### ❌ Not Required:

- Building algorithms like Dijkstra or A\*

### ✅ Use:

- Google Maps Directions API

---

## ⚙️ Your Role:

- Take API results
- Apply ranking logic

---

## 🎯 Route Scoring Logic:

```
score = time + (crowdWeight × crowdLevel) + costWeight × cost
```

---

## 📊 Classification:

- Fastest → lowest time
- Cheapest → lowest cost
- Least crowded → lowest crowd score

---

# 🧠 10. Scalable Backend Design

## Structure:

```
/routes
   ├── getMockRoutes()
   ├── getRealRoutes()
```

---

## Switching Logic:

```js
const routes = USE_MOCK ? getMockRoutes() : getRealRoutes();
```

---

## 🎯 Benefit:

- No need to rebuild APIs
- Easy transition to real-world system

---

# 🎯 11. Key Design Decisions

- Unified ticket instead of separate tickets
- QR-based validation
- Time-based ticket validity
- Multi-modal journey support
- Data-source independent API design

---

# 🧠 12. Conclusion

RideEasy is designed as a **scalable transport intelligence system** that starts with mock data but can evolve into a real-world solution.

---

## 🔥 Final Concept:

> “A smart mobility platform that simplifies urban commuting through intelligent route selection and unified ticketing.”

---

---

# 🧠 🏗️ OVERALL ARCHITECTURE (simple & smart)

```
📱 React Native App
        ↓
⚙️ Node.js Backend (Express)
        ↓
📦 Mock Data / JSON (or DB later)
```

👉 Rule:
Frontend = brain for UI
Backend = brain for logic

---

# 🔌 CORE APIs (your entire backend = just these)

We keep it tight. 4 endpoints. That’s it.

---

## 1️⃣ 🚀 `/routes` → Get Route Options

### 📥 Request:

```json
{
  "source": "Anna Nagar",
  "destination": "T Nagar"
}
```

### ⚙️ Backend Logic:

- Fetch mock routes
- Apply scoring:
  - time
  - cost
  - crowd

### 📤 Response:

```json
{
  "routes": [
    {
      "id": "R1",
      "type": "fastest",
      "time": 30,
      "cost": 60,
      "crowd": "High"
    },
    {
      "id": "R2",
      "type": "cheapest",
      "time": 45,
      "cost": 30,
      "crowd": "Medium"
    }
  ]
}
```

---

## 2️⃣ 🧭 `/journey/:routeId` → Full Breakdown

### 📥 Request:

```
GET /journey/R1
```

### 📤 Response:

```json
{
  "routeId": "R1",
  "steps": [
    {
      "mode": "Walk",
      "duration": 5
    },
    {
      "mode": "Metro",
      "line": "Blue Line",
      "duration": 15
    },
    {
      "mode": "Bus",
      "route": "21G",
      "duration": 10
    }
  ],
  "totalTime": 30,
  "totalCost": 60
}
```

---

## 3️⃣ 🎟️ `/ticket/create` → Generate Ticket

### 📥 Request:

```json
{
  "routeId": "R1",
  "userId": "U123"
}
```

### ⚙️ Backend Logic:

- Generate ticket ID
- Add expiry time (e.g. +90 mins)
- Attach journey steps

### 📤 Response:

```json
{
  "ticketId": "RE123456",
  "qrData": "RE123456",
  "validUntil": "2026-03-31T18:30:00",
  "steps": [...]
}
```

👉 `qrData` = what you encode into QR

---

## 4️⃣ 📡 `/ticket/validate` → Simulated Scan

### 📥 Request:

```json
{
  "ticketId": "RE123456"
}
```

### 📤 Response:

```json
{
  "status": "VALID",
  "message": "Access Granted"
}
```

---

# 🔄 DATA FLOW (end-to-end journey)

## 🟢 STEP 1 — User searches

```
Frontend → /routes → Backend → returns options
```

---

## 🟡 STEP 2 — User selects route

```
Frontend → /journey/R1 → Backend → returns steps
```

---

## 🔵 STEP 3 — User confirms booking

```
Frontend → /ticket/create → Backend → returns QR ticket
```

---

## 🔴 STEP 4 — User scans ticket

```
Frontend → /ticket/validate → Backend → returns VALID
```

---

# 🔥 VISUAL FLOW (burn this into your brain)

```
[Home]
   ↓
[/routes]
   ↓
[Route Cards]
   ↓
[/journey]
   ↓
[Timeline View]
   ↓
[/ticket/create]
   ↓
[QR Ticket]
   ↓
[/ticket/validate]
   ↓
[Success Screen]
```

---

# 🧠 DATA DESIGN (keep it simple, don’t suffer)

## 📦 routes.json

```json
[
  {
    "id": "R1",
    "source": "Anna Nagar",
    "destination": "T Nagar",
    "time": 30,
    "cost": 60,
    "crowd": "High"
  }
]
```

---

## 📦 journeys.json

```json
{
  "R1": [
    { "mode": "Walk", "duration": 5 },
    { "mode": "Metro", "line": "Blue", "duration": 15 }
  ]
}
```

---

## 📦 tickets.json (optional)

```json
[
  {
    "ticketId": "RE123456",
    "routeId": "R1",
    "validUntil": "timestamp"
  }
]
```

---

# ⚡ FRONTEND CONNECTION (React Native)

### Example:

```javascript
const getRoutes = async () => {
  const res = await fetch("http://localhost:5000/routes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "Anna Nagar",
      destination: "T Nagar",
    }),
  });

  const data = await res.json();
  return data.routes;
};
```

---

# To run the RideEasy application, follow these two steps:

### 1. Start the Backend

Navigate to the backend directory and start the server:

```bash
cd backend
node server.js
```

(The server will run on http://localhost:5000)

### 2. Start the Frontend

In a new terminal, navigate to the frontend directory and start the Expo dev server:

```bash
cd frontend
npx expo start
```

Once the Expo server is running, you can:

Scan the QR code with the Expo Go app (Android/iOS) to see it on your phone.
Press a for Android emulator or i for iOS simulator.
Press w to run it in the web browser.
