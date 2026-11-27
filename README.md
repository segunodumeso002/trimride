# AgriRide — On-Demand Farm Mechanization Platform ("Uber for Tractors")

AgriRide is a two-sided agricultural mechanization marketplace built for Africa. It connects smallholder and commercial farmers with nearby verified tractor operators, combine harvesters, agro-drone sprayers, and farm haulage trucks in real time.

## Project Structure

```
AgriRide/
├── AgriRideBackend/      # Node.js + Express + PostgreSQL + Socket.IO API Server
├── AgriRideFarmer/       # React Native App for Farmers (Book Tractors, Track GPS, PIN Security)
├── AgriRideOperator/     # React Native App for Equipment Owners & Operators (Dispatch Radar, Cluster Routes, Earnings)
└── Release_APKs/         # Standalone Android APK builds
```

## Day-1 Core Mechanization Services
1. **Tractor Ploughing, Harrowing & Ridging** (`ploughing`) — Priced per acre/hectare with soil condition & field photo attachments.
2. **Combine Harvesting & Threshing** (`harvesting`) — On-demand grain, maize, rice, and wheat harvesting with yield protection.
3. **Agro-Drone Spraying & Crop Protection** (`drone_spraying`) — Precision aerial fertilizer and pesticide application.
4. **Farm Haulage & Produce Transport** (`haulage`) — Farm-gate to urban market truck dispatch with live GPS route tracking.

## Key Zero-Cost, High-Impact Features Built In
- **1-Tap Gmail Quick Sign-Up** on opening screen for both Farmers and Equipment Operators.
- **Pan-African Country-Aware GPS Dispatch** (Nigeria, Ghana, Kenya, South Africa, Tanzania, etc.).
- **Acreage & Soil-Type Pricing Calculator** (automatically computes estimated job cost by farm size in acres/hectares).
- **4-Digit Field Verification PIN** (operator enters the farmer's 4-digit PIN upon arriving at the farm gate before starting fieldwork).
- **1-Tap Call & WhatsApp Action Strip** + **In-App Live En-Route Chat**.
- **Farmer Co-Op Loyalty Card ("Harvest Club")** (every 5th mechanization booking unlocks a 15% fleet discount).
- **Google Play Compliant In-App Account Deletion** (`DELETE /api/auth/delete-account`).
- **Live Network Reconnecting Pill** for low-connectivity rural farm environments.
