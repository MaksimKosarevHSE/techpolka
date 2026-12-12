import DirectoryPage from '../../components/DirectoryPage.jsx';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Категории' };

export default function CategoriesPage() {
  return <DirectoryPage type="categories" title="Категории" filter="category" />;
}
