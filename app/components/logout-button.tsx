'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    // BACKEND READY: We will clear the session token here later
    router.push('/');
  };

  return (
    <button 
      onClick={handleLogout}
      className="text-xs bg-gray-800 hover:bg-red-900/80 border border-gray-700 hover:border-red-800 text-gray-300 hover:text-red-200 px-3 py-1.5 rounded transition-colors ml-2"
    >
      Sign Out
    </button>
  );
}