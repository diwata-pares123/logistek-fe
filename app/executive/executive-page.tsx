'use client';
import LogoutButton from '../components/logout-button';
import { useState } from 'react';
import StrategicSidebar from './strategic-sidebar';

type Initiative = {
  id: string;
  name: string;
  budget: string;
  status: 'PLANNING' | 'ACTIVE' | 'ON HOLD';
  roi: string;
};

export default function ExecutivePage() {
  const [macroShock, setMacroShock] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // CRUD State for Strategic Initiatives
  const [initiatives, setInitiatives] = useState<Initiative[]>([
    { id: '1', name: 'European Automation Upgrade', budget: '$12.5M', status: 'ACTIVE', roi: '14 Months' },
    { id: '2', name: 'Supplier Diversification (LATAM)', budget: '$4.0M', status: 'PLANNING', roi: '24 Months' },
  ]);

  // Form states
  const [newName, setNewName] = useState('');
  const [newBudget, setNewBudget] = useState('');

  const triggerMacroShock = () => {
    setMacroShock(true);
    // Automatically puts planning initiatives ON HOLD during a crisis
    setInitiatives(prev => prev.map(i => i.status === 'PLANNING' ? { ...i, status: 'ON HOLD' } : i));
  };

  // CREATE functionality
  const handleAddInitiative = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newBudget) return;

    const freshInitiative: Initiative = {
      id: Date.now().toString(),
      name: newName,
      budget: newBudget.startsWith('$') ? newBudget : `$${newBudget}`,
      status: 'PLANNING',
      roi: 'TBD'
    };

    setInitiatives((prev) => [...prev, freshInitiative]);
    setNewName('');
    setNewBudget('');
    setIsModalOpen(false);
  };

  // DELETE/ARCHIVE functionality
  const handleArchive = (id: string) => {
    setInitiatives((prev) => prev.filter(init => init.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-gray-950 text-white">
      
      {/* LEFT PANEL: Executive Deck */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900/50">
          <h1 className="text-xl font-bold text-gray-200">Global Executive Overview</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded font-medium transition-colors"
            >
              ➕ Allocate Capital
            </button>
            <button 
              onClick={triggerMacroShock}
              className="text-xs bg-red-950/40 hover:bg-red-900 border border-red-800 text-red-300 px-3 py-1.5 rounded transition-colors"
            >
              📉 Simulate Market Shock
            </button>
            <div className="h-8 w-8 rounded-full bg-emerald-900 border border-emerald-500 flex items-center justify-center text-sm font-bold">
              ED
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto space-y-6">
          
          {/* KPI TILE ROW */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Total Goods in Transit</div>
              <div className="text-2xl font-bold text-gray-200 mt-1">$482.5M</div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Global SLA Compliance</div>
              <div className={`text-2xl font-bold mt-1 ${macroShock ? 'text-yellow-500' : 'text-emerald-400'}`}>
                {macroShock ? '88.4%' : '97.2%'}
              </div>
            </div>
            <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
              <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Capital at Risk</div>
              <div className={`text-2xl font-bold mt-1 ${macroShock ? 'text-red-400 animate-pulse' : 'text-gray-200'}`}>
                {macroShock ? '$14.2M' : '$1.1M'}
              </div>
            </div>
          </div>

          {macroShock && (
            <div className="p-4 bg-red-950/20 border border-red-500/40 rounded-lg flex items-start justify-between animate-in fade-in slide-in-from-top-4">
              <div>
                <h3 className="text-red-400 font-bold flex items-center gap-2">
                  📉 Macro Alert: Global Tariff Enforcement
                </h3>
                <p className="text-red-200/70 text-sm mt-1">
                  New 15% trade tariffs imposed on Pacific routes. SLA compliance dropping. All "PLANNING" initiatives paused automatically to preserve capital.
                </p>
              </div>
            </div>
          )}

          {/* CRUD Table: Strategic Initiatives */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
              <h2 className="font-semibold text-gray-300">Active Strategic Initiatives</h2>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-950/50 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-medium">Initiative Name</th>
                  <th className="p-4 font-medium">Allocated Budget</th>
                  <th className="p-4 font-medium">Target ROI</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-800">
                {initiatives.map((init) => (
                  <tr key={init.id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="p-4 font-semibold text-gray-200">{init.name}</td>
                    <td className="p-4 font-mono text-gray-400">{init.budget}</td>
                    <td className="p-4 text-gray-400">{init.roi}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-xs border ${
                        init.status === 'ON HOLD' ? 'bg-yellow-950 text-yellow-400 border-yellow-900' :
                        init.status === 'ACTIVE' ? 'bg-emerald-950 text-emerald-400 border-emerald-900' :
                        'bg-gray-800 text-gray-300 border-gray-600'
                      }`}>
                        {init.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleArchive(init.id)}
                        className="text-xs text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/80 border border-red-900/40 px-2 py-1 rounded transition-all"
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* RIGHT PANEL: AI Consultant */}
      <aside className="w-96 hidden lg:block shadow-2xl z-10">
        <StrategicSidebar />
      </aside>

      {/* CREATE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-gray-100 mb-2">Allocate Strategic Capital</h3>
            <p className="text-xs text-gray-400 mb-4">Register a new board-approved initiative.</p>
            
            <form onSubmit={handleAddInitiative} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Project Name</label>
                <input 
                  type="text" required value={newName} onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Budget (USD)</label>
                <input 
                  type="text" required value={newBudget} onChange={(e) => setNewBudget(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4 border-t border-gray-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm px-4 py-2 rounded-lg transition-colors">Cancel</button>
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-4 py-2 rounded-lg font-semibold transition-colors">Allocate</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}