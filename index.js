/**
 * Aquaponics IoT Backend Server
 * 
 * This server simulates IoT sensors and provides REST APIs for:
 * - Sensor data retrieval (live and historical)
 * - Actuator control (water pump, aerator)
 * - Alert generation based on threshold violations
 * - User authentication
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data storage
let sensorHistory = [];
let actuatorStates = {
  waterPump: false,
  aerator: false
};

// Sensor safe ranges (critical for aquaponics health)
const SENSOR_THRESHOLDS = {
  temperature: { min: 22, max: 30, criticalMin: 18, criticalMax: 35 },
  pH: { min: 6.5, max: 7.5, criticalMin: 6.0, criticalMax: 8.0 },
  dissolvedOxygen: { min: 5, max: 12, criticalMin: 3, criticalMax: 15 },
  waterLevel: { min: 70, max: 100, criticalMin: 50, criticalMax: 100 }
};

/**
 * Generate realistic sensor values with some variation
 * Values fluctuate within safe ranges but occasionally go out of range
 */
function generateSensorData() {
  const now = new Date();
  
  // Simulate realistic variations
  const baseTemp = 26;
  const tempVariation = (Math.random() - 0.5) * 6; // ±3°C variation
  let temperature = baseTemp + tempVariation;
  
  // Occasionally simulate problems (10% chance)
  if (Math.random() < 0.1) {
    temperature = temperature > baseTemp ? temperature + 5 : temperature - 5;
  }
  
  const basePH = 7.0;
  const pHVariation = (Math.random() - 0.5) * 1.2; // ±0.6 variation
  let pH = basePH + pHVariation;
  
  if (Math.random() < 0.1) {
    pH = pH > basePH ? pH + 1.5 : pH - 1.5;
  }
  
  const baseDO = 7;
  const DOVariation = (Math.random() - 0.5) * 4; // ±2 mg/L variation
  let dissolvedOxygen = baseDO + DOVariation;
  
  if (Math.random() < 0.1) {
    dissolvedOxygen = Math.max(2, dissolvedOxygen - 3);
  }
  
  const baseLevel = 85;
  const levelVariation = (Math.random() - 0.5) * 20; // ±10% variation
  let waterLevel = baseLevel + levelVariation;
  
  if (Math.random() < 0.1) {
    waterLevel = Math.max(40, waterLevel - 20);
  }
  
  // Ensure values stay within realistic bounds
  temperature = Math.max(15, Math.min(40, temperature));
  pH = Math.max(5.5, Math.min(8.5, pH));
  dissolvedOxygen = Math.max(1, Math.min(15, dissolvedOxygen));
  waterLevel = Math.max(30, Math.min(100, waterLevel));
  
  return {
    timestamp: now.toISOString(),
    temperature: Math.round(temperature * 10) / 10,
    pH: Math.round(pH * 10) / 10,
    dissolvedOxygen: Math.round(dissolvedOxygen * 10) / 10,
    waterLevel: Math.round(waterLevel)
  };
}

/**
 * Evaluate sensor status based on thresholds
 * Returns: 'normal', 'warning', or 'critical'
 */
function evaluateStatus(sensorType, value) {
  const threshold = SENSOR_THRESHOLDS[sensorType];
  if (!threshold) return 'normal';
  
  if (value <= threshold.criticalMin || value >= threshold.criticalMax) {
    return 'critical';
  } else if (value < threshold.min || value > threshold.max) {
    return 'warning';
  }
  return 'normal';
}

/**
 * Generate alerts for out-of-range values
 */
function generateAlerts(sensorData) {
  const alerts = [];
  
  const tempStatus = evaluateStatus('temperature', sensorData.temperature);
  if (tempStatus !== 'normal') {
    alerts.push({
      id: `temp-${Date.now()}`,
      type: 'temperature',
      severity: tempStatus,
      message: `Temperature is ${tempStatus === 'critical' ? 'critically' : ''} ${sensorData.temperature < SENSOR_THRESHOLDS.temperature.min ? 'low' : 'high'} at ${sensorData.temperature}°C`,
      suggestion: tempStatus === 'critical' 
        ? 'Immediate action required: Check heating/cooling system'
        : 'Monitor closely and adjust temperature control',
      timestamp: sensorData.timestamp
    });
  }
  
  const pHStatus = evaluateStatus('pH', sensorData.pH);
  if (pHStatus !== 'normal') {
    alerts.push({
      id: `ph-${Date.now()}`,
      type: 'pH',
      severity: pHStatus,
      message: `pH level is ${pHStatus === 'critical' ? 'critically' : ''} ${sensorData.pH < SENSOR_THRESHOLDS.pH.min ? 'low' : 'high'} at ${sensorData.pH}`,
      suggestion: pHStatus === 'critical'
        ? 'Immediate action: Add pH buffer or adjust water chemistry'
        : 'Monitor and adjust pH gradually',
      timestamp: sensorData.timestamp
    });
  }
  
  const doStatus = evaluateStatus('dissolvedOxygen', sensorData.dissolvedOxygen);
  if (doStatus !== 'normal') {
    alerts.push({
      id: `do-${Date.now()}`,
      type: 'dissolvedOxygen',
      severity: doStatus,
      message: `Dissolved Oxygen is ${doStatus === 'critical' ? 'critically' : ''} low at ${sensorData.dissolvedOxygen} mg/L`,
      suggestion: doStatus === 'critical'
        ? 'Immediate action: Increase aeration or check aerator'
        : 'Increase aeration to improve oxygen levels',
      timestamp: sensorData.timestamp
    });
  }
  
  const levelStatus = evaluateStatus('waterLevel', sensorData.waterLevel);
  if (levelStatus !== 'normal') {
    alerts.push({
      id: `level-${Date.now()}`,
      type: 'waterLevel',
      severity: levelStatus,
      message: `Water level is ${levelStatus === 'critical' ? 'critically' : ''} low at ${sensorData.waterLevel}%`,
      suggestion: levelStatus === 'critical'
        ? 'Immediate action: Check for leaks and refill system'
        : 'Monitor water level and top up if needed',
      timestamp: sensorData.timestamp
    });
  }
  
  return alerts;
}

// Generate initial sensor data
let currentSensorData = generateSensorData();

// Simulate sensor updates every 3 seconds
setInterval(() => {
  currentSensorData = generateSensorData();
  const alerts = generateAlerts(currentSensorData);
  
  // Store in history (keep last 100 readings)
  sensorHistory.push({
    ...currentSensorData,
    alerts: alerts.length > 0 ? alerts : undefined
  });
  
  if (sensorHistory.length > 100) {
    sensorHistory.shift();
  }
}, 3000);

// ==================== API ENDPOINTS ====================

/**
 * POST /api/login
 * Simple authentication endpoint
 */
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple authentication (for demo purposes)
  if (username && password) {
    res.json({
      success: true,
      token: 'demo-token-12345',
      user: {
        username: username,
        name: 'System Administrator'
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

/**
 * GET /api/sensors/live
 * Get current sensor readings with status evaluation
 */
app.get('/api/sensors/live', (req, res) => {
  const sensorDataWithStatus = {
    ...currentSensorData,
    status: {
      temperature: evaluateStatus('temperature', currentSensorData.temperature),
      pH: evaluateStatus('pH', currentSensorData.pH),
      dissolvedOxygen: evaluateStatus('dissolvedOxygen', currentSensorData.dissolvedOxygen),
      waterLevel: evaluateStatus('waterLevel', currentSensorData.waterLevel)
    },
    thresholds: SENSOR_THRESHOLDS
  };
  
  res.json(sensorDataWithStatus);
});

/**
 * GET /api/sensors/history
 * Get historical sensor data for charts
 */
app.get('/api/sensors/history', (req, res) => {
  const limit = parseInt(req.query.limit) || 50;
  const recentHistory = sensorHistory.slice(-limit);
  
  res.json(recentHistory);
});

/**
 * GET /api/alerts
 * Get current active alerts
 */
app.get('/api/alerts', (req, res) => {
  const alerts = generateAlerts(currentSensorData);
  res.json(alerts);
});

/**
 * GET /api/controls/status
 * Get current actuator states
 */
app.get('/api/controls/status', (req, res) => {
  res.json(actuatorStates);
});

/**
 * POST /api/controls/update
 * Update actuator state (water pump or aerator)
 */
app.post('/api/controls/update', (req, res) => {
  const { actuator, state } = req.body;
  
  if (actuator === 'waterPump' || actuator === 'aerator') {
    actuatorStates[actuator] = state === true || state === 'true';
    
    res.json({
      success: true,
      actuator: actuator,
      state: actuatorStates[actuator],
      message: `${actuator === 'waterPump' ? 'Water Pump' : 'Aerator'} turned ${actuatorStates[actuator] ? 'ON' : 'OFF'}`
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Invalid actuator name'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Aquaponics IoT Backend Server running on port ${PORT}`);
  console.log(`📊 Sensor simulation started - generating data every 3 seconds`);
});
