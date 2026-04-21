import pg from 'pg';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'esm-utils';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.join(__dirname, '../../.env') });

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'rapido',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

async function seedDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🌱 Starting database seeding...');
    
    // Read seed file
    const seedPath = path.join(__dirname, 'seed.sql');
    const seedData = fs.readFileSync(seedPath, 'utf8');
    
    // Execute seed data
    await client.query(seedData);
    console.log('✅ Sample data inserted successfully');
    
    // Verify data
    const userCount = await client.query('SELECT COUNT(*) FROM users;');
    const captainCount = await client.query('SELECT COUNT(*) FROM captains;');
    const rideCount = await client.query('SELECT COUNT(*) FROM rides;');
    
    console.log('\n📊 Data inserted:');
    console.log(`   - Users: ${userCount.rows[0].count}`);
    console.log(`   - Captains: ${captainCount.rows[0].count}`);
    console.log(`   - Rides: ${rideCount.rows[0].count}`);
    
    console.log('\n✨ Database seeding completed!');
    console.log('App is ready to use!');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await client.end();
    await pool.end();
  }
}

seedDatabase();
