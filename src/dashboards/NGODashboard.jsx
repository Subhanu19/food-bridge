import React, { useState } from 'react';
import { Package, Check, Users, TrendingUp, MapPin, Clock } from 'lucide-react';
import { mockDonations } from '../data/mockData';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const NGODashboard = () => {
  const [donations, setDonations] = useState(mockDonations);
  const [filter, setFilter] = useState('all');

  const handleRequest = (id) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'reserved' } : d));
  };

  const filteredDonations = filter === 'all' ? donations : donations.filter(d => d.urgency === filter);

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Package} title="Available" value="12" color="emerald" />
        <StatCard icon={Check} title="Reserved" value="8" color="blue" />
        <StatCard icon={TrendingUp} title="Received" value="45" color="green" />
        <StatCard icon={Users} title="Beneficiaries" value="2,340" color="purple" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Available Donations</h2>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'high' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('high')}
          >
            Urgent
          </Button>
          <Button
            variant={filter === 'medium' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('medium')}
          >
            Medium
          </Button>
        </div>
      </div>

      {/* Donations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDonations.map(donation => (
          <Card key={donation.id}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">{donation.foodType}</h3>
                <p className="text-sm text-gray-600">{donation.donor}</p>
              </div>
              <Badge variant={donation.urgency === 'high' ? 'danger' : donation.urgency === 'medium' ? 'warning' : 'success'}>
                {donation.urgency}
              </Badge>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Package className="w-4 h-4" />
                <span>{donation.quantity}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Clock className="w-4 h-4" />
                <span>Expires in {donation.expiry}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4" />
                <span>{donation.location}</span>
              </div>
            </div>

            {donation.status === 'available' ? (
              <Button onClick={() => handleRequest(donation.id)} className="w-full">
                Request Donation
              </Button>
            ) : (
              <Badge variant="info" className="w-full text-center">Reserved</Badge>
            )}
          </Card>
        ))}
      </div>

      {/* Delivery Tracking */}
      <Card title="Recent Reservations">
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900">Cooked Meals - 50 servings</p>
                <p className="text-sm text-gray-600">Restaurant ABC • Downtown</p>
              </div>
              <div className="text-right">
                <Badge variant="warning">In Transit</Badge>
                <p className="text-xs text-gray-500 mt-1">ETA: 30 mins</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default NGODashboard;