# MediaRide — On-Demand Media Crews & Studio Gear Marketplace ("Uber for Media")

MediaRide is a two-sided production & studio gear dispatch platform built for Africa's booming creator economy (Afrobeats, Nollywood, Amapiano, skit makers, weddings, and brand shoots). It connects clients, artists, and producers with nearby vetted videographers, drone pilots, event photographers, podcast studios, and sound/lighting engineers in real time.

## Project Structure (True TrimRide 3-Part Architecture)

```
MediaRide/
├── MediaRideBackend/     # Node.js + Express + PostgreSQL + Socket.IO API Server (55 automated tests)
├── MediaRideClient/      # React Native App for Clients, Creators, Musicians & Event Planners
├── MediaRidePro/         # React Native App for Videographers, Drone Pilots, Photographers & Studios
└── Release_APKs/         # Standalone Android APK builds
```

## Day-1 Core Media & Studio Specialties
1. **Music Video Directors & Cinematographers** (`video_director`) — RED Komodo 6K / Sony FX3 cinema crews on demand.
2. **Licensed Aerial Drone Pilots** (`drone_pilot`) — DJI Inspire 3 / Mavic 3 Pro cine aerial operators.
3. **Event & Portrait Photographers** (`photographer`) — Weddings, concerts, corporate events, and fashion lookbooks.
4. **Podcast & Recording Studios** (`podcast_studio`) — Multi-cam 4K video podcast & acoustic recording rooms.
5. **Lighting Gaffers & Sound Engineers** (`lighting_sound`) — Aputure 600d Pro lighting rigs & wireless location sound.

## Key Zero-Cost, High-Impact Features Built In
- **1-Tap Gmail Quick Sign-Up** on the opening screen of both `MediaRideClient` and `MediaRidePro`.
- **Interactive Shoot Duration & Camera Gear Package Calculator** (2-Hr Quick Shoot, 4-Hr Half-Day, 8-Hr Full Production Day, 12-Hr Music Video Lock + optional RED 6K, Sony FX3, DJI Drone, or Podcast Rig bundles + 8% Gear Protection Fee).
- **4-Digit On-Set Check-In PIN** (Creative Pro enters the Client's 4-digit PIN upon arriving on set with gear to activate shoot protection and start the production clock).
- **AI Production Director & Shot-List Studio** (in `MediaRideClient`) & **AI Gear Locker Yield Optimizer** (in `MediaRidePro`).
- **1-Tap Call & WhatsApp Action Strip** + **In-App Live Production Chat**.
- **Creator Loyalty Stamp Card ("VIP Studio Club")** (every 5th production booking unlocks 20% OFF studio/crew fees).
- **Google Play Compliant In-App Account Deletion** (`DELETE /api/auth/delete-account`).
- **Live Network Reconnecting Pill** for on-location shoots.
