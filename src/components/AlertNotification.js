import React from 'react';

const AlertNotification = ({ alert }) => {
  const getSeverityStyles = () => {
    switch (alert.severity) {
      case 'critical':
        return {
          bg: 'bg-red-50',
          border: 'border-red-500',
          text: 'text-red-800',
          icon: '🔴',
        };
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-500',
          text: 'text-yellow-800',
          icon: '⚠️',
        };
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-500',
          text: 'text-blue-800',
          icon: 'ℹ️',
        };
    }
  };

  const styles = getSeverityStyles();

  return (
    <div
      className={`${styles.bg} ${styles.border} border-l-4 rounded-lg p-4 shadow-md mb-3 animate-slide-in`}
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 text-2xl mr-3">{styles.icon}</div>
        <div className="flex-1">
          <div className={`font-semibold ${styles.text} mb-1`}>
            {alert.message}
          </div>
          <div className={`text-sm ${styles.text} opacity-80 mb-2`}>
            {alert.suggestion}
          </div>
          <div className="text-xs text-gray-500">
            {new Date(alert.timestamp).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertNotification;
