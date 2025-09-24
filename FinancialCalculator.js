import React, { useState, useEffect, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : defaultValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  
  return [state, setState];
}

function FinancialCalculator() {
  const [fixedCosts, setFixedCosts] = usePersistentState('fixedCosts', '');
  const [contributionMargin, setContributionMargin] = usePersistentState('contributionMargin', '');
  const [workingCapitalAssets, setWorkingCapitalAssets] = usePersistentState('workingCapitalAssets', '');
  const [workingCapitalLiabilities, setWorkingCapitalLiabilities] = usePersistentState('workingCapitalLiabilities', '');
  const [receivables, setReceivables] = usePersistentState('receivables', '');
  const [dailyRevenue, setDailyRevenue] = usePersistentState('dailyRevenue', '');
  const [cashInflows, setCashInflows] = usePersistentState('cashInflows', '');
  const [cashOutflows, setCashOutflows] = usePersistentState('cashOutflows', '');
  const [results, setResults] = useState(null);
  const [tips, setTips] = useState([]);

  const calculate = useCallback(() => {
    const fc = parseFloat(fixedCosts);
    const cm = parseFloat(contributionMargin) / 100;
    const wca = parseFloat(workingCapitalAssets);
    const wcl = parseFloat(workingCapitalLiabilities);
    const rec = parseFloat(receivables);
    const dr = parseFloat(dailyRevenue);
    const inflows = parseFloat(cashInflows);
    const outflows = parseFloat(cashOutflows);

    const breakEven = cm > 0 ? (fc / cm).toFixed(2) : '—';
    const workingCapital = (wca - wcl).toFixed(2);
    const dso = dr > 0 ? (rec / dr).toFixed(1) : '—';
    const cashProjection = (inflows - outflows).toFixed(2);

    setResults({ breakEven, workingCapital, dso, cashProjection, inflows, outflows });

    // Geração de dicas automáticas
    const newTips = [];
    if (breakEven > dr * 30) {
      newTips.push('Atingir o ponto de equilíbrio pode demorar mais que um mês. Considere reduzir custos fixos ou aumentar a margem.');
    }
    if (workingCapital < 0) {
      newTips.push('Capital de giro negativo! Avalie ajustar recebíveis ou reduzir estoques/passivos de curto prazo.');
    }
    if (dso > 60) {
      newTips.push('Ciclo de recebimento alto. Tente negociar prazos menores com clientes.');
    }
    if (cashProjection < 0) {
      newTips.push('Fluxo de caixa negativo projetado. Avalie entradas adicionais ou reduza despesas.');
    }
    setTips(newTips);
  }, [fixedCosts, contributionMargin, workingCapitalAssets, workingCapitalLiabilities, receivables, dailyRevenue, cashInflows, cashOutflows]);

  const COLORS = ['#0088FE', '#FF8042'];

  useEffect(() => {
    calculate();
  }, [calculate]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Relatório Financeiro - ContaClinic', 14, 20);

    doc.autoTable({
      startY: 30,
      head: [['Indicador', 'Valor']],
      body: [
        ['Ponto de Equilíbrio', results.breakEven],
        ['Capital de Giro', results.workingCapital],
        ['Ciclo de Recebimento (DSO)', results.dso],
        ['Orçamento de Caixa (Saldo Projetado)', results.cashProjection]
      ]
    });

    // Adicionar dicas
    let startY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.text('Dicas Automáticas:', 14, startY);
    startY += 6;
    tips.forEach((tip, idx) => {
      doc.text(`- ${tip}`, 14, startY + idx * 6);
    });

    doc.save('relatorio_financeiro.pdf');
  };

  return (
    <div className="calculator-container">
      <h2 className="calculator-title">Calculadora Financeira</h2>
      <div className="input-grid">
        {[
          { label: 'Custos Fixos (R$)', value: fixedCosts, setter: setFixedCosts },
          { label: 'Margem de Contribuição (%)', value: contributionMargin, setter: setContributionMargin },
          { label: 'Ativos Circulantes (R$)', value: workingCapitalAssets, setter: setWorkingCapitalAssets },
          { label: 'Passivos Circulantes (R$)', value: workingCapitalLiabilities, setter: setWorkingCapitalLiabilities },
          { label: 'Contas a Receber (R$)', value: receivables, setter: setReceivables },
          { label: 'Receita Média Diária (R$)', value: dailyRevenue, setter: setDailyRevenue },
          { label: 'Entradas de Caixa (Mês) (R$)', value: cashInflows, setter: setCashInflows },
          { label: 'Saídas de Caixa (Mês) (R$)', value: cashOutflows, setter: setCashOutflows }
        ].map((input, i) => (
          <div key={i} className="input-group">
            <label className="input-label">{input.label}</label>
            <input
              type="number"
              value={input.value}
              onChange={e => input.setter(e.target.value)}
              className="input-field"
            />
          </div>
        ))}
      </div>
      <button
        onClick={calculate}
        className="button button-primary"
      >
        Calcular
      </button>
      {results && (
        <button
          onClick={exportPDF}
          className="button button-success"
        >
          Exportar PDF com Dicas
        </button>
      )}
      
      {results && (
        <div className="results-container">
          <div className="results-box">
            <h3 className="results-title">Resultados</h3>
            <div className="result-item">Ponto de Equilíbrio: R$ {results.breakEven}</div>
            <div className="result-item">Capital de Giro: R$ {results.workingCapital}</div>
            <div className="result-item">Ciclo de Recebimento (DSO): {results.dso} dias</div>
            <div className="result-item">Orçamento de Caixa: R$ {results.cashProjection}</div>
          </div>
          
          {results.inflows && results.outflows && (
            <div className="results-box">
              <h3 className="results-title">Fluxo de Caixa</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Entradas', value: parseFloat(results.inflows) },
                      { name: 'Saídas', value: parseFloat(results.outflows) }
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {[0, 1].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
      
      {tips.length > 0 && (
        <div className="tips-container">
          <h3 className="tips-title">Dicas Automáticas</h3>
          <ul className="tips-list">
            {tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default FinancialCalculator;

