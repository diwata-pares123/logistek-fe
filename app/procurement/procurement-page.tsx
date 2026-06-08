'use client';
import LogoutButton from '../components/logout-button';
import { useState } from 'react';
import VendorSidebar from './vendor-sidebar';

type Contract = {
  id: string;
  vendor: string;
  category: string;
  fulfillment: string;
  risk: 'LOW' | 'STABLE' | 'CRITICAL RISK';
};

export default function ProcurementPage() {
  const [materialDeficit, setMaterialDeficit] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State-driven data grid to support live ADD and DELETE actions
  const [contracts, setContracts] = useState<Contract[]>([
    { id: '1', vendor: 'Asiatic Logistics Ltd', category: 'Chassis & Hardware Casings', fulfillment: '98.4%', risk: 'LOW' },
    { id: '2', vendor: 'Euro-Components NV', category: 'Microcontrollers & Microchips', fulfillment: '91.8%', risk: 'LOW' },
    { id: '3', vendor: 'Pacific Freight Foundry', category: 'Raw Aluminum Alloy Matrix', fulfillment: '95.0%', risk: 'STABLE' },
  ]);

  // Form states for adding a new contract
  const [newVendor, setNewVendor] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const simulateMaterialShortage = () => {
    setMaterialDeficit(true);
    // Update Euro-Components to critical risk state dynamically
    setContracts(prev => prev.map(c => c.id === '2' ? { ...c, fulfillment: '42.1%', risk: 'CRITICAL RISK' } : c));
  };

  // CREATE: Function to add a contract to the system
  const handleAddContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVendor || !newCategory) return;

    const freshContract: Contract = {
      id: Date.now().toString(),
      vendor: newVendor,
      category: newCategory,
      fulfillment: '100.0%', // Brand new contracts start fresh
      risk: 'LOW'
    };

    setContracts((prev) => [...prev, freshContract]);
    setNewVendor('');
    setNewCategory('');
    setIsModalOpen(false); // Close form modal
    // BACKEND READY: Later, this will trigger an HTTP POST to Spring Boot
  };

  // DELETE: Function to remove/archive a contract from the active view
  const handleArchiveContract = (id: string) => {
    setContracts((prev) => prev.filter(contract => contract.id !== id));
    // BACKEND READY: Later, this will trigger an HTTP DELETE to Spring Boot
  };

  return (
    <div className="min-h-screen flex bg-gray-950 text-white">
      
      {/* LEFT PANEL: Procurement Control Deck */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900/50">
          <h1 className="text-xl font-bold text-gray-200">Global Vendor Ecosystem Matrix</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded font-medium transition-colors"
            >
              ➕ Add Master MSA Contract
            </button>
            <button 
              onClick={simulateMaterialShortage}
              className="text-xs bg-purple-950/40 hover:bg-purple-900 border border-purple-800 text-purple-300 px-3 py-1.5 rounded transition-colors"
            >
              ⚠️ Simulate Deficit
            </button>
            <div className="h-8 w-8 rounded-full bg-purple-900 border border-purple-500 flex items-center justify-center text-sm font-bold">
              PS
            </div>
          </div>
        </header>

        {/* Workspace Panels */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6">
          {materialDeficit && (
            <div className="p-4 bg-purple-950/20 border border-purple-500/40 rounded-lg flex items-start justify-between animate-in fade-in slide-in-from-top-4">
              <div>
                <h3 className="text-purple-400 font-bold flex items-center gap-2">
                  🔮 Supply Disruption Warning: Inventory Depletion
                </h3>
                <p className="text-purple-200/70 text-sm mt-1">
                  Euro-Components NV reported zero stock allocation. Safety stock buffers will hit critical floor limits in 5 days.
                </p>
              </div>
              <span className="text-xs text-purple-400 font-mono bg-purple-950 border border-purple-900 px-2 py-1 rounded">Sourcing Action Required</span>
            </div>
          )}

          {/* Supplier Table Data Grid */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
              <h2 className="font-semibold text-gray-300">Active Supply Contracts</h2>
              <span className="text-xs text-gray-500">{contracts.length} Master Service Agreements Active</span>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-950/50 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-medium">Vendor Name</th>
                  <th className="p-4 font-medium">Material Component Category</th>
                  <th className="p-4 font-medium">Fulfillment Rate</th>
                  <th className="p-4 font-medium">Risk Index</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-800">
                {contracts.map((contract) => (
                  <tr key={contract.id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="p-4 font-semibold text-gray-200">{contract.vendor}</td>
                    <td className="p-4 text-gray-400">{contract.category}</td>
                    <td className="p-4 font-mono text-green-400">{contract.fulfillment}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-xs border ${
                        contract.risk === 'CRITICAL RISK' ? 'bg-red-950 text-red-400 border-red-900 animate-pulse' :
                        contract.risk === 'STABLE' ? 'bg-yellow-950 text-yellow-400 border-yellow-900' :
                        'bg-green-950 text-green-400 border-green-900'
                      }`}>
                        {contract.risk}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleArchiveContract(contract.id)}
                        className="text-xs text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/80 border border-red-900/40 px-2 py-1 rounded transition-all"
                      >
                        Archive
                      </button>
                    </td>
                  </tr>
                ))}
                {contracts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500 italic">
                      No active procurement contracts found. Use "Add Master MSA Contract" to populate data.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* RIGHT PANEL: Sourcing Co-Pilot AI Chat */}
      <aside className="w-96 hidden lg:block shadow-2xl z-10">
        <VendorSidebar />
      </aside>

      {/* CREATE MODAL DIALOG POPUP */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-gray-100 mb-2">Onboard New Supplier Contract</h3>
            <p className="text-xs text-gray-400 mb-4">Initialize a legal Master Services Agreement manually into the cluster ledger.</p>
            
            <form onSubmit={handleAddContract} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Vendor Entity Name</label>
                <input 
                  type="text" 
                  required
                  value={newVendor}
                  onChange={(e) => setNewVendor(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Apex Manufacturing Inc"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Material Classification</label>
                <input 
                  type="text" 
                  required
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Lithium-Ion Battery Packs"
                />
              </div>
              <div className="flex gap-2 justify-end pt-4 border-t border-gray-800">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Save Contract
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}