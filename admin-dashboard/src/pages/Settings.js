import React, { useState } from 'react';

const Section = ({ title, children }) => (
  <div className="card" style={{ marginBottom: '24px' }}>
    <h3 style={{ margin: '0 0 20px', fontSize: '15px', borderBottom: '1px solid #f0f0f0', paddingBottom: '12px' }}>{title}</h3>
    {children}
  </div>
);

const Field = ({ label, sub, children }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f8f8f8' }}>
    <div>
      <div style={{ fontWeight: '600', fontSize: '14px' }}>{label}</div>
      {sub && <div style={{ color: '#888', fontSize: '12px', marginTop: '2px' }}>{sub}</div>}
    </div>
    {children}
  </div>
);

export default function Settings() {
  const [fare, setFare] = useState({ bike: { base: 20, perKm: 3 }, auto: { base: 50, perKm: 8 }, cab: { base: 100, perKm: 15 } });
  const [surge, setSurge] = useState({ enabled: true, threshold: 10, maxMultiplier: 2.0 });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputStyle = { width: '80px', padding: '6px 10px', border: '1.5px solid #ddd', borderRadius: '6px', fontSize: '14px', textAlign: 'right' };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0 }}>Settings</h1>
        <button onClick={save}
          style={{ padding: '10px 24px', background: saved ? '#4CAF50' : '#FF6B00', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '14px', transition: 'background 0.2s' }}>
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>

      <Section title="Fare Configuration">
        {['bike', 'auto', 'cab'].map(type => (
          <Field key={type} label={`${type.charAt(0).toUpperCase() + type.slice(1)} Fare`} sub={`Base + per km rate`}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: '#888' }}>Base ₹</div>
              <input type="number" style={inputStyle} value={fare[type].base}
                onChange={e => setFare(f => ({ ...f, [type]: { ...f[type], base: +e.target.value } }))} />
              <div style={{ fontSize: '12px', color: '#888' }}>Per km ₹</div>
              <input type="number" style={inputStyle} value={fare[type].perKm}
                onChange={e => setFare(f => ({ ...f, [type]: { ...f[type], perKm: +e.target.value } }))} />
            </div>
          </Field>
        ))}
      </Section>

      <Section title="Surge Pricing">
        <Field label="Enable Surge Pricing" sub="Automatically increase fares during peak demand">
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <div style={{ width: '40px', height: '22px', borderRadius: '11px', background: surge.enabled ? '#FF6B00' : '#ddd', position: 'relative', transition: 'background 0.2s', cursor: 'pointer' }}
              onClick={() => setSurge(s => ({ ...s, enabled: !s.enabled }))}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: surge.enabled ? '20px' : '2px', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            </div>
            <span style={{ fontSize: '13px', color: surge.enabled ? '#FF6B00' : '#888' }}>{surge.enabled ? 'On' : 'Off'}</span>
          </label>
        </Field>
        <Field label="Surge Threshold" sub="Minimum active rides in 2km to trigger surge">
          <input type="number" style={inputStyle} value={surge.threshold}
            onChange={e => setSurge(s => ({ ...s, threshold: +e.target.value }))} />
        </Field>
        <Field label="Max Surge Multiplier" sub="Maximum fare multiplier (e.g. 2.0 = 2x fare)">
          <input type="number" step="0.1" style={inputStyle} value={surge.maxMultiplier}
            onChange={e => setSurge(s => ({ ...s, maxMultiplier: +e.target.value }))} />
        </Field>
      </Section>

      <Section title="System">
        <Field label="Maintenance Mode" sub="Disable bookings and show maintenance message to users">
          <div style={{ padding: '4px 12px', background: '#f0f0f0', borderRadius: '6px', fontSize: '13px', color: '#888' }}>Off</div>
        </Field>
        <Field label="Demo Credentials" sub="For client presentation only">
          <div style={{ fontSize: '13px', color: '#555', textAlign: 'right' }}>
            <div>admin@rapido.com</div>
            <div style={{ color: '#888' }}>admin123</div>
          </div>
        </Field>
        <Field label="Backend API" sub="Current connection status">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#4CAF50', fontWeight: '600' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4CAF50' }} />
            localhost:5000
          </div>
        </Field>
      </Section>
    </div>
  );
}
