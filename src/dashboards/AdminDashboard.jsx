import React, { useState } from 'react';
import { Package, Users, Check, TrendingUp, BarChart3 } from 'lucide-react';
import { mockUsers } from '../data/mockData';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const AdminDashboard = () => {
  const [users, setUsers] = useState(mockUsers);
  const [activeTab, setActiveTab] = useState('pending');

  const handleApprove = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'approved' } : u));
  };

  const handleReject = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'rejected' } : u));
  };

  const filteredUsers = users.filter(u => activeTab === 'all' ? true : u.status === activeTab);

  return (
    <div className="p-6 space-y-6">
      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Package} title="Total Donations" value="156" color="emerald" />
        <StatCard icon={Users} title="Active Users" value="89" color="blue" />
        <StatCard icon={Check} title="Deliveries" value="142" color="green" />
        <StatCard icon={TrendingUp} title="Meals Served" value="8,450" color="purple" />
      </div>

      {/* CSR Impact Summary */}
      <Card title="Platform Impact Summary">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 mb-2">2,840 kg</div>
            <p className="text-gray-600">Food Saved from Waste</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">15,600</div>
            <p className="text-gray-600">Total Meals Distributed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">₹4.2L</div>
            <p className="text-gray-600">Estimated CSR Value</p>
          </div>
        </div>
      </Card>

      {/* User Management */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <div className="flex gap-2">
            <Button
              variant={activeTab === 'pending' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('pending')}
            >
              Pending
            </Button>
            <Button
              variant={activeTab === 'approved' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('approved')}
            >
              Approved
            </Button>
            <Button
              variant={activeTab === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('all')}
            >
              All
            </Button>
          </div>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Contact</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{user.name}</td>
                    <td className="py-3 px-4">
                      <Badge variant="default" className="capitalize">{user.type}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm">
                        <p className="text-gray-900">{user.email}</p>
                        <p className="text-gray-600">{user.phone}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={user.status === 'approved' ? 'success' : user.status === 'pending' ? 'warning' : 'danger'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      {user.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="success" onClick={() => handleApprove(user.id)}>
                            Approve
                          </Button>
                          <Button size="sm" variant="danger" onClick={() => handleReject(user.id)}>
                            Reject
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Activity Logs */}
      <Card title="Recent Activity Logs">
        <div className="space-y-3">
          {[
            { action: 'New donation added', user: 'Restaurant ABC', time: '5 mins ago', type: 'success' },
            { action: 'Delivery completed', user: 'Volunteer John', time: '15 mins ago', type: 'info' },
            { action: 'NGO registered', user: 'Food for All', time: '1 hour ago', type: 'warning' },
            { action: 'Donation expired', user: 'Cafe Delight', time: '2 hours ago', type: 'danger' },
          ].map((log, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  log.type === 'success' ? 'bg-green-500' : 
                  log.type === 'info' ? 'bg-blue-500' : 
                  log.type === 'warning' ? 'bg-yellow-500' : 
                  'bg-red-500'
                }`}></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{log.action}</p>
                  <p className="text-xs text-gray-600">{log.user}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">{log.time}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Analytics Charts Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Donation Trends">
          <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Chart placeholder</p>
              <p className="text-sm text-gray-500">Integration with Recharts</p>
            </div>
          </div>
        </Card>
        <Card title="User Distribution">
          <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Chart placeholder</p>
              <p className="text-sm text-gray-500">Pie chart for user types</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;