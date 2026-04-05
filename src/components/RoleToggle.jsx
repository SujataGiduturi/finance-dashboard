import React from 'react';
import { useApp } from '../context/AppContext';

export default function RoleToggle() {
  const { role, setRole } = useApp();
  return (
    <div style={{ display:'flex', alignItems:'center', gap:12 }}>
      <span style={{ fontSize:13, color:'#666' }}>Role:</span>
      <select
        value={role}
        onChange={e => setRole(e.target.value)}
        style={{ padding:'6px 12px', borderRadius:8, border:'1px solid #ddd',
                 background: role === 'admin' ? '#fff3e0' : '#e8f5e9',
                 fontWeight:600, cursor:'pointer', fontSize:13 }}
      >
        <option value="viewer">👁 Viewer</option>
        <option value="admin">🔧 Admin</option>
      </select>
      {role === 'admin' && (
        <span style={{ fontSize:11, background:'#ff6b35', color:'#fff',
                       padding:'2px 8px', borderRadius:20 }}>Admin Mode</span>
      )}
    </div>
  );
}