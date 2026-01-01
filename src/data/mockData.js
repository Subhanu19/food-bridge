export const mockDonations = [
  { id: 1, donor: 'Restaurant ABC', foodType: 'Cooked Meals', quantity: '50 servings', expiry: '2 hours', status: 'available', location: 'Downtown', urgency: 'high' },
  { id: 2, donor: 'Hotel XYZ', foodType: 'Fresh Vegetables', quantity: '20 kg', expiry: '6 hours', status: 'available', location: 'Uptown', urgency: 'medium' },
  { id: 3, donor: 'Bakery 123', foodType: 'Bread & Pastries', quantity: '100 items', expiry: '4 hours', status: 'reserved', location: 'Central', urgency: 'medium' },
  { id: 4, donor: 'Cafe Delight', foodType: 'Packaged Snacks', quantity: '30 packs', expiry: '24 hours', status: 'available', location: 'East Side', urgency: 'low' },
];

export const mockUsers = [
  { id: 1, name: 'Green Haven NGO', type: 'ngo', status: 'approved', email: 'contact@greenhaven.org', phone: '+1234567890' },
  { id: 2, name: 'Food for All', type: 'ngo', status: 'pending', email: 'info@foodforall.org', phone: '+1234567891' },
  { id: 3, name: 'John Doe', type: 'volunteer', status: 'approved', email: 'john@email.com', phone: '+1234567892' },
  { id: 4, name: 'Restaurant Prime', type: 'donor', status: 'approved', email: 'prime@restaurant.com', phone: '+1234567893' },
];

export const mockNotifications = [
  { id: 1, message: 'New donation request from Green Haven NGO', time: '5 mins ago', type: 'info', read: false },
  { id: 2, message: 'Food expiring in 1 hour - Cooked Meals', time: '30 mins ago', type: 'urgent', read: false },
  { id: 3, message: 'Delivery completed successfully', time: '2 hours ago', type: 'success', read: true },
];