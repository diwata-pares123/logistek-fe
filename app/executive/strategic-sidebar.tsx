'use client';
import { useState } from 'react';

type StrategicMessage = {
  id: number;
  role: 'user' | 'agent' | 'system';
  content: string;
  isProposalReady?: boolean;
  proposalDetails?: { initiative: string; capEx: string; roi: string };
};

export default function StrategicSidebar() {
  const [messages, setMessages] = useState<StrategicMessage[]>([
    { id: 1, role: 'system', content: 'Executive Strategy AI Initialized. Monitoring global P&L and macro risks.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: StrategicMessage = { id: Date.now(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          role: 'agent',
          content: 'Analysis complete. The recent Pacific delays have cost $2.4M this quarter. To mitigate future risk, I recommend opening a secondary consolidation hub in Vietnam. Draft proposal ready for board approval.',
          isProposalReady: true,
          proposalDetails: { initiative: 'Vietnam Hub Expansion', capEx: '$5,200,000', roi: '18 Months' }
        }
      ]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
      <div className="p-4 border-b border-gray-800 bg-gray-900/50">
        <h2 className="font-semibold text-emerald-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Strategic Advisor AI
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg text-sm ${
                msg.role === 'user' ? 'bg-emerald-700 text-white' : 
                msg.role === 'system' ? 'bg-gray-800 text-gray-500 text-xs text-center mx-auto' : 
                'bg-gray-800 text-gray-200 border border-gray-700'
              }`}
            >
              {msg.content}
            </div>

            {msg.isProposalReady && msg.proposalDetails && (
              <div className="mt-3 p-4 bg-gray-950 border border-emerald-500/30 rounded-lg w-full max-w-[85%] space-y-3">
                <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wide">CapEx Proposal Generated</div>
                <div className="text-xs space-y-1 text-gray-400">
                  <p><strong className="text-gray-200">Initiative:</strong> {msg.proposalDetails.initiative}</p>
                  <p><strong className="text-gray-200">Capital Required:</strong> {msg.proposalDetails.capEx}</p>
                  <p><strong className="text-gray-200">Est. Payback Period:</strong> {msg.proposalDetails.roi}</p>
                </div>
                <div className="flex gap-2 pt-1">
                  <button className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2 rounded font-semibold transition-colors">
                    Authorize Budget
                  </button>
                  <button className="px-3 bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs rounded border border-gray-700 transition-colors">
                    Review
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="text-emerald-500/70 text-xs flex items-center gap-1">
            Running Monte Carlo risk simulations <span className="animate-bounce">.</span><span className="animate-bounce delay-75">.</span><span className="animate-bounce delay-150">.</span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-800 bg-gray-950">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for P&L impact or macro strategy..."
            className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Analyze
          </button>
        </form>
      </div>
    </div>
  );
}