import React, { useState } from 'react';
import axios from 'axios';

const ControlToggle = ({ actuator, label, description, icon }) => {
  const [isOn, setIsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch initial state
  React.useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await axios.get('/api/controls/status');
        setIsOn(response.data[actuator]);
      } catch (error) {
        console.error('Error fetching actuator status:', error);
      }
    };
    fetchStatus();

    // Poll for status updates every 2 seconds
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, [actuator]);

  const handleToggle = async () => {
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/controls/update', {
        actuator,
        state: !isOn,
      });

      if (response.data.success) {
        setIsOn(response.data.state);
        setMessage(response.data.message);
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Error updating control. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border-2 border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-lg ${isOn ? 'bg-green-100' : 'bg-gray-100'}`}>
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{label}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>

        <div className="flex flex-col items-end space-y-2">
          <button
            onClick={handleToggle}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              isOn ? 'bg-green-500' : 'bg-gray-300'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isOn ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-xs font-semibold ${isOn ? 'text-green-600' : 'text-gray-500'}`}>
            {isOn ? 'ON' : 'OFF'}
          </span>
        </div>
      </div>

      {message && (
        <div className={`mt-4 text-sm px-4 py-2 rounded-lg ${
          message.includes('ON') ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default ControlToggle;
