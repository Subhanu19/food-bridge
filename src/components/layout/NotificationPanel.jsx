import React, { useContext } from 'react';
import { NotificationContext } from '../../contexts/NotificationContext';

const NotificationPanel = () => {
  const { notifications, showPanel, markAsRead } = useContext(NotificationContext);

  if (!showPanel) return null;

  return (
    <div className="absolute right-0 top-16 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Notifications</h3>
      </div>
      <div className="divide-y divide-gray-100">
        {notifications.map(notif => (
          <div
            key={notif.id}
            onClick={() => markAsRead(notif.id)}
            className={`p-4 hover:bg-gray-50 cursor-pointer transition ${!notif.read ? 'bg-blue-50' : ''}`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-2 ${notif.type === 'urgent' ? 'bg-red-500' : notif.type === 'success' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{notif.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPanel;