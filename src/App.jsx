import React from 'react';
import { AppProvider } from './context/AppContext';
import RoleToggle from './components/RoleToggle';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import TransactionsTable from './components/TransactionsTable';
import InsightsSection from './components/InsightsSection';

export default function App() {
  return (
    <AppProvider>
      <div style={{ minHeight:'100vh', background:'#f0f2f5' }}>
        <div style={{ background:'#fff', padding:'16px 32px', display:'flex',
                      justifyContent:'space-between', alignItems:'center',
                      boxShadow:'0 1px 4px rgba(0,0,0,0.08)' }}>
          <div>
            <h1 style={{ fontSize:20, fontWeight:700, color:'#4361ee' }}>💹 FinanceBoard</h1>
            <p style={{ fontSize:12, color:'#aaa' }}>Personal Finance Dashboard</p>
          </div>
          <RoleToggle />
        </div>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'24px 16px',
                      display:'flex', flexDirection:'column', gap:20 }}>
          <SummaryCards />
          <Charts />
          <InsightsSection />
          <TransactionsTable />
        </div>
      </div>
    </AppProvider>
  );
}