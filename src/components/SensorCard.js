import React from 'react';
import StatusIndicator from './StatusIndicator';

const SensorCard = ({ title, value, unit, status, icon, threshold }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'border-red-500 bg-red-50';
      case 'warning':
        return 'border-yellow-500 bg-yellow-50';
      default:
        return 'border-green-500 bg-green-50';
    }
  };

  const getValueColor = () => {
    switch (status) {
      case 'critical':
        return 'text-red-700';
      case 'warning':
        return 'text-yellow-700';
      default:
        return 'text-green-700';
    }
  };

  return (
    <div
      className={`border-2 rounded-xl p-6 shadow-md transition-all hover:shadow-lg ${getStatusColor()}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-sm text-gray-600">{unit}</p>
          </div>
        </div>
        <StatusIndicator status={status} />
      </div>

      <div className="mt-4">
        <div className={`text-4xl font-bold ${getValueColor()}`}>
          {value}
          <span className="text-xl ml-1">{unit}</span>
        </div>
        {threshold && (
          <p className="text-xs text-gray-500 mt-2">
            Safe range: {threshold.min} - {threshold.max} {unit}
          </p>
        )}
      </div>
    </div>
  );
};

export default SensorCard;
