import { useState } from 'react';
import type { SubmitEvent } from 'react';
import type { CatalogRecord, DirectoryRecord, DirectoryType } from '../../shared/catalog';
import { api } from './api';

interface RecordFormProps {
  type: DirectoryType | 'products';
  record: CatalogRecord | null;
  categories: DirectoryRecord[];
  brands: DirectoryRecord[];
  onSaved: (record: CatalogRecord) => void;
  onCancel: () => void;
}

export default function RecordForm({ type, record, categories, brands, onSaved, onCancel }: RecordFormProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isProduct = type === 'products';
  const product = record && 'price' in record ? record : null;
  const missingDirectories = isProduct && (!categories.length || !brands.length);

  async function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const commonFields = { name: fields.get('name'), description: fields.get('description') };
    const data = isProduct ? {
      ...commonFields,
      price: Number(fields.get('price')),
      categoryId: Number(fields.get('categoryId')),
      brandId: Number(fields.get('brandId')),
      specifications: fields.get('specifications'),
      imageUrl: fields.get('imageUrl'),
      inStock: fields.has('inStock'),
    } : commonFields;

    setSaving(true);
    setError('');
    try {
      const saved = await api<CatalogRecord>(record ? `/${type}/${record.id}` : `/${type}`, {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(data),
      });
      onSaved(saved);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Не удалось сохранить запись.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="editor" aria-labelledby="form-title">
      <h2 id="form-title">{record ? 'Редактирование записи' : 'Новая запись'}</h2>
      {missingDirectories && <p className="form-error">Сначала добавьте хотя бы одну категорию и один бренд.</p>}
      <form onSubmit={save}>
        <fieldset disabled={saving} className="form-fields">
          <label>
            Название
            <input name="name" defaultValue={record?.name} required maxLength={100} />
          </label>
          <label>
            Описание
            <textarea name="description" defaultValue={record?.description} required maxLength={3000} rows={3} />
          </label>
          {isProduct && (
            <>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="category-id">Категория</label>
                  <select id="category-id" name="categoryId" defaultValue={product?.categoryId ?? ''} required>
                    <option value="" disabled>Выберите категорию</option>
                    {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="brand-id">Бренд</label>
                  <select id="brand-id" name="brandId" defaultValue={product?.brandId ?? ''} required>
                    <option value="" disabled>Выберите бренд</option>
                    {brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </div>
              </div>
              <label>
                Цена в рублях
                <input name="price" type="number" min="1" max="10000000" step="1" defaultValue={product?.price} required />
              </label>
              <label>
                Характеристики
                <textarea name="specifications" defaultValue={product?.specifications} maxLength={2000} rows={3}
                  placeholder="Каждая характеристика с новой строки" />
              </label>
              <label>
                Фото (необязательно)
                <input name="imageUrl" inputMode="url" defaultValue={product?.imageUrl} maxLength={500} placeholder="https://…" />
              </label>
              <label className="checkbox-label">
                <input name="inStock" type="checkbox" defaultChecked={product?.inStock ?? true} /> Товар в наличии
              </label>
            </>
          )}
        </fieldset>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={saving || missingDirectories}>
            {saving ? 'Сохранение…' : 'Сохранить'}
          </button>
          <button type="button" className="button button-secondary" onClick={onCancel} disabled={saving}>Отмена</button>
        </div>
      </form>
    </section>
  );
}
