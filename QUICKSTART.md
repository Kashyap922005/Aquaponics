# Quick Start Guide

## Installation Steps

1. **Install dependencies** (run from project root):
   ```bash
   npm run install-all
   ```

2. **Start the application**:
   ```bash
   npm run dev
   ```
   
   This will start both the backend server (port 5000) and frontend (port 3000) simultaneously.

## First Time Setup

### Backend Setup
```bash
cd server
npm install
npm start
```

### Frontend Setup
```bash
cd client
npm install
npm start
```

## Accessing the Application

1. Open browser: `http://localhost:3000`
2. Login with any username/password (demo mode)
3. View the dashboard with real-time sensor data

## Troubleshooting

### Port Already in Use
- Backend: Change PORT in `server/index.js` or set `PORT` environment variable
- Frontend: React will prompt to use a different port automatically

### Dependencies Issues
- Delete `node_modules` folders and `package-lock.json` files
- Run `npm install` again in each directory

### CORS Errors
- Ensure backend is running on port 5000
- Check that `client/package.json` has `"proxy": "http://localhost:5000"`

## Testing the System

1. **Sensor Simulation**: Backend generates new sensor data every 3 seconds
2. **Alerts**: Watch for alerts when values go out of safe range
3. **Controls**: Toggle Water Pump and Aerator to see state changes
4. **Charts**: Historical data updates every 10 seconds

## Demo Credentials

- **Username**: Any value
- **Password**: Any value

The system accepts any credentials for demonstration purposes.
