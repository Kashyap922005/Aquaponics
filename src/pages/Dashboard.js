import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import SensorCard from '../components/SensorCard';
import SensorChart from '../components/SensorChart';
import ControlToggle from '../components/ControlToggle';
import AlertNotification from '../components/AlertNotification';

const Dashboard = () => {
  const [sensorData, setSensorData] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch sensor data
  const fetchSensorData = async () => {
    try {
      const response = await axios.get('/api/sensors/live');
      setSensorData(response.data);
    } catch (error) {
      console.error('Error fetching sensor data:', error);
    }
  };

  // Fetch history data
  const fetchHistoryData = async () => {
    try {
      const response = await axios.get('/api/sensors/history?limit=30');
      setHistoryData(response.data);
    } catch (error) {
      console.error('Error fetching history data:', error);
    }
  };

  // Fetch alerts
  const fetchAlerts = async () => {
    try {
      const response = await axios.get('/api/alerts');
      setAlerts(response.data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  useEffect(() => {
    // Initial load
    const loadData = async () => {
      await Promise.all([fetchSensorData(), fetchHistoryData(), fetchAlerts()]);
      setLoading(false);
    };
    loadData();

    // Update sensor data every 3 seconds
    const sensorInterval = setInterval(() => {
      fetchSensorData();
      fetchAlerts();
    }, 3000);

    // Update history every 10 seconds
    const historyInterval = setInterval(() => {
      fetchHistoryData();
    }, 10000);

    return () => {
      clearInterval(sensorInterval);
      clearInterval(historyInterval);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-lg text-gray-600">Loading sensor data...</div>
        </div>
      </div>
    );
  }

  if (!sensorData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-lg text-red-600">Error loading sensor data</div>
        </div>
      </div>
    );
  }

  const sensorIcons = {
    temperature: (
      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      </svg>
    ),
    pH: (
      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    dissolvedOxygen: (
      <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="9" cy="12" r="4" strokeWidth={2} />
        <circle cx="15" cy="12" r="4" strokeWidth={2} />
      </svg>
    ),
    waterLevel: (
      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z" />
      </svg>
    ),
  };

  const controlIcons = {
    waterPump: (
      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    aerator: (
      <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            System Overview
          </h1>
          <p className="text-gray-600">
            Real-time monitoring of aquaponics system parameters
          </p>
        </div>

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Active Alerts ({alerts.length})
            </h2>
            <div className="bg-white rounded-xl shadow-md p-6">
              {alerts.map((alert) => (
                <AlertNotification key={alert.id} alert={alert} />
              ))}
            </div>
          </div>
        )}

        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SensorCard
            title="Temperature"
            value={sensorData.temperature}
            unit="°C"
            status={sensorData.status.temperature}
            icon={sensorIcons.temperature}
            threshold={sensorData.thresholds.temperature}
          />
          <SensorCard
            title="pH Level"
            value={sensorData.pH}
            unit="pH"
            status={sensorData.status.pH}
            icon={sensorIcons.pH}
            threshold={sensorData.thresholds.pH}
          />
          <SensorCard
            title="Dissolved O₂"
            value={sensorData.dissolvedOxygen}
            unit="mg/L"
            status={sensorData.status.dissolvedOxygen}
            icon={sensorIcons.dissolvedOxygen}
            threshold={sensorData.thresholds.dissolvedOxygen}
          />
          <SensorCard
            title="Water Level"
            value={sensorData.waterLevel}
            unit="%"
            status={sensorData.status.waterLevel}
            icon={sensorIcons.waterLevel}
            threshold={sensorData.thresholds.waterLevel}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SensorChart
            data={historyData}
            sensorType="temperature"
            color="#3b82f6"
          />
          <SensorChart
            data={historyData}
            sensorType="pH"
            color="#a855f7"
          />
          <SensorChart
            data={historyData}
            sensorType="dissolvedOxygen"
            color="#06b6d4"
          />
          <SensorChart
            data={historyData}
            sensorType="waterLevel"
            color="#0ea5e9"
          />
        </div>

        {/* Control Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            System Controls
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ControlToggle
              actuator="waterPump"
              label="Water Pump"
              description="Controls water circulation in the system"
              icon={controlIcons.waterPump}
            />
            <ControlToggle
              actuator="aerator"
              label="Aerator"
              description="Increases dissolved oxygen levels"
              icon={controlIcons.aerator}
            />
          </div>
        </div>

        {/* System Status Footer */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                System Status
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Last updated: {new Date(sensorData.timestamp).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-green-600">
                System Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
