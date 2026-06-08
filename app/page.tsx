'use client';
import Link from 'next/link';

export default function CorporateLandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white p-6">
      <div className="max-w-3xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
          🚀 Next-Gen Autonomous Logistics Layer
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-200">
          Logix Co-Pilot
        </h1>
        
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Enterprise Multi-Hop Supply Chain Risk Mitigation Engine powered by stateful Agentic AI workflows.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="/login" 
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/20 text-center"
          >
            Enter Operational Console
          </Link>
          <Link 
            href="/signup" 
            className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-gray-300 font-semibold rounded-lg border border-gray-800 transition-all text-center"
          >
            Request System Access
          </Link>
        </div>
      </div>

      {/* Subtle bottom footer just for professional polish */}
      <footer className="absolute bottom-6 text-sm text-gray-600">
        Secured by Spring Boot Architecture & Python LangGraph Analytics Node.
      </footer>
    </div>
  );
}