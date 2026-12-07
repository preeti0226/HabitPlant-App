# HabitPlant 🌱 – 21-Day Habit Journey & Virtual Plant Tracker

> **HabitPlant** is an advanced full-stack **React + Spring Boot** web application where users grow a virtual plant by completing 21 successful days of positive habits.

---

## ✨ Key Features

* **🌱 21-Day Continuation Logic**:
  * Progress is measured by **21 successful days**, not consecutive days.
  * Missed days do **NOT** reset your challenge or kill your plant!
* **📅 Real Monthly Color-Block Calendar**:
  * Visual month view with status indicators:
    * 🟩 **Completed**: Checked-in successful day
    * 🟥 **Missed**: Missed past day (journey continues!)
    * 🟨 **Today**: Ready to complete & water
    * ⬜ **Future**: Locked
* **🪴 5-Stage Plant Growth Evolution**:
  * Watch your habit seed evolve through 5 milestones:
    1. 🌰 **Seed** (0–20%)
    2. 🌱 **Sprout** (21–40%)
    3. 🌿 **Young Plant** (41–60%)
    4. 🌸 **Blooming Flower** (61–80%)
    5. 🌳 **21-Day Master Tree** (81–100%)
* **🧸 Cute Character Profile Avatars**:
  * Choose your favorite avatar badge: `🐻 🐰 🐱 🐼 🦊 🐨 🌷 🌱` with instant live preview.
* **💭 Daily Mood Tracking & 7-Day Graphs**:
  * Record your daily wellbeing (`🌞 Very Good`, `🌤️ Good`, `☁️ Okay`, `🌧️ Low`, `🌙 Difficult`).
  * Interactive 7-day bar charts for **Mood History** and **Habits Completed**.
* **✨ Daily Inspiring Quotes**:
  * Rotating habit motivation with a `✨ New Quote` button.
* **🌙 Dark & Light Mode**:
  * Global React Context theme switcher (`ThemeContext`) with CSS variables and glassmorphism.
* **🏆 Milestone Badges & Achievements**:
  * Unlockable badges for consistency and completed challenges.

---

## 🛠️ Technology Stack

* **Frontend**: **React 18**, **Vite**, **React Router v6**, React Context API (`AuthContext`, `ThemeContext`), Custom Hooks, Modern CSS3 (Glassmorphism & CSS Variables), Fetch API
* **Backend**: **Java 21**, **Spring Boot 3.2** (Spring Web, Spring Data JPA, **Spring Security + BCrypt + JWT**, SPA Route Forwarding)
* **Database**: **H2 Database** (`dev` profile) & **PostgreSQL** (`prod` profile via Spring Profiles)
* **DevOps & Testing**: **Docker** (multi-stage build), **GitHub Actions CI**, **JUnit 5 + Mockito**, **Maven** + **`frontend-maven-plugin`**

---

## 🚀 How to Run Locally

### Prerequisites
* Java JDK 17 or higher (Java 21 recommended)
* Maven 3.8+ (Maven automatically installs Node.js/npm locally for the React build via `frontend-maven-plugin`)

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/habitplant.git
cd habitplant
```

### Step 2: Build & Run Full-Stack App (React + Spring Boot)
```bash
mvn clean spring-boot:run
```
Visit **[http://localhost:8080](http://localhost:8080)** in your browser!

### Step 3: Run Backend Tests
```bash
mvn test
```

### Deploy 24/7 with Docker (Render / Railway / Koyeb)
1. Push this repository to GitHub.
2. Create a new **Web Service** on Render or Railway connected to your repo (it automatically detects the `Dockerfile`).
3. Set environment variables for production PostgreSQL:
   - `SPRING_PROFILES_ACTIVE=prod`
   - `DATABASE_URL=jdbc:postgresql://<host>:5432/<dbname>`
   - `DB_USERNAME=<username>`
   - `DB_PASSWORD=<password>`
   - `JWT_SECRET=<your-long-random-32+-char-secret>`

### Optional: Run React Dev Server Separately (Hot Module Replacement)
In one terminal, start the Spring Boot backend:
```bash
mvn spring-boot:run
```
In a second terminal, start the Vite React dev server (proxies `/users`, `/habits`, `/moods` to `http://localhost:8080`):
```bash
cd frontend
npm install
npm run dev
```
Visit **[http://localhost:5173](http://localhost:5173)** for instant React HMR during development.

---

## 📂 Project Structure

```text
habitplant/
├── pom.xml                                   # Maven + frontend-maven-plugin (builds React into static/)
├── start_habitplant.bat                      # 1-Click Background Launcher
├── stop_habitplant.bat                       # 1-Click Server Stopper
├── README.md                                 # Project Documentation
├── frontend/                                 # React (Vite) Frontend Application
│   ├── package.json                          # React 18, React Router v6, Vite
│   ├── vite.config.js                        # Dev Proxy & Spring Boot static build output
│   ├── index.html                            # SPA Root Entry
│   ├── public/images/                        # SVG Plant Growth Illustrations
│   └── src/
│       ├── App.jsx                           # BrowserRouter, Protected Routes & Legacy Redirects
│       ├── main.jsx                          # React Root Mount
│       ├── api/
│       │   └── client.js                     # Centralized REST API Client
│       ├── context/
│       │   ├── AuthContext.jsx               # Global Auth State & Session Persistence
│       │   └── ThemeContext.jsx              # Global Dark/Light Theme State
│       ├── utils/
│       │   └── habitUtils.js                 # Streak Calculation, Plant Stages, Quotes & Helpers
│       ├── components/
│       │   ├── Navbar.jsx                    # Navigation, Theme Toggle & User Controls
│       │   ├── ProtectedRoute.jsx            # Route Guard for Authenticated Users
│       │   ├── GardenHero.jsx                # Greeting & Quote Generator
│       │   ├── InsightsBanner.jsx            # Personalized Habit Insights
│       │   ├── MoodTracker.jsx               # Daily Mood Check-in Widget
│       │   ├── StatsGrid.jsx                 # 5-Card Overview Metrics
│       │   ├── HabitCard.jsx                 # Habit Card with Plant Evolution & Progress Bar
│       │   ├── MonthlyCalendar.jsx           # Pure Color-Block Monthly Calendar
│       │   ├── AddHabitModal.jsx             # Plant New Habit Modal
│       │   ├── EditHabitModal.jsx            # Edit Habit Modal
│       │   ├── ProfileModal.jsx              # Avatar Picker & 7-Day Mood/Habits Charts
│       │   ├── AchievementsModal.jsx         # Milestone Badges Modal
│       │   └── Toast.jsx                     # Toast Notification Banner
│       └── pages/
│           ├── LandingPage.jsx               # Public Hero Page (/)
│           ├── LoginPage.jsx                 # Sign-In Page (/login)
│           ├── RegisterPage.jsx              # Registration Page (/register)
│           └── DashboardPage.jsx             # Main Habit Garden Dashboard (/dashboard)
└── src/
    └── main/
        ├── java/com/habitforge/habitforge/
        │   ├── HabitforgeApplication.java    # Spring Boot Entrypoint & UTF-8 Filter
        │   ├── config/CorsConfig.java        # CORS Configuration
        │   ├── controller/                   # REST Controllers + SpaController
        │   ├── entity/                       # JPA Entities (User, Habit, HabitLog, Mood)
        │   ├── repository/                   # Spring Data JPA Repositories
        │   └── service/                      # Business Logic Services
        └── resources/
            ├── application.properties        # Server & H2 Database Configuration
            └── static/                       # Compiled Vite + React Production Bundle
```

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
