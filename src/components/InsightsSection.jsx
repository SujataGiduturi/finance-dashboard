import React from 'react';
import { useApp } from '../context/AppContext';

export default function InsightsSection() {
  const { transactions } = useApp();

  const march = transactions.filter(t => t.date.startsWith('2026-03') && t.type === 'expense');
  const feb   = transactions.filter(t => t.date.startsWith('2026-02') && t.type === 'expense');
  const marchTotal = march.reduce((s, t) => s + t.amount, 0);
  const febTotal   = feb.reduce((s, t) => s + t.amount, 0);
  const diff = ((marchTotal - febTotal) / febTotal * 100).toFixed(1);

  const catMap = {};
  march.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
  const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

  const cards = [
    { icon:'🔥', label:'Top Spending Category', value: topCat ? `${topCat[0]} — ₹${topCat[1].toLocaleString()}` : 'N/A', color:'#e63946' },
    { icon:'📅', label:'Mar vs Feb Spending',    value: `${diff > 0 ? '+' : ''}${diff}% this month`, color:'#f4a261' },
    { icon:'💡', label:'Tip', value: parseFloat(diff) > 10 ? 'Spending up! Review expenses.' : 'Great job keeping expenses in check!', color:'#2ec4b6' },
  ];

  return (
    <div style={{ background:'#fff', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
      <h3 style={{ marginBottom:16, fontSize:15, fontWeight:600 }}>💡 Insights</h3>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:12 }}>
        {cards.map((c, i) => (
          <div key={i} style={{ background:'#f8f9fa', borderRadius:12, padding:16, borderLeft:`3px solid ${c.color}` }}>
            <div style={{ fontSize:20, marginBottom:6 }}>{c.icon}</div>
            <div style={{ fontSize:12, color:'#888', marginBottom:4 }}>{c.label}</div>
            <div style={{ fontSize:14, fontWeight:600 }}>{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}