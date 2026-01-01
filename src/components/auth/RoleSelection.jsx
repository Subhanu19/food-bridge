import React, { useContext } from 'react';
import { Package, Building, Users, User, Settings } from 'lucide-react';
import { AuthContext } from '../../contexts/AuthContext';

const RoleSelection = () => {
  const { login } = useContext(AuthContext);

  const roles = [
    { name: 'donor', icon: Building, color: 'emerald', desc: 'Donate surplus food' },
    { name: 'ngo', icon: Users, color: 'blue', desc: 'Request food donations' },
    { name: 'volunteer', icon: User, color: 'purple', desc: 'Deliver food to NGOs' },
    { name: 'admin', icon: Settings, color: 'orange', desc: 'Manage platform' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="bg-emerald-600 p-3 rounded-xl">
              <Package className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900">Food Bridge</h1>
          </div>
          <p className="text-xl text-gray-600">Select your role to continue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map(role => {
            const Icon = role.icon;
            return (
              <div
                key={role.name}
                onClick={() => login({ name: `${role.name} User` }, role.name)}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-emerald-500"
              >
                <div className={`bg-${role.color}-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 text-${role.color}-600`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 capitalize">{role.name}</h3>
                <p className="text-gray-600">{role.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;