import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page state">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь к каталогу.</p>
      <Link href="/" className="button button-primary" prefetch={false}>В каталог</Link>
    </div>
  );
}
