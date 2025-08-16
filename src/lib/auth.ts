import { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

export interface AuthUser extends User {
	email: string;
}

export async function signIn(email: string, password: string) {
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) throw error;
	return data;
}

export async function signOut() {
	const { error } = await supabase.auth.signOut();
	if (error) throw error;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
	const { data: { user }, error } = await supabase.auth.getUser();

	if (error) throw error;
	if (!user || !user.email) return null;

	return user as AuthUser;
}

export async function getSession() {
	const { data: { session }, error } = await supabase.auth.getSession();

	if (error) throw error;
	return session;
}

// Admin check - for personal website, any authenticated user is admin
export async function isAdmin(user: User | null): Promise<boolean> {
	if (!user?.email) return false;

	// For personal website: any authenticated user is considered admin
	// Users can only be created through Supabase dashboard or admin invitation
	return true;
}

export function redirectToLogin() {
	window.location.href = '/admin/login';
}

export function redirectToAdmin() {
	window.location.href = '/admin';
}
