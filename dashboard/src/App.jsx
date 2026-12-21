import React from 'react';
import CursorDot from './components/CursorDot';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-[#f7f7f2] text-[#0a0a0a]">
      <CursorDot />
      <Dashboard />
    </div>
  );
}

export default App;
