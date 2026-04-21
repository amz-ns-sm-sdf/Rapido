import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_DIR = path.join(__dirname, '..', '..', 'data');
const DB_FILES = {
  users: path.join(DB_DIR, 'users.json'),
  captains: path.join(DB_DIR, 'captains.json'),
  rides: path.join(DB_DIR, 'rides.json'),
  payments: path.join(DB_DIR, 'payments.json'),
  ratings: path.join(DB_DIR, 'ratings.json'),
  incentives: path.join(DB_DIR, 'incentives.json'),
  promo_codes: path.join(DB_DIR, 'promo_codes.json'),
  wallet_transactions: path.join(DB_DIR, 'wallet_transactions.json')
};

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initialize JSON files if they don't exist
Object.values(DB_FILES).forEach(filePath => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
  }
});

// JSON Database class
class JSONDatabase {
  constructor() {
    this.data = {};
    this.loadAll();
  }

  loadAll() {
    Object.entries(DB_FILES).forEach(([table, filePath]) => {
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        this.data[table] = JSON.parse(content);
      } catch (error) {
        console.error(`Error loading ${table}:`, error);
        this.data[table] = [];
      }
    });
  }

  saveAll() {
    Object.entries(DB_FILES).forEach(([table, filePath]) => {
      try {
        fs.writeFileSync(filePath, JSON.stringify(this.data[table], null, 2));
      } catch (error) {
        console.error(`Error saving ${table}:`, error);
      }
    });
  }

  get(table) {
    return this.data[table] || [];
  }

  insert(table, record) {
    if (!this.data[table]) this.data[table] = [];
    record.id = record.id || `${table.slice(0, -1)}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    record.created_at = record.created_at || new Date().toISOString();
    record.updated_at = new Date().toISOString();
    this.data[table].push(record);
    this.saveAll();
    return record;
  }

  update(table, id, updates) {
    const records = this.data[table] || [];
    const index = records.findIndex(r => r.id === id);
    if (index !== -1) {
      records[index] = { ...records[index], ...updates, updated_at: new Date().toISOString() };
      this.saveAll();
      return records[index];
    }
    return null;
  }

  delete(table, id) {
    const records = this.data[table] || [];
    const index = records.findIndex(r => r.id === id);
    if (index !== -1) {
      const deleted = records.splice(index, 1)[0];
      this.saveAll();
      return deleted;
    }
    return null;
  }

  find(table, predicate) {
    const records = this.data[table] || [];
    return records.filter(predicate);
  }

  findOne(table, predicate) {
    const records = this.data[table] || [];
    return records.find(predicate);
  }

  query(table, options = {}) {
    let records = this.data[table] || [];

    if (options.where) {
      records = records.filter(options.where);
    }

    if (options.orderBy) {
      records.sort((a, b) => {
        const aVal = a[options.orderBy];
        const bVal = b[options.orderBy];
        return options.order === 'desc' ? bVal - aVal : aVal - bVal;
      });
    }

    if (options.limit) {
      records = records.slice(0, options.limit);
    }

    if (options.offset) {
      records = records.slice(options.offset);
    }

    return records;
  }
}

// Create global database instance
const db = new JSONDatabase();

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

// Mock pool for compatibility
export const pool = {
  query: async (text, params) => {
    console.log('📊 JSON DB Query:', text.substring(0, 50) + '...');
    return { rows: [], rowCount: 0 };
  }
};

export const jsonDB = db;

export async function initializeDB() {
  console.log('✅ JSON Database initialized');
  console.log('📁 Data directory:', DB_DIR);

  // Initialize with sample data if empty
  if (db.get('users').length === 0) {
    console.log('🌱 Seeding sample data...');

    const users = [
      { id: 'user-1', phone: '9876543210', name: 'Arjun Singh', wallet_balance: 500.00, user_type: 'passenger', status: 'active', rating: 4.8, created_at: daysAgo(45) },
      { id: 'user-2', phone: '9123456789', name: 'Priya Sharma', wallet_balance: 750.00, user_type: 'passenger', status: 'active', rating: 4.9, created_at: daysAgo(30) },
      { id: 'user-3', phone: '9987654321', name: 'Raj Kumar', wallet_balance: 200.00, user_type: 'passenger', status: 'active', rating: 4.5, created_at: daysAgo(20) },
      { id: 'user-4', phone: '9111222333', name: 'Neha Verma', wallet_balance: 1200.00, user_type: 'passenger', status: 'active', rating: 4.7, created_at: daysAgo(60) },
      { id: 'user-5', phone: '9444555666', name: 'Vikram Nair', wallet_balance: 300.00, user_type: 'passenger', status: 'inactive', rating: 4.3, created_at: daysAgo(90) },
    ];
    users.forEach(u => db.insert('users', u));

    const captains = [
      { id: 'captain-1', phone: '9876543211', name: 'Rajesh Kumar', vehicle_type: 'bike', vehicle_number: 'KA07AB1234', status: 'online', rating: 4.8, wallet_balance: 2000.00, current_location: { lat: 12.9716, lng: 77.5946 }, user_type: 'captain', verified: true, total_rides: 312, created_at: daysAgo(120) },
      { id: 'captain-2', phone: '9123456780', name: 'Amit Patel', vehicle_type: 'auto', vehicle_number: 'KA07CD5678', status: 'online', rating: 4.6, wallet_balance: 1500.00, current_location: { lat: 12.9820, lng: 77.6060 }, user_type: 'captain', verified: true, total_rides: 198, created_at: daysAgo(90) },
      { id: 'captain-3', phone: '9333444555', name: 'Deepak Mehta', vehicle_type: 'cab', vehicle_number: 'KA01MN9012', status: 'online', rating: 4.9, wallet_balance: 3500.00, current_location: { lat: 12.9650, lng: 77.5800 }, user_type: 'captain', verified: true, total_rides: 421, created_at: daysAgo(180) },
      { id: 'captain-4', phone: '9666777888', name: 'Suresh Reddy', vehicle_type: 'bike', vehicle_number: 'KA02PQ3456', status: 'offline', rating: 4.4, wallet_balance: 800.00, current_location: { lat: 12.9900, lng: 77.6100 }, user_type: 'captain', verified: false, total_rides: 87, created_at: daysAgo(30) },
      { id: 'captain-5', phone: '9999000111', name: 'Kiran Bhat', vehicle_type: 'auto', vehicle_number: 'KA03RS7890', status: 'online', rating: 4.7, wallet_balance: 2200.00, current_location: { lat: 12.9580, lng: 77.6200 }, user_type: 'captain', verified: true, total_rides: 256, created_at: daysAgo(60) },
    ];
    captains.forEach(c => db.insert('captains', c));

    // Seed completed rides across last 7 days
    const rideTemplates = [
      { passenger_id: 'user-1', captain_id: 'captain-1', ride_type: 'bike', pickup_address: 'Koramangala', dropoff_address: 'Indiranagar', estimated_fare: 75, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-2', captain_id: 'captain-2', ride_type: 'auto', pickup_address: 'HSR Layout', dropoff_address: 'MG Road', estimated_fare: 120, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-3', captain_id: 'captain-3', ride_type: 'cab', pickup_address: 'Whitefield', dropoff_address: 'Airport', estimated_fare: 350, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-4', captain_id: 'captain-1', ride_type: 'bike', pickup_address: 'BTM Layout', dropoff_address: 'Silk Board', estimated_fare: 55, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-1', captain_id: 'captain-5', ride_type: 'auto', pickup_address: 'Electronic City', dropoff_address: 'Jayanagar', estimated_fare: 180, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-2', captain_id: 'captain-3', ride_type: 'cab', pickup_address: 'Marathahalli', dropoff_address: 'Hebbal', estimated_fare: 280, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-5', captain_id: 'captain-2', ride_type: 'auto', pickup_address: 'Banashankari', dropoff_address: 'Rajajinagar', estimated_fare: 95, status: 'CANCELLED' },
      { passenger_id: 'user-3', captain_id: 'captain-1', ride_type: 'bike', pickup_address: 'JP Nagar', dropoff_address: 'Forum Mall', estimated_fare: 45, status: 'RIDE_COMPLETED' },
      { passenger_id: 'user-4', captain_id: null, ride_type: 'bike', pickup_address: 'Yelahanka', dropoff_address: 'Hebbal', estimated_fare: 65, status: 'REQUESTED' },
      { passenger_id: 'user-1', captain_id: 'captain-2', ride_type: 'auto', pickup_address: 'Shivajinagar', dropoff_address: 'Cubbon Park', estimated_fare: 80, status: 'RIDE_STARTED' },
    ];

    rideTemplates.forEach((r, i) => {
      db.insert('rides', {
        ...r,
        id: `ride-${i + 1}`,
        pickup_location: { lat: 12.97 + Math.random() * 0.05, lng: 77.59 + Math.random() * 0.05 },
        dropoff_location: { lat: 12.97 + Math.random() * 0.05, lng: 77.59 + Math.random() * 0.05 },
        payment_mode: 'wallet',
        created_at: daysAgo(Math.floor(Math.random() * 7)),
        completed_at: r.status === 'RIDE_COMPLETED' ? daysAgo(Math.floor(Math.random() * 7)) : null
      });
    });

    db.insert('promo_codes', {
      id: 'promo-1', code: 'WELCOME100', discount_percentage: 10.0,
      valid_from: new Date().toISOString(),
      valid_till: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      max_uses: 1000, current_uses: 47, is_active: true
    });

    console.log('✅ Sample data seeded');
  }

  return pool;
}

export default pool;
