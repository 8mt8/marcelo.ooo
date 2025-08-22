'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const navigation = [
	{ name: 'Timeline', href: '/' },
	{ name: 'Projects', href: '/projects' },
	{ name: 'Recommendations', href: '/recommendations' },
	{ name: 'Ideas', href: '/ideas' },
];

export function Header() {
	const pathname = usePathname();

	return (
		<header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-900/80">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="flex h-16 items-center justify-between">
					{/* Logo/Brand */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
					>
						<Link
							href="/"
							className="text-xl font-bold text-brand-600 dark:text-brand-400"
						>
							marcelo.ooo
						</Link>
					</motion.div>

					{/* Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						{navigation.map((item) => {
							const isActive = pathname === item.href;
							return (
								<Link
									key={item.name}
									href={item.href as any}
									className={`relative px-3 py-2 text-sm font-medium transition-colors ${
										isActive
											? 'text-brand-600 dark:text-brand-400'
											: 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
									}`}
								>
									{item.name}
									{isActive && (
										<motion.div
											layoutId="active-nav"
											className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 dark:bg-brand-400"
											initial={false}
											transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
										/>
									)}
								</Link>
							);
						})}
					</nav>

					{/* Theme Toggle */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
					>
						<ThemeToggle />
					</motion.div>

					{/* Mobile Navigation Button */}
					<button className="md:hidden p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
						<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
						</svg>
					</button>
				</div>
			</div>
		</header>
	);
}
