import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Cpu } from 'lucide-react';
import AdminPanel from './AdminPanel';
import '../../shared/base.css';
import './styles.css';

const directStorefrontUrl = import.meta.env.VITE_STOREFRONT_URL || 'http://127.0.0.1:3000';
const storefrontUrl = window.location.pathname.startsWith('/admin/') ? '/' : directStorefrontUrl;

const root = document.getElementById('root');
if (!root) throw new Error('Контейнер админки не найден.');

createRoot(root).render(
  <div className="admin-app">
    <header className="site-header">
      <div className="container header-content">
        <a className="logo" href="./">
          <span className="logo-icon"><Cpu size={21} aria-hidden="true" /></span>
          Техполка<span className="logo-dot">.</span>
        </a>
        <a className="button button-secondary" href={storefrontUrl}>
          На витрину <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
    <main className="container main"><AdminPanel /></main>
  </div>,
);
