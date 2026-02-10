import React from 'react';

const StatusIndicator = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'critical':
        return {
          color: 'bg-red-500',
          text: 'Critical',
          textColor: 'text-red-700',
        };
      case 'warning':
        return {
          color: 'bg-yellow-500',
          text: 'Warning',
          textColor: 'text-yellow-700',
        };
      default:
        return {
          color: 'bg-green-500',
          text: 'Normal',
          textColor: 'text-green-700',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-3 h-3 rounded-full ${config.color} animate-pulse`}></div>
      <span className={`text-xs font-semibold ${config.textColor}`}>
        {config.text}
      </span>
    </div>
  );
};

export default StatusIndicator;
