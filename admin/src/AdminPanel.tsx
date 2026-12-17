import { useEffect, useState } from 'react';
import { Layers3, Package, Pencil, Plus, Tag } from 'lucide-react';
import { formatPrice } from '../../shared/format';
import { StockStatus } from '../../shared/StockStatus';
import { EmptyState, LoadError } from '../../shared/States';
import type { CatalogRecord, DirectoryRecord } from '../../shared/catalog';
import { api } from './api';
import RecordForm from './RecordForm';

const sections = {
  products: { title: 'Товары', add: 'Добавить товар', Icon: Package },
  categories: { title: 'Категории', add: 'Добавить категорию', Icon: Layers3 },
  brands: { title: 'Бренды', add: 'Добавить бренд', Icon: Tag },
};

type Section = keyof typeof sections;
const sectionNames = Object.keys(sections) as Section[];

interface AdminData {
  records: CatalogRecord[];
  categories: DirectoryRecord[];
  brands: DirectoryRecord[];
}

interface RecordListProps {
  records: CatalogRecord[];
  isProduct: boolean;
  onEdit: (record: CatalogRecord) => void;
}

function RecordList({ records, isProduct, onEdit }: RecordListProps) {
  if (!records.length) return <EmptyState title="Записей пока нет" />;

  return (
    <div className="table-wrap">
      <table className="record-table">
        <thead>
          <tr>
            <th scope="col">Название</th>
            {isProduct && <th scope="col">Цена</th>}
            {isProduct && <th scope="col">Наличие</th>}
            <th scope="col"><span className="sr-only">Действия</span></th>
          </tr>
        </thead>
        <tbody>
          {records.map((item) => {
            const product = 'category' in item ? item : undefined;
            return (
              <tr key={item.id}>
                <td>
                  <strong>{item.name}</strong>
                  {product && <small>{product.category.name} · {product.brand.name}</small>}
                </td>
                {product && <td className="table-price">{formatPrice(product.price)}</td>}
                {product && <td><StockStatus inStock={product.inStock} /></td>}
                <td className="table-action">
                  <button className="button button-secondary" onClick={() => onEdit(item)}
                    aria-label={`Редактировать ${item.name}`}>
                    <Pencil size={15} aria-hidden="true" /> <span>Изменить</span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function AdminSection({ type }: { type: Section }) {
  const [data, setData] = useState<AdminData | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [editor, setEditor] = useState<{ record: CatalogRecord | null } | null>(null);
  const [notice, setNotice] = useState('');
  const isProduct = type === 'products';

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    Promise.all([
      api<CatalogRecord[]>(`/${type}`, options),
      isProduct ? api<DirectoryRecord[]>('/categories', options) : [],
      isProduct ? api<DirectoryRecord[]>('/brands', options) : [],
    ]).then(([records, categories, brands]) => {
      setData({ records, categories, brands });
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });

    return () => controller.abort();
  }, [type, isProduct, attempt]);

  function openForm(record: CatalogRecord | null) {
    setNotice('');
    setEditor({ record });
  }

  function saved(record: CatalogRecord) {
    setData((current) => current && ({
      ...current,
      records: editor?.record
        ? current.records.map((item) => item.id === record.id ? record : item)
        : [...current.records, record],
    }));
    setNotice(`Запись «${record.name}» сохранена.`);
    setEditor(null);
  }

  function retry() {
    setFailed(false);
    setAttempt((value) => value + 1);
  }

  return (
    <section className="admin-section">
      <div className="section-heading">
        <h2>{sections[type].title}</h2>
        <button className="button button-primary" disabled={!data || !!editor} onClick={() => openForm(null)}>
          <Plus size={18} aria-hidden="true" /> {sections[type].add}
        </button>
      </div>
      {notice && <p className="form-success" role="status">{notice}</p>}
      {failed && <LoadError onRetry={retry} />}
      {!data && !failed && <p role="status" className="muted">Загрузка…</p>}
      {editor && data ? (
        <RecordForm key={editor.record?.id ?? 'new'} type={type} record={editor.record}
          categories={data.categories} brands={data.brands} onSaved={saved} onCancel={() => setEditor(null)} />
      ) : data && <RecordList records={data.records} isProduct={isProduct} onEdit={openForm} />}
    </section>
  );
}

export default function AdminPanel() {
  const [type, setType] = useState<Section>('products');

  return (
    <div className="page">
      <header className="page-heading"><h1>Админка</h1></header>
      <nav className="admin-nav" aria-label="Разделы админки">
        {sectionNames.map((key) => {
          const { title, Icon } = sections[key];
          return (
            <button key={key} className={`chip${key === type ? ' chip-active' : ''}`}
              onClick={() => setType(key)} aria-pressed={key === type}>
              <Icon size={17} aria-hidden="true" /> {title}
            </button>
          );
        })}
      </nav>
      <AdminSection key={type} type={type} />
    </div>
  );
}
