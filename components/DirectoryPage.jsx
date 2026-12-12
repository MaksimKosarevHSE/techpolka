import Link from 'next/link';
import { ArrowUpRight, Layers3, Tag } from 'lucide-react';
import { api } from '../lib/api.js';
import { EmptyState, LoadError } from '../shared/States.jsx';

export default async function DirectoryPage({ type, title, filter }) {
  const records = await api(`/${type}`).catch(() => null);
  const Icon = type === 'categories' ? Layers3 : Tag;
  return (
    <div className="page">
      <header className="page-heading"><h1>{title}</h1></header>
      {!records && <LoadError />}
      {records?.length === 0 && <EmptyState title="Записей пока нет" />}
      {records?.length > 0 && (
        <div className="directory-grid">
          {records.map((record) => (
            <article key={record.id} className="directory-card">
              <div className="directory-icon"><Icon size={22} aria-hidden="true" /></div>
              <h2>{record.name}</h2>
              <p>{record.description}</p>
              <Link href={`/?${filter}=${record.id}#catalog`} className="back-link" prefetch={false}>
                Смотреть товары <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
