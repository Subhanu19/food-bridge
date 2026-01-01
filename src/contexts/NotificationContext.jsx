import React, { createContext, useState } from 'react';
import { mockNotifications } from '../data/mockData';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [showPanel, setShowPanel] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <NotificationContext.Provider value={{ 
      notifications, 
      showPanel, 
      setShowPanel, 
      unreadCount, 
      markAsRead 
    }}>
      {children}
    </NotificationContext.Provider>
  );
};