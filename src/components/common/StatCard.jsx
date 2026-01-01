import React from 'react';
import Card from './Card';

const StatCard = ({ icon: Icon, title, value, color = 'emerald' }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`bg-${color}-100 p-4 rounded-full`}>
        <Icon className={`w-8 h-8 text-${color}-600`} />
      </div>
    </div>
  </Card>
);

export default StatCard;