import React, { useState } from 'react';
import { Package, Check, Clock, Award, TrendingUp, Plus, Edit2, Trash2 } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import Badge from '../components/common/Badge';

const DonorDashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [donations, setDonations] = useState([
    { id: 1, foodType: 'Cooked Meals', quantity: '50 servings', expiry: '2 hours', status: 'active', date: '2025-01-01' },
    { id: 2, foodType: 'Fresh Vegetables', quantity: '30 kg', expiry: '8 hours', status: 'completed', date: '2024-12-30' },
  ]);

  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    expiry: '',
    location: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setDonations([...donations, { 
      id: Date.now(), 
      ...formData, 
      status: 'active', 
      date: new Date().toISOString().split('T')[0] 
    }]);
    setFormData({ foodType: '', quantity: '', expiry: '', location: '' });
    setShowForm(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Alert Banner */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-yellow-600" />
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">Reminder:</span> Food donation expires in 2 hours - Cooked Meals
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Package} title="Total Donations" value="24" color="emerald" />
        <StatCard icon={Check} title="Completed" value="18" color="green" />
        <StatCard icon={Clock} title="Active" value="6" color="blue" />
        <StatCard icon={Award} title="CSR Points" value="850" color="yellow" />
      </div>

      {/* Add Donation Button */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Your Donations</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-5 h-5" />
          Add Donation
        </Button>
      </div>

      {/* Add Donation Form */}
      {showForm && (
        <Card title="Add New Donation">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Food Type"
                placeholder="e.g., Cooked Meals, Vegetables"
                value={formData.foodType}
                onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                required
              />
              <Input
                label="Quantity"
                placeholder="e.g., 50 servings, 20 kg"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
              <Select
                label="Expiry Time"
                options={[
                  { value: '', label: 'Select expiry' },
                  { value: '2 hours', label: '2 hours' },
                  { value: '4 hours', label: '4 hours' },
                  { value: '6 hours', label: '6 hours' },
                  { value: '24 hours', label: '24 hours' }
                ]}
                value={formData.expiry}
                onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                required
              />
              <Input
                label="Pickup Location"
                placeholder="Enter address"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
            <div className="flex gap-3 mt-4">
              <Button type="submit">Submit Donation</Button>
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      {/* Donations List */}
      <Card title="Donation History">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Food Type</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Quantity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Expiry</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {donations.map(donation => (
                <tr key={donation.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">{donation.foodType}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{donation.quantity}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{donation.expiry}</td>
                  <td className="py-3 px-4">
                    <Badge variant={donation.status === 'active' ? 'info' : 'success'}>
                      {donation.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{donation.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition">
                        <Edit2 className="w-4 h-4 text-blue-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* CSR Impact */}
      <Card title="Your Impact">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-emerald-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-emerald-600">1,200</p>
            <p className="text-sm text-gray-600">Meals Served</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-600">500 kg</p>
            <p className="text-sm text-gray-600">Food Saved</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-600">Gold</p>
            <p className="text-sm text-gray-600">CSR Badge</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DonorDashboard;