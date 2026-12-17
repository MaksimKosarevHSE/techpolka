import type { Metadata } from 'next';
import Link from 'next/link';
import { Cpu, LayoutDashboard } from 'lucide-react';
import type { ReactNode } from 'react';
import '../shared/base.css';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Техполка — каталог компьютерной техники', template: '%s | Техполка' },
  description: 'Каталог ноутбуков, мониторов и периферии.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <div className="container header-content">
            <Link href="/" className="logo" prefetch={false}>
              <span className="logo-icon"><Cpu size={21} aria-hidden="true" /></span>
              Техполка<span className="logo-dot">.</span>
            </Link>
            <nav className="public-nav" aria-label="Разделы каталога">
              <Link href="/" prefetch={false}>Каталог</Link>
              <Link href="/categories" prefetch={false}>Категории</Link>
              <Link href="/brands" prefetch={false}>Бренды</Link>
            </nav>
            <a className="button button-secondary header-admin" href="/admin/">
              <LayoutDashboard size={16} aria-hidden="true" /> Админка
            </a>
          </div>
        </header>
        <main className="container main">{children}</main>
        <footer className="container footer">Техполка · Учебный каталог</footer>
      </body>
    </html>
  );
}
