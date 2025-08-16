'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminTestPage() {
  const [status, setStatus] = useState('');
  const [user, setUser] = useState<any>(null);

  const testLogin = async () => {
    setStatus('Logging in...');
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: 'tmarcelo630@gmail.com',
        password: 'marcelo.ooo'
      });

      if (error) {
        setStatus(`Login failed: ${error.message}`);
        return;
      }

      setStatus('Login successful! Checking session...');
      setUser(data.user);

      // Check current session
      const { data: session } = await supabase.auth.getSession();
      
      if (session.session) {
        setStatus('Session active! You can now access admin pages.');
        
        // Try manual redirect after a short delay
        setTimeout(() => {
          window.location.href = '/admin';
        }, 2000);
      }
    } catch (err) {
      setStatus(`Error: ${err}`);
    }
  };

  const checkSession = async () => {
    const { data: session } = await supabase.auth.getSession();
    if (session.session) {
      setStatus('Session is active!');
      setUser(session.session.user);
    } else {
      setStatus('No active session');
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setStatus('Logged out');
    setUser(null);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Admin Login Test</h1>
      
      <div className="space-y-4">
        <div className="bg-gray-100 p-4 rounded">
          <p className="font-medium">Status: {status || 'Ready'}</p>
        </div>

        {user && (
          <div className="bg-green-100 p-4 rounded">
            <p className="font-medium">Logged in as: {user.email}</p>
            <p className="text-sm">ID: {user.id}</p>
          </div>
        )}

        <div className="flex gap-4">
          <button 
            onClick={testLogin}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Test Login
          </button>
          
          <button 
            onClick={checkSession}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Check Session
          </button>
          
          <button 
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>

          <a 
            href="/admin"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 inline-block"
          >
            Go to Admin (Manual)
          </a>
        </div>
      </div>
    </div>
  );
}