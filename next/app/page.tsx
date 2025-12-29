'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Dashboard Financeiro
          </h1>
          <p className="text-slate-300 text-lg">
            Análise completa de ativos do mercado financeiro brasileiro
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Gráfico de Linhas */}
          <Link href="/charts/line">
            <div className="card p-6 cursor-pointer hover:border-blue-500 hover:shadow-blue-500/20 transition duration-300">
              <div className="text-3xl mb-2">📈</div>
              <h2 className="text-xl font-semibold mb-2">Gráfico de Linhas</h2>
              <p className="text-slate-400 text-sm">
                Rentabilidade ao longo do tempo
              </p>
              <div className="mt-4 text-blue-400 text-sm">Explorar →</div>
            </div>
          </Link>

          {/* Card 2: Gráfico de Barras */}
          <Link href="/charts/bars">
            <div className="card p-6 cursor-pointer hover:border-green-500 hover:shadow-green-500/20 transition duration-300">
              <div className="text-3xl mb-2">📊</div>
              <h2 className="text-xl font-semibold mb-2">Gráfico de Barras</h2>
              <p className="text-slate-400 text-sm">Retorno por período</p>
              <div className="mt-4 text-green-400 text-sm">Explorar →</div>
            </div>
          </Link>

          {/* Card 3: Scatter */}
          <Link href="/charts/scatter">
            <div className="card p-6 cursor-pointer hover:border-purple-500 hover:shadow-purple-500/20 transition duration-300">
              <div className="text-3xl mb-2">🔍</div>
              <h2 className="text-xl font-semibold mb-2">Scatter Plot</h2>
              <p className="text-slate-400 text-sm">Volume vs Retorno</p>
              <div className="mt-4 text-purple-400 text-sm">Explorar →</div>
            </div>
          </Link>

          {/* Card 4: BoxPlot */}
          <Link href="/charts/boxplot">
            <div className="card p-6 cursor-pointer hover:border-cyan-500 hover:shadow-cyan-500/20 transition duration-300">
              <div className="text-3xl mb-2">📦</div>
              <h2 className="text-xl font-semibold mb-2">BoxPlot</h2>
              <p className="text-slate-400 text-sm">Distribuição de retornos</p>
              <div className="mt-4 text-cyan-400 text-sm">Explorar →</div>
            </div>
          </Link>

          {/* Card 5: Tabela */}
          <Link href="/charts/table">
            <div className="card p-6 cursor-pointer hover:border-orange-500 hover:shadow-orange-500/20 transition duration-300">
              <div className="text-3xl mb-2">📋</div>
              <h2 className="text-xl font-semibold mb-2">Tabela Comparativa</h2>
              <p className="text-slate-400 text-sm">
                Filtro, busca e ordenação
              </p>
              <div className="mt-4 text-orange-400 text-sm">Explorar →</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
