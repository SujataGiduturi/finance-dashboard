import React from 'react';
import { useApp } from '../context/AppContext';

function Card({ label, value, color, icon }) {
  return (
    <div style={{ background:'#fff', borderRadius:16, padding:'20px 24px',
                  borderLeft:`4px solid ${color}`, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
      <div style={{ fontSize:13, color:'#888', marginBottom:6 }}>{icon} {label}</div>
      <div style={{ fontSize:26, fontWeight:700, color }}>₹{value.toLocaleString()}</div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();
  const income  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:16 }}>
      <Card label="Total Balance"  value={balance} color="#4361ee" icon="💰" />
      <Card label="Total Income"   value={income}  color="#2ec4b6" icon="📈" />
      <Card label="Total Expenses" value={expense} color="#e63946" icon="📉" />
    </div>
  );
}