import { useState } from 'react';
import { api } from './api.js';

export default function RecordForm({ type, record, categories, brands, onSaved, onCancel }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isProduct = type === 'products';
  const missingDirectories = isProduct && (!categories.length || !brands.length);

  async function save(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const data = { name: fields.get('name'), description: fields.get('description') };

    if (isProduct) {
      data.price = Number(fields.get('price'));
      data.categoryId = Number(fields.get('categoryId'));
      data.brandId = Number(fields.get('brandId'));
      data.specifications = fields.get('specifications');
      data.imageUrl = fields.get('imageUrl');
      data.inStock = fields.has('inStock');
    }

    setSaving(true);
    setError('');
    try {
      const saved = await api(record ? `/${type}/${record.id}` : `/${type}`, {
        method: record ? 'PUT' : 'POST',
        body: JSON.stringify(data),
      });
      onSaved(saved);
    } catch (requestError) {
      setError(requestError.message);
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
                  <select id="category-id" name="categoryId" defaultValue={record?.categoryId ?? ''} required>
                    <option value="" disabled>Выберите категорию</option>
                    {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="brand-id">Бренд</label>
                  <select id="brand-id" name="brandId" defaultValue={record?.brandId ?? ''} required>
                    <option value="" disabled>Выберите бренд</option>
                    {brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                  </select>
                </div>
              </div>
              <label>
                Цена в рублях
                <input name="price" type="number" min="1" max="10000000" step="1" defaultValue={record?.price} required />
              </label>
              <label>
                Характеристики
                <textarea name="specifications" defaultValue={record?.specifications} maxLength={2000} rows={3}
                  placeholder="Каждая характеристика с новой строки" />
              </label>
              <label>
                Фото (необязательно)
                <input name="imageUrl" inputMode="url" defaultValue={record?.imageUrl} maxLength={500} placeholder="https://…" />
              </label>
              <label className="checkbox-label">
                <input name="inStock" type="checkbox" defaultChecked={record?.inStock ?? true} /> Товар в наличии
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
