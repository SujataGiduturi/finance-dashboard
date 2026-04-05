import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
         PieChart, Pie, Cell } from 'recharts';
import { monthlyBalance, categorySpending } from '../data/mockData';

const COLORS = ['#4361ee','#2ec4b6','#e63946','#f4a261','#a8dadc','#457b9d','#e9c46a'];

export default function Charts() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:16 }}>
      <div style={{ background:'#fff', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
        <h3 style={{ marginBottom:16, fontSize:15, fontWeight:600 }}>📊 Balance Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyBalance}>
            <XAxis dataKey="month" tick={{ fontSize:12 }} />
            <YAxis tick={{ fontSize:11 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={v => `₹${v.toLocaleString()}`} />
            <Line type="monotone" dataKey="balance" stroke="#4361ee" strokeWidth={3} dot={{ r:5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ background:'#fff', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
        <h3 style={{ marginBottom:16, fontSize:15, fontWeight:600 }}>🥧 Spending Breakdown</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={categorySpending} dataKey="value" nameKey="name"
                 cx="50%" cy="50%" outerRadius={80} label={({ name }) => name}>
              {categorySpending.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip formatter={v => `₹${v.toLocaleString()}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}