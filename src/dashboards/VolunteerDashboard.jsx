import React, { useState } from 'react';
import { Package, Check, Clock, Award, MapPin } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const VolunteerDashboard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, from: 'Restaurant ABC', to: 'Green Haven NGO', distance: '5.2 km', foodType: 'Cooked Meals', status: 'available' },
    { id: 2, from: 'Hotel XYZ', to: 'Food for All', distance: '3.8 km', foodType: 'Vegetables', status: 'available' },
  ]);

  const handleAccept = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'accepted' } : t));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Package} title="Available Tasks" value="8" color="emerald" />
        <StatCard icon={Check} title="Completed" value="34" color="green" />
        <StatCard icon={Clock} title="Active" value="2" color="blue" />
        <StatCard icon={Award} title="Points Earned" value="680" color="yellow" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900">Available Delivery Tasks</h2>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks.map(task => (
          <Card key={task.id}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="info">{task.foodType}</Badge>
                  <Badge variant="default">{task.distance}</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">Pickup</p>
                      <p className="text-sm text-gray-600">{task.from}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900">Delivery</p>
                      <p className="text-sm text-gray-600">{task.to}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {task.status === 'available' ? (
                  <>
                    <Button onClick={() => handleAccept(task.id)} variant="success" size="sm">
                      Accept
                    </Button>
                    <Button variant="secondary" size="sm">
                      Reject
                    </Button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <Badge variant="success">Accepted</Badge>
                    <div className="flex gap-2">
                      <Button size="sm" variant="primary">Picked Up</Button>
                      <Button size="sm" variant="success">Delivered</Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Map Placeholder */}
      <Card title="Delivery Route">
        <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">Map view placeholder</p>
            <p className="text-sm text-gray-500">Integration with Google Maps / Mapbox</p>
          </div>
        </div>
      </Card>

      {/* Recent Deliveries */}
      <Card title="Recent Deliveries">
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Fresh Vegetables - 20 kg</p>
                  <p className="text-sm text-gray-600">Hotel XYZ → Food for All</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-600">+20 pts</p>
                <p className="text-xs text-gray-500">Jan {i}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default VolunteerDashboard;