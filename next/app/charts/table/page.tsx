'use client';
import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';

interface TableData {
  ticker: string;
  precoAtual: string;
  retorno: string;
  percentilRetorno: number;
  volatilidade: string;
  volumeM: string;
}

export default function TableChart() {
  const [data, setData] = useState<TableData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<keyof TableData>('ticker');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    fetch('http://localhost:7999/api/table')
      .then((r) => r.json())
      .then((d) => {
        setData(d.data);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return data.filter(
      (row) =>
        row.ticker.toLowerCase().includes(search.toLowerCase()) ||
        row.retorno.includes(search)
    );
  }, [data, search]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];

      if (typeof aVal === 'string') {
        aVal = aVal.replace(/[^\d.-]/g, '');
        bVal = (bVal as string).replace(/[^\d.-]/g, '');
        aVal = parseFloat(aVal) || 0;
        bVal = parseFloat(bVal) || 0;
      }

      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sortKey, sortDir]);

  const getBarColor = (percentil: number) => {
    if (percentil < 33) return '#FF4444';
    if (percentil < 66) return '#FFAA00';
    return '#44FF44';
  };

  const handleSort = (key: keyof TableData) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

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
          Tabela Comparativa
        </h1>

        <div className="bg-slate-900 rounded-lg shadow-2xl p-6 border border-slate-700">
          <input
            type="text"
            placeholder="🔍 Filtrar por ticker ou retorno..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-6 px-4 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {loading ? (
            <div className="flex justify-center items-center h-96">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800 border-b border-slate-700">
                    <th
                      className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700"
                      onClick={() => handleSort('ticker')}
                    >
                      Ticker{' '}
                      {sortKey === 'ticker' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700"
                      onClick={() => handleSort('precoAtual')}
                    >
                      Preço{' '}
                      {sortKey === 'precoAtual' &&
                        (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700"
                      onClick={() => handleSort('retorno')}
                    >
                      Retorno{' '}
                      {sortKey === 'retorno' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-4 py-3 text-left">Percentil Retorno</th>
                    <th
                      className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700"
                      onClick={() => handleSort('volatilidade')}
                    >
                      Volatilidade{' '}
                      {sortKey === 'volatilidade' &&
                        (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-4 py-3 text-left cursor-pointer hover:bg-slate-700"
                      onClick={() => handleSort('volumeM')}
                    >
                      Volume (M){' '}
                      {sortKey === 'volumeM' && (sortDir === 'asc' ? '↑' : '↓')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-slate-700 hover:bg-slate-800 transition"
                    >
                      <td className="px-4 py-3 font-semibold text-blue-400">
                        {row.ticker}
                      </td>
                      <td className="px-4 py-3">{row.precoAtual}</td>
                      <td className="px-4 py-3">{row.retorno}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-6 bg-slate-700 rounded overflow-hidden">
                            <div
                              className="h-full"
                              style={{
                                width: `${(row.percentilRetorno / 100) * 100}%`,
                                backgroundColor: getBarColor(
                                  row.percentilRetorno
                                ),
                              }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">
                            {row.percentilRetorno}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{row.volatilidade}</td>
                      <td className="px-4 py-3">{row.volumeM}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
