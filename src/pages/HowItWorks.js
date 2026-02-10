import React from 'react';
import Navbar from '../components/Navbar';

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How the Aquaponics IoT System Works
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Understanding the architecture and benefits of IoT-enabled aquaponics monitoring
          </p>

          {/* System Architecture */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              System Architecture
            </h2>
            <div className="bg-gray-50 rounded-lg p-6 mb-4">
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">IoT Layer (Sensors)</h3>
                    <p className="text-gray-600">
                      Physical sensors continuously measure water temperature, pH levels, dissolved oxygen, and water level. 
                      In a real implementation, these sensors would be connected to microcontrollers (like Arduino or ESP32) 
                      that transmit data wirelessly to the backend server.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Backend Layer (Server)</h3>
                    <p className="text-gray-600">
                      The Node.js/Express server receives sensor data, validates it against safe thresholds, 
                      stores historical data, and generates alerts when values go out of range. It also handles 
                      actuator control commands from the frontend.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Frontend Layer (Dashboard)</h3>
                    <p className="text-gray-600">
                      The React web application displays real-time sensor readings, historical charts, 
                      system alerts, and provides controls for actuators. Users can monitor the system 
                      remotely and take immediate action when needed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sensor Explanations */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Why Each Sensor Matters
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Temperature Sensor
                </h3>
                <p className="text-gray-600 mb-2">
                  <strong>Safe Range:</strong> 22-30°C
                </p>
                <p className="text-gray-600">
                  Temperature directly affects fish metabolism, plant growth, and bacterial activity in the biofilter. 
                  Too cold slows biological processes; too hot reduces oxygen solubility and stresses fish. 
                  Maintaining optimal temperature ensures efficient nutrient cycling and healthy fish.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  pH Sensor
                </h3>
                <p className="text-gray-600 mb-2">
                  <strong>Safe Range:</strong> 6.5-7.5
                </p>
                <p className="text-gray-600">
                  pH affects nutrient availability for plants and fish health. Most aquaponic systems operate best 
                  in a slightly acidic to neutral range. Low pH can harm fish gills, while high pH can cause 
                  nutrient lockout in plants. Continuous monitoring allows for timely adjustments.
                </p>
              </div>

              <div className="border-l-4 border-cyan-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Dissolved Oxygen Sensor
                </h3>
                <p className="text-gray-600 mb-2">
                  <strong>Safe Range:</strong> &gt; 5 mg/L
                </p>
                <p className="text-gray-600">
                  Fish require adequate oxygen to survive. Low dissolved oxygen causes stress, reduced growth, 
                  and can lead to fish mortality. Plants also benefit from well-oxygenated water. The aerator 
                  can be automatically or manually activated when levels drop below safe thresholds.
                </p>
              </div>

              <div className="border-l-4 border-indigo-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Water Level Sensor
                </h3>
                <p className="text-gray-600 mb-2">
                  <strong>Safe Range:</strong> &gt; 70%
                </p>
                <p className="text-gray-600">
                  Maintaining proper water level ensures pumps operate correctly and prevents system damage. 
                  Low water levels can indicate leaks or excessive evaporation. Early detection prevents 
                  equipment failure and protects fish and plants.
                </p>
              </div>
            </div>
          </section>

          {/* Data Flow */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Data Flow and Control
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6">
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>Sensor → Backend:</strong> Sensors send readings every 3 seconds to the backend API endpoint.
                </p>
                <p>
                  <strong>Backend Processing:</strong> Server evaluates each value against predefined thresholds, 
                  stores historical data, and generates alerts if values are out of range.
                </p>
                <p>
                  <strong>Backend → Frontend:</strong> Dashboard polls the API every 3 seconds to display 
                  real-time sensor values and alerts.
                </p>
                <p>
                  <strong>User Control:</strong> When a user toggles an actuator (pump or aerator), the frontend 
                  sends a POST request to the backend, which updates the actuator state. In a real system, 
                  this would trigger a relay to control physical hardware.
                </p>
                <p>
                  <strong>Actuator Response:</strong> The backend confirms the state change, and the frontend 
                  updates the UI to reflect the new status.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Benefits Over Traditional Aquaponics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                <h3 className="font-semibold text-green-800 mb-2">⚡ Real-Time Monitoring</h3>
                <p className="text-gray-700">
                  Continuous monitoring eliminates the need for manual checks multiple times per day. 
                  Issues are detected immediately, not hours or days later.
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">📊 Data-Driven Decisions</h3>
                <p className="text-gray-700">
                  Historical data and trends help identify patterns, optimize system parameters, 
                  and predict potential problems before they occur.
                </p>
              </div>

              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <h3 className="font-semibold text-yellow-800 mb-2">🚨 Early Warning System</h3>
                <p className="text-gray-700">
                  Automated alerts notify users immediately when parameters go out of safe range, 
                  allowing for rapid response to prevent system failure or fish mortality.
                </p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                <h3 className="font-semibold text-purple-800 mb-2">🌐 Remote Access</h3>
                <p className="text-gray-700">
                  Monitor and control the system from anywhere via web browser, enabling 
                  management of multiple systems or remote locations.
                </p>
              </div>
            </div>
          </section>

          {/* Technical Implementation */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Technical Implementation Notes
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-3">Hardware Integration (Real System)</h3>
              <p className="text-gray-700 mb-4">
                In a production system, sensors would connect to microcontrollers via analog or digital interfaces. 
                Actuators (pumps, aerators) would be controlled via relays connected to GPIO pins. 
                The microcontroller would communicate with the backend server via WiFi or cellular connection.
              </p>
              
              <h3 className="font-semibold text-gray-800 mb-3">Scalability</h3>
              <p className="text-gray-700 mb-4">
                This architecture can scale to monitor multiple aquaponics systems simultaneously. 
                Each system would have a unique identifier, and the backend would handle data from 
                multiple sources, allowing centralized management.
              </p>

              <h3 className="font-semibold text-gray-800 mb-3">Future Enhancements</h3>
              <p className="text-gray-700">
                Potential additions include: automated actuator control based on sensor thresholds, 
                machine learning for predictive maintenance, mobile app integration, SMS/email alerts, 
                and integration with weather APIs for outdoor systems.
              </p>
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-primary-50 rounded-lg p-6 border border-primary-200">
            <h2 className="text-2xl font-semibold text-primary-900 mb-3">
              Conclusion
            </h2>
            <p className="text-primary-800">
              This IoT-enabled aquaponics system represents a significant advancement over traditional 
              manual monitoring methods. By providing real-time data, automated alerts, and remote control 
              capabilities, it enables more efficient, reliable, and scalable aquaponics operations. 
              The system demonstrates how modern web technologies can be applied to solve real-world 
              agricultural challenges, making sustainable food production more accessible and manageable.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
