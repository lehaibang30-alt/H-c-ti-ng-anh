import React, { useState, useEffect } from 'react';
import { Notification } from '../types';

interface NotificationProps {
  notifications: Notification[];
}

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true); // Trigger enter animation
    const timer = setTimeout(() => {
      setVisible(false); // Trigger exit animation
    }, 2500); // Start fade out before removal
    return () => clearTimeout(timer);
  }, []);

  const typeClasses = {
    success: 'bg-green-500 text-white',
    info: 'bg-blue-500 text-white',
    error: 'bg-red-500 text-white',
  };

  const iconClasses = {
    success: 'fa-check-circle',
    info: 'fa-info-circle',
    error: 'fa-exclamation-triangle',
  };

  return (
    <div
      className={`flex items-center p-3 rounded-lg shadow-xl transition-all duration-300 transform ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'
      } ${typeClasses[notification.type]}`}
    >
      <i className={`fas ${iconClasses[notification.type]} mr-3 text-lg`}></i>
      <span className="font-semibold">{notification.message}</span>
    </div>
  );
};

const NotificationContainer: React.FC<NotificationProps> = ({ notifications }) => {
  return (
    <div className="fixed top-5 right-5 z-50 space-y-2">
      {notifications.map(notification => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
};

export default NotificationContainer;
