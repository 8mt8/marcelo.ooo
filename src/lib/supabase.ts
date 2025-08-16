import { createBrowserClient } from '@supabase/ssr';
import { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl) {
	throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_URL');
}

if (!supabaseAnonKey) {
	throw new Error('Missing env.NEXT_PUBLIC_SUPABASE_ANON_KEY');
}

// Browser-side Supabase client that syncs auth via cookies for SSR/middleware
export const supabase = createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);

export const createClientComponentClient = () => {
	return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
};
