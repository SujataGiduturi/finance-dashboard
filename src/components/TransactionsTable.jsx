import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const inputStyle = { padding:'8px 12px', borderRadius:8, border:'1px solid #ddd', fontSize:13, outline:'none', background:'#fff' };

export default function TransactionsTable() {
  const { filteredTransactions, filter, setFilter, role, addTransaction } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date:'', description:'', amount:'', category:'Food', type:'expense' });

  const categories = ['All','Income','Food','Housing','Transport','Utilities','Entertainment','Shopping','Health'];

  const handleAdd = () => {
    if (!form.date || !form.description || !form.amount) return alert('Fill all fields');
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({ date:'', description:'', amount:'', category:'Food', type:'expense' });
    setShowForm(false);
  };

  return (
    <div style={{ background:'#fff', borderRadius:16, padding:24, boxShadow:'0 2px 8px rgba(0,0,0,0.07)' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16, flexWrap:'wrap', gap:8 }}>
        <h3 style={{ fontSize:15, fontWeight:600 }}>💳 Transactions</h3>
        {role === 'admin' && (
          <button onClick={() => setShowForm(!showForm)}
            style={{ background:'#4361ee', color:'#fff', border:'none', borderRadius:8, padding:'8px 16px', cursor:'pointer', fontWeight:600 }}>
            {showForm ? 'Cancel' : '+ Add Transaction'}
          </button>
        )}
      </div>

      {showForm && role === 'admin' && (
        <div style={{ background:'#f0f4ff', borderRadius:12, padding:16, marginBottom:16,
                      display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:10 }}>
          <input type="date" value={form.date} onChange={e => setForm({...form, date:e.target.value})} style={inputStyle} />
          <input placeholder="Description" value={form.description} onChange={e => setForm({...form, description:e.target.value})} style={inputStyle} />
          <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount:e.target.value})} style={inputStyle} />
          <select value={form.category} onChange={e => setForm({...form, category:e.target.value})} style={inputStyle}>
            {['Food','Housing','Transport','Utilities','Entertainment','Shopping','Health','Income'].map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={form.type} onChange={e => setForm({...form, type:e.target.value})} style={inputStyle}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <button onClick={handleAdd} style={{ background:'#2ec4b6', color:'#fff', border:'none', borderRadius:8, padding:'8px', cursor:'pointer', fontWeight:600 }}>Save</button>
        </div>
      )}

      <div style={{ display:'flex', gap:10, marginBottom:16, flexWrap:'wrap' }}>
        <input placeholder="🔍 Search..." value={filter.search}
          onChange={e => setFilter({...filter, search:e.target.value})}
          style={{ ...inputStyle, flex:1, minWidth:150 }} />
        <select value={filter.type} onChange={e => setFilter({...filter, type:e.target.value})} style={inputStyle}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={filter.category} onChange={e => setFilter({...filter, category:e.target.value})} style={inputStyle}>
          {categories.map(c => <option key={c} value={c === 'All' ? 'all' : c}>{c}</option>)}
        </select>
      </div>

      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
          <thead>
            <tr style={{ background:'#f8f9fa' }}>
              {['Date','Description','Category','Amount','Type'].map(h => (
                <th key={h} style={{ padding:'10px 12px', textAlign:'left', fontSize:12, color:'#888', fontWeight:600, borderBottom:'1px solid #eee' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign:'center', padding:32, color:'#aaa' }}>No transactions found</td></tr>
            ) : filteredTransactions.map(tx => (
              <tr key={tx.id} style={{ borderBottom:'1px solid #f0f0f0' }}>
                <td style={{ padding:'10px 12px', color:'#666' }}>{tx.date}</td>
                <td style={{ padding:'10px 12px', fontWeight:500 }}>{tx.description}</td>
                <td style={{ padding:'10px 12px' }}>
                  <span style={{ background:'#f0f4ff', color:'#4361ee', padding:'2px 10px', borderRadius:20, fontSize:12 }}>{tx.category}</span>
                </td>
                <td style={{ padding:'10px 12px', fontWeight:700, color: tx.type === 'income' ? '#2ec4b6' : '#e63946' }}>
                  {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                </td>
                <td style={{ padding:'10px 12px' }}>
                  <span style={{ background: tx.type === 'income' ? '#e8faf8' : '#fde8ea',
                                 color: tx.type === 'income' ? '#2ec4b6' : '#e63946',
                                 padding:'2px 10px', borderRadius:20, fontSize:12 }}>
                    {tx.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}