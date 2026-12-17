import { CircleAlert, PackageOpen } from 'lucide-react';
import type { ReactNode } from 'react';

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="state">
      <PackageOpen size={29} aria-hidden="true" />
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function LoadError({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="state" role="alert">
      <CircleAlert size={27} aria-hidden="true" />
      <h2>Не удалось загрузить данные</h2>
      <p>Попробуйте ещё раз через несколько секунд.</p>
      {onRetry
        ? <button className="button button-secondary" onClick={onRetry}>Повторить попытку</button>
        : <a className="button button-secondary" href="">Повторить попытку</a>}
    </div>
  );
}
