'use client';
import { useState } from 'react';

type Message = {
  id: number;
  role: 'user' | 'agent' | 'system';
  content: string;
  isActionable?: boolean;
};

export default function ChatSidebar() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'system', content: 'Agentic AI Engine Initialized. Monitoring global supply chain events.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // TODO: Connect to Python FastAPI (/api/chat) endpoint here
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { 
          id: Date.now(), 
          role: 'agent', 
          content: 'I have analyzed the disruption. Rerouting via alternative supplier A will save $45,000 in late penalties. Do you approve this contract execution?',
          isActionable: true
        }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800">
      <div className="p-4 border-b border-gray-800 bg-gray-900/50 flex justify-between items-center">
        <h2 className="font-semibold text-blue-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Logix Co-Pilot
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg text-sm ${
                msg.role === 'user' ? 'bg-blue-600 text-white' : 
                msg.role === 'system' ? 'bg-gray-800 text-gray-400 text-xs text-center mx-auto' : 
                'bg-gray-800 text-gray-200 border border-gray-700'
              }`}
            >
              {msg.content}
            </div>
            
            {/* Human-in-the-Loop Action Cards */}
            {msg.isActionable && (
              <div className="mt-2 flex gap-2 w-full max-w-[85%]">
                <button className="flex-1 bg-green-600 hover:bg-green-500 text-white text-xs py-2 rounded transition-colors">
                  Approve Reroute
                </button>
                <button className="flex-1 bg-red-900/50 hover:bg-red-800 text-red-200 border border-red-800 text-xs py-2 rounded transition-colors">
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="text-gray-500 text-xs flex items-center gap-1">
            Agent is typing <span className="animate-bounce">.</span><span className="animate-bounce delay-75">.</span><span className="animate-bounce delay-150">.</span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-800 bg-gray-950">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Instruct the agent..."
            className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}