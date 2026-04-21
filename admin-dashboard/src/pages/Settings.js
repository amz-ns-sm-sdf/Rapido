import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    bikeFare: 20,
    bikePerKm: 3,
    autoFare: 50,
    autoPerKm: 8,
    cabFare: 100,
    cabPerKm: 15,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({ ...settings, [name]: parseFloat(value) });
  };

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="container">
      <h1>Settings</h1>

      <div className="grid grid-2" style={{ marginTop: '20px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Fare Configuration</h3>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Bike Taxi</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="number"
                name="bikeFare"
                placeholder="Base Fare"
                value={settings.bikeFare}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
              <input
                type="number"
                name="bikePerKm"
                placeholder="Per KM"
                value={settings.bikePerKm}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Auto</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="number"
                name="autoFare"
                placeholder="Base Fare"
                value={settings.autoFare}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
              <input
                type="number"
                name="autoPerKm"
                placeholder="Per KM"
                value={settings.autoPerKm}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Cab</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="number"
                name="cabFare"
                placeholder="Base Fare"
                value={settings.cabFare}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
              <input
                type="number"
                name="cabPerKm"
                placeholder="Per KM"
                value={settings.cabPerKm}
                onChange={handleChange}
                style={{ flex: 1 }}
              />
            </div>
          </div>

          <button className="btn btn-primary" onClick={handleSave}>Save Settings</button>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>System Settings</h3>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Max Surge Multiplier</label>
            <input type="number" placeholder="2.0" defaultValue="2.0" style={{ width: '100%' }} />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Ride Request Timeout (seconds)</label>
            <input type="number" placeholder="15" defaultValue="15" style={{ width: '100%' }} />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Max Search Radius (km)</label>
            <input type="number" placeholder="5" defaultValue="5" style={{ width: '100%' }} />
          </div>

          <button className="btn btn-primary" onClick={handleSave}>Update Settings</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
