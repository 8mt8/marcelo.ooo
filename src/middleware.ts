import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
	let response = NextResponse.next({
		request: {
			headers: request.headers,
		},
	});

	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				get(name: string) {
					return request.cookies.get(name)?.value;
				},
				set(name: string, value: string, options: CookieOptions) {
					response.cookies.set({ name, value, ...options });
				},
				remove(name: string, options: CookieOptions) {
					response.cookies.set({ name, value: '', ...options });
				},
			},
		}
	);

	// Refresh session if expired - required for Server Components
	await supabase.auth.getSession();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	// Protect admin routes
	if (request.nextUrl.pathname.startsWith('/admin')) {
		// Allow access to login page
		if (request.nextUrl.pathname === '/admin/login') {
			// If already authenticated, redirect to admin dashboard
			if (user) {
				const redirectResponse = NextResponse.redirect(new URL('/admin', request.url));
				redirectResponse.headers.set('x-middleware-cache', 'no-cache');
				// ensure cookies set above are applied to redirect response
				response.cookies.getAll().forEach((c) => redirectResponse.cookies.set(c));
				return redirectResponse;
			}
			return response;
		}

		// For all other admin routes, require authentication
		if (!user) {
			const redirectResponse = NextResponse.redirect(new URL('/admin/login', request.url));
			redirectResponse.headers.set('x-middleware-cache', 'no-cache');
			response.cookies.getAll().forEach((c) => redirectResponse.cookies.set(c));
			return redirectResponse;
		}
	}

	return response;
}

export const config = {
	matcher: ['/admin/:path*'],
};
