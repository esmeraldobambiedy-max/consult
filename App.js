import React from 'react';
import FinancialCalculator from './FinancialCalculator';
import './App.css';

function App() {
  return (
    <div className="App">
      <div style={{ minHeight: '100vh', padding: '32px 0' }}>
        <div className="container">
          <h1 className="main-title">
            ContaClinic - Calculadora Financeira
          </h1>
          <FinancialCalculator />
        </div>
      </div>
    </div>
  );
}

export default App;

