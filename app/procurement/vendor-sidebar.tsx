'use client';
import { useState } from 'react';

type ProcurementMessage = {
  id: number;
  role: 'user' | 'agent' | 'system';
  content: string;
  isPOReady?: boolean;
  poDetails?: { vendor: string; cost: string; leadTime: string };
};

export default function VendorSidebar() {
  const [messages, setMessages] = useState<ProcurementMessage[]>([
    { id: 1, role: 'system', content: 'Procurement Strategy Node Active. Monitoring supplier capacity indexes.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ProcurementMessage = { id: Date.now(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // BACKEND READY: Hook this to FastAPI LangGraph for procurement routing
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: 'agent',
          content: 'Primary chip manufacturer is facing silcon deficits. I have sourced an alternative qualified Tier-2 vendor in Taiwan who can fulfill the deficit instantly. Contract draft is prepared below.',
          isPOReady: true,
          poDetails: { vendor: 'Apex Semiconductor Corp', cost: '$124,000', leadTime: '4 Days (Expedited)' }
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
      <div className="p-4 border-b border-gray-800 bg-gray-900/50">
        <h2 className="font-semibold text-purple-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          Sourcing Co-Pilot
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg text-sm ${
                msg.role === 'user' ? 'bg-purple-600 text-white' : 
                msg.role === 'system' ? 'bg-gray-800 text-gray-500 text-xs text-center mx-auto' : 
                'bg-gray-800 text-gray-200 border border-gray-700'
              }`}
            >
              {msg.content}
            </div>

            {/* Dynamic Purchase Order Authorization Card */}
            {msg.isPOReady && msg.poDetails && (
              <div className="mt-3 p-4 bg-gray-950 border border-purple-500/30 rounded-lg w-full max-w-[85%] space-y-3">
                <div className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wide">Draft Purchase Order Generated</div>
                <div className="text-xs space-y-1 text-gray-400">
                  <p><strong className="text-gray-200">Vendor:</strong> {msg.poDetails.vendor}</p>
                  <p><strong className="text-gray-200">Total Value:</strong> {msg.poDetails.cost}</p>
                  <p><strong className="text-gray-200">Lead Time:</strong> {msg.poDetails.leadTime}</p>
                </div>
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 bg-purple-600 hover:bg-purple-500 text-white text-xs py-2 rounded font-semibold transition-colors">
                    Issue Emergency PO
                  </button>
                  <button className="px-3 bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs rounded border border-gray-700 transition-colors">
                    Modify
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="text-purple-500/70 text-xs flex items-center gap-1">
            Analyzing optimal vendors <span className="animate-bounce">.</span><span className="animate-bounce delay-75">.</span><span className="animate-bounce delay-150">.</span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-800 bg-gray-950">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask agent to source materials or audit vendors..."
            className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Analyze
          </button>
        </form>
      </div>
    </div>
  );
}