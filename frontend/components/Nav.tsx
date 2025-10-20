"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import ThemeToggle from './ThemeToggle';

export default function Nav() {
  const pathname = usePathname();
  const tabs = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/sprint', label: 'Sprint' },
    { href: '/risks', label: 'Risks' },
    { href: '/servers', label: 'Servers' },
    { href: '/planning', label: 'Planning' },
    { href: '/calendar', label: 'Calendar' },
    { href: '/workspace', label: 'Workspace' },
    { href: '/agents', label: 'Agents' },
    { href: '/release', label: 'Release' },
    { href: '/config', label: 'Config' }
  ];
  return (
    <nav className="w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-sm font-semibold tracking-tight">AI Delivery Office</div>
        <div className="flex items-center gap-3 text-sm">
          {tabs.map((t) => (
            <Link key={t.href} href={t.href} className={clsx('px-2 py-1 rounded hover:bg-gray-100', pathname === t.href && 'bg-gray-900 text-white hover:bg-gray-900')}>
              {t.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}


