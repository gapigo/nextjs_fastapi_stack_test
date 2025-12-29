'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });

export default function BoxplotChart() {
  const [ticker, setTicker] = useState('PETR4.SA');
  const [chartData, setChartData] = useState<any>(null);
  const [tickers, setTickers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('http://localhost:7999/api/tickers')
      .then((r) => r.json())
      .then((d) => setTickers(d.tickers));
  }, []);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:7999/api/boxplot/${ticker}`)
      .then((r) => r.json())
      .then((d) => {
        setChartData(JSON.parse(d.data));
        setLoading(false);
      });
  }, [ticker]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="text-blue-400 hover:text-blue-300 mb-6 inline-block"
        >
          ← Voltar
        </Link>

        <h1 className="text-4xl font-bold text-white mb-8">
          BoxPlot - Distribuição de Retornos
        </h1>

        <div className="bg-slate-900 rounded-lg shadow-2xl p-6 border border-slate-700">
          <select
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            className="mb-6 px-4 py-2 bg-slate-800 text-white rounded border border-slate-600 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {tickers.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {loading ? (
            <div className="flex justify-center items-center h-96">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : chartData ? (
            <Plot
              data={chartData.data}
              layout={chartData.layout}
              config={{ responsive: true }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
