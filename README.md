# Enhancing Aquaponics with IoT

A complete capstone-level web application for IoT-enabled aquaponics monitoring and control system. This project demonstrates real-time sensor monitoring, data visualization, automated alerts, and remote actuator control.

## 🎯 Project Overview

Traditional aquaponics systems rely on manual monitoring, which can lead to poor water quality, fish stress, reduced plant growth, and delayed response to system failures. This IoT-enabled system provides:

- **Continuous Monitoring**: Real-time tracking of critical parameters
- **Automated Alerts**: Immediate notifications when values exceed safe ranges
- **Data Visualization**: Historical charts and trends
- **Remote Control**: Manual control of system actuators
- **Web Dashboard**: User-friendly interface for monitoring and management

## 🏗️ System Architecture

### Architecture Layers

1. **IoT Layer (Simulated)**
   - Sensors: Temperature, pH, Dissolved Oxygen, Water Level
   - Actuators: Water Pump, Aerator
   - Data generated at fixed intervals (every 3 seconds)

2. **Backend Layer**
   - Node.js + Express
   - REST APIs for sensor data and control
   - Threshold validation and alert generation
   - In-memory data storage

3. **Frontend Layer**
   - React with functional components and hooks
   - Tailwind CSS for styling
   - Recharts for data visualization
   - Context API for state management

### Data Flow

```
Sensor → Backend API → Frontend Dashboard → User → Control Command → Backend → Actuator
```

## 📊 Sensor Specifications

| Sensor | Safe Range | Critical Range | Importance |
|--------|------------|----------------|------------|
| **Temperature** | 22-30°C | <18°C or >35°C | Affects fish metabolism and plant growth |
| **pH Level** | 6.5-7.5 | <6.0 or >8.0 | Critical for nutrient availability |
| **Dissolved Oxygen** | >5 mg/L | <3 mg/L | Essential for fish survival |
| **Water Level** | >70% | <50% | Prevents equipment damage |

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

2. **Install all dependencies** (root, server, and client):
   ```bash
   npm run install-all
   ```

   Or install manually:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

### Running the Application

**Option 1: Run both server and client concurrently**
```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
cd server
npm start
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

The backend server will run on `http://localhost:5000`
The frontend will run on `http://localhost:3000`

### Accessing the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You will be redirected to the login page
3. Use any username and password to login (demo mode)
4. Access the dashboard to view real-time sensor data

## 📁 Project Structure

```
aquaponics-iot-system/
├── server/
│   ├── index.js              # Backend server with APIs and sensor simulation
│   └── package.json
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── SensorCard.js
│   │   │   ├── SensorChart.js
│   │   │   ├── ControlToggle.js
│   │   │   ├── AlertNotification.js
│   │   │   ├── StatusIndicator.js
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/            # Page components
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   └── HowItWorks.js
│   │   ├── context/          # React Context for auth
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/login` - User login

### Sensor Data
- `GET /api/sensors/live` - Get current sensor readings with status
- `GET /api/sensors/history?limit=50` - Get historical sensor data

### Alerts
- `GET /api/alerts` - Get current active alerts

### Controls
- `GET /api/controls/status` - Get actuator states
- `POST /api/controls/update` - Update actuator state
  ```json
  {
    "actuator": "waterPump" | "aerator",
    "state": true | false
  }
  ```

### Health Check
- `GET /api/health` - Server health status

## 🎨 Features

### Dashboard
- **Real-time Sensor Cards**: Display current values with color-coded status indicators
- **Historical Charts**: Line charts showing sensor trends over time
- **Alert System**: Visual notifications for out-of-range values
- **Control Panel**: Toggle switches for water pump and aerator
- **Auto-refresh**: Data updates every 3 seconds

### How It Works Page
- Comprehensive explanation of system architecture
- Detailed sensor importance and ranges
- Data flow documentation
- Benefits over traditional systems
- Technical implementation notes

## 🔧 Configuration

### Sensor Thresholds

Thresholds can be modified in `server/index.js`:

```javascript
const SENSOR_THRESHOLDS = {
  temperature: { min: 22, max: 30, criticalMin: 18, criticalMax: 35 },
  pH: { min: 6.5, max: 7.5, criticalMin: 6.0, criticalMax: 8.0 },
  // ... etc
};
```

### Update Intervals

- Sensor data generation: 3 seconds (in `server/index.js`)
- Frontend polling: 3 seconds (in `client/src/pages/Dashboard.js`)
- History updates: 10 seconds

## 🧪 Testing

The system includes simulated sensor data that:
- Generates realistic values within normal ranges
- Occasionally simulates problems (10% chance)
- Automatically evaluates thresholds and generates alerts
- Stores historical data for chart visualization

## 📚 Academic Explanation

This project demonstrates:

1. **IoT Integration**: Simulated sensor data collection and processing
2. **RESTful API Design**: Clean separation between frontend and backend
3. **Real-time Data Visualization**: Live updates and historical trends
4. **Threshold-based Alerting**: Automated detection of system anomalies
5. **Remote Control**: Web-based actuator control
6. **Modern Web Technologies**: React, Node.js, Express, Tailwind CSS

### Why This Matters

- **Prevents System Failures**: Early detection of problems before they cause damage
- **Improves Efficiency**: Automated monitoring reduces manual labor
- **Enables Scalability**: Can monitor multiple systems from one dashboard
- **Data-Driven Decisions**: Historical data helps optimize system parameters
- **Remote Management**: Monitor and control systems from anywhere

## 🔮 Future Enhancements

- Database integration (MongoDB/PostgreSQL) for persistent storage
- User authentication with JWT tokens
- Mobile app integration
- SMS/Email alert notifications
- Automated actuator control based on thresholds
- Machine learning for predictive maintenance
- Multi-system support with system grouping
- Export data to CSV/PDF reports

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- CORS
- Body-parser

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Recharts
- Axios

### Development Tools
- Concurrently (for running multiple processes)

## 📝 License

MIT License - Feel free to use this project for educational purposes.

## 👨‍💻 Author

Built as a capstone project demonstrating IoT integration in aquaponics systems.

---

**Note**: This is a demonstration system with simulated sensors. In a production environment, sensors would connect to microcontrollers (Arduino/ESP32) that communicate with the backend server via WiFi or cellular networks. Actuators would be controlled via relays connected to GPIO pins.
