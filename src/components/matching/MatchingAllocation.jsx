import React from 'react';
import { Users, User } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

const MatchingAllocation = () => {
  const matches = [
    {
      donation: { id: 1, foodType: 'Cooked Meals', quantity: '50 servings', donor: 'Restaurant ABC' },
      suggestedNGOs: [
        { name: 'Green Haven NGO', distance: '2.5 km', capacity: 'High', score: 95 },
        { name: 'Food for All', distance: '4.2 km', capacity: 'Medium', score: 88 },
      ],
      suggestedVolunteers: [
        { name: 'John Doe', distance: '1.2 km', rating: 4.8, trips: 45 },
        { name: 'Jane Smith', distance: '2.0 km', rating: 4.9, trips: 62 },
      ],
      priority: 'urgent'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Smart Matching & Allocation</h2>

      {matches.map((match, i) => (
        <Card key={i}>
          <div className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{match.donation.foodType}</h3>
                <p className="text-sm text-gray-600">{match.donation.donor} • {match.donation.quantity}</p>
              </div>
              <Badge variant={match.priority === 'urgent' ? 'danger' : 'warning'}>
                {match.priority}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Suggested NGOs */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Suggested NGOs
              </h4>
              <div className="space-y-3">
                {match.suggestedNGOs.map((ngo, j) => (
                  <div key={j} className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-gray-900">{ngo.name}</p>
                      <span className="text-sm font-semibold text-blue-600">{ngo.score}% match</span>
                    </div>
                    <div className="flex gap-4 text-xs text-gray-600">
                      <span>📍 {ngo.distance}</span>
                      <span>📦 {ngo.capacity} capacity</span>
                    </div>
                    <Button size="sm" variant="primary" className="mt-2 w-full">
                      Allocate to NGO
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Volunteers */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <User className="w-5 h-5 text-purple-600" />
                Suggested Volunteers
              </h4>
              <div className="space-y-3">
                {match.suggestedVolunteers.map((vol, j) => (
                  <div key={j} className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-medium text-gray-900">{vol.name}</p>
                      <span className="text-sm font-semibold text-purple-600">⭐ {vol.rating}</span>
                    </div>
                    <div className="flex gap-4 text-xs text-gray-600">
                      <span>📍 {vol.distance}</span>
                      <span>🚚 {vol.trips} trips</span>
                    </div>
                    <Button size="sm" variant="primary" className="mt-2 w-full">
                      Assign Volunteer
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}

      {/* Auto-matching Settings */}
      <Card title="Auto-Matching Settings">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Enable Auto-Matching</p>
              <p className="text-sm text-gray-600">Automatically match donations with nearby NGOs</p>
            </div>
            <div className="w-12 h-6 bg-emerald-600 rounded-full relative cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Priority Alerts</p>
              <p className="text-sm text-gray-600">Send urgent notifications for expiring food</p>
            </div>
            <div className="w-12 h-6 bg-emerald-600 rounded-full relative cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MatchingAllocation;