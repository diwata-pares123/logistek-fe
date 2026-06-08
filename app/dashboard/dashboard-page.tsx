'use client';
import LogoutButton from '../components/logout-button';
import { useState } from 'react';
import ChatSidebar from './chat-sidebar';

type Shipment = {
  id: string;
  trackingId: string;
  route: string;
  value: string;
  status: 'ON TIME' | 'DISRUPTED';
};

export default function DashboardPage() {
  const [disrupted, setDisrupted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State-driven data grid to support live ADD and DELETE actions
  const [shipments, setShipments] = useState<Shipment[]>([
    { id: '1', trackingId: 'SHP-4091', route: 'Shenzhen ➔ Los Angeles', value: '$1.2M', status: 'ON TIME' },
    { id: '2', trackingId: 'SHP-8922', route: 'Manila ➔ Rotterdam', value: '$850K', status: 'ON TIME' },
    { id: '3', trackingId: 'SHP-1024', route: 'Berlin ➔ New York', value: '$340K', status: 'ON TIME' },
  ]);

  // Form states for adding a new shipment
  const [newOrigin, setNewOrigin] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newValue, setNewValue] = useState('');

  const triggerSimulation = () => {
    setDisrupted(true);
    // Dynamically update the specific shipment in the state array
    setShipments(prev => prev.map(s => 
      s.trackingId === 'SHP-8922' ? { ...s, status: 'DISRUPTED' } : s
    ));
    // BACKEND READY: Send POST request to Spring Boot /simulate-crisis endpoint here
  };

  // CREATE: Function to manually log a new shipment
  const handleAddShipment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrigin || !newDestination || !newValue) return;

    // Generate a random tracking ID for realism
    const generatedTrackingId = `SHP-${Math.floor(1000 + Math.random() * 9000)}`;

    const freshShipment: Shipment = {
      id: Date.now().toString(),
      trackingId: generatedTrackingId,
      route: `${newOrigin} ➔ ${newDestination}`,
      value: newValue.startsWith('$') ? newValue : `$${newValue}`,
      status: 'ON TIME'
    };

    setShipments((prev) => [...prev, freshShipment]);
    setNewOrigin('');
    setNewDestination('');
    setNewValue('');
    setIsModalOpen(false); // Close modal
    // BACKEND READY: Trigger HTTP POST to Spring Boot
  };

  // DELETE: Function to archive/remove a shipment from the board
  const handleArchiveShipment = (id: string) => {
    setShipments((prev) => prev.filter(shipment => shipment.id !== id));
    // BACKEND READY: Trigger HTTP DELETE to Spring Boot
  };

  return (
    <div className="min-h-screen flex bg-gray-950 text-white overflow-hidden">
      
      {/* LEFT PANEL: Control Tower Data */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900/50">
          <h1 className="text-xl font-bold text-gray-200">Global Operations Ledger</h1>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded font-medium transition-colors"
            >
              ➕ Log Shipment
            </button>
            <button 
              onClick={triggerSimulation}
              className="text-xs bg-red-900/40 hover:bg-red-800 border border-red-800 text-red-200 px-3 py-1.5 rounded transition-colors"
            >
              ⚡ Simulate Weather Disruption
            </button>
            <div className="h-8 w-8 rounded-full bg-blue-900 border border-blue-500 flex items-center justify-center text-sm font-bold">
              AO
            </div>
            
            {/* NEW LOGOUT BUTTON ADDED HERE */}
            <LogoutButton />

          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {disrupted && (
            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-lg flex items-start justify-between animate-in fade-in slide-in-from-top-4">
              <div>
                <h3 className="text-red-400 font-bold flex items-center gap-2">
                  <span className="text-lg">⚠️</span> CRITICAL: Carrier Disruption Detected
                </h3>
                <p className="text-red-200/70 text-sm mt-1">Typhoon category 4 affecting Port of Manila. Shipment SHP-8922 halted. ETA delay: 14 days.</p>
              </div>
              <span className="text-xs text-red-400 font-mono bg-red-950 px-2 py-1 rounded border border-red-900">SLA at Risk</span>
            </div>
          )}

          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
              <h2 className="font-semibold text-gray-300">Active Shipments</h2>
              <span className="text-xs text-gray-500">{shipments.length} Transit Routes Active</span>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-950/50 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-medium">Tracking ID</th>
                  <th className="p-4 font-medium">Origin ➔ Destination</th>
                  <th className="p-4 font-medium">Value</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-800">
                {shipments.map((shipment) => (
                  <tr key={shipment.id} className={`transition-colors ${shipment.status === 'DISRUPTED' ? 'bg-red-900/10 hover:bg-red-900/20' : 'hover:bg-gray-800/50'}`}>
                    <td className="p-4 font-mono text-gray-300">{shipment.trackingId}</td>
                    <td className="p-4 text-gray-400">{shipment.route}</td>
                    <td className="p-4 text-gray-300">{shipment.value}</td>
                    <td className="p-4">
                      {shipment.status === 'DISRUPTED' ? (
                        <span className="px-2 py-1 rounded text-xs bg-red-900/30 text-red-400 border border-red-800 animate-pulse">DISRUPTED</span>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs bg-green-900/30 text-green-400 border border-green-800">ON TIME</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleArchiveShipment(shipment.id)}
                        className="text-xs text-gray-400 hover:text-gray-200 bg-gray-800 hover:bg-gray-700 border border-gray-700 px-2 py-1 rounded transition-all"
                      >
                        Archive
                      </button>
                    </td>
                  </tr>
                ))}
                {shipments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500 italic">
                      No active shipments. Use "Log Shipment" to populate the ledger.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* RIGHT PANEL: The Agentic Chat Sidebar */}
      <aside className="w-96 hidden lg:block shadow-2xl z-10">
        <ChatSidebar />
      </aside>

      {/* CREATE MODAL DIALOG POPUP */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-gray-100 mb-2">Log New Shipment</h3>
            <p className="text-xs text-gray-400 mb-4">Manually register a new freight route into the active tracking matrix.</p>
            
            <form onSubmit={handleAddShipment} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Origin</label>
                  <input 
                    type="text" 
                    required
                    value={newOrigin}
                    onChange={(e) => setNewOrigin(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Tokyo"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Destination</label>
                  <input 
                    type="text" 
                    required
                    value={newDestination}
                    onChange={(e) => setNewDestination(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Seattle"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Cargo Value (USD)</label>
                <input 
                  type="text" 
                  required
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 500K"
                />
              </div>
              <div className="flex gap-2 justify-end pt-4 border-t border-gray-800 mt-6">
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
                  Confirm Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}