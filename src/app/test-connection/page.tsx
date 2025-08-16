'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function TestConnectionPage() {
  const [status, setStatus] = useState<{
    connected: boolean;
    url: string;
    hasAnon: boolean;
    error?: string;
  } | null>(null);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      // Test basic connection
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      
      console.log('Testing connection to:', url);
      console.log('Has anon key:', !!anon);

      // Try a simple query
      const { data, error } = await supabase.from('timeline_entries').select('count', { count: 'exact', head: true });
      
      if (error) {
        throw error;
      }

      setStatus({
        connected: true,
        url: url || 'missing',
        hasAnon: !!anon,
      });
    } catch (error) {
      console.error('Connection test failed:', error);
      setStatus({
        connected: false,
        url: process.env.NEXT_PUBLIC_SUPABASE_URL || 'missing',
        hasAnon: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  if (!status) {
    return <div className="p-8">Testing connection...</div>;
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Supabase Connection Test</h1>
      
      <div className="space-y-4">
        <div className={`p-4 rounded-lg ${status.connected ? 'bg-green-100' : 'bg-red-100'}`}>
          <h2 className="font-semibold">Connection Status: {status.connected ? '✅ Connected' : '❌ Failed'}</h2>
        </div>
        
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="font-medium mb-2">Configuration:</h3>
          <ul className="space-y-1 text-sm">
            <li><strong>URL:</strong> {status.url}</li>
            <li><strong>Has Anon Key:</strong> {status.hasAnon ? '✅' : '❌'}</li>
          </ul>
        </div>
        
        {status.error && (
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-medium text-red-800 mb-2">Error:</h3>
            <pre className="text-sm text-red-700">{status.error}</pre>
          </div>
        )}
      </div>
      
      <div className="mt-6">
        <button 
          onClick={testConnection}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Test Again
        </button>
      </div>
    </div>
  );
}