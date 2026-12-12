import DirectoryPage from '../../components/DirectoryPage.jsx';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Бренды' };

export default function BrandsPage() {
  return <DirectoryPage type="brands" title="Бренды" filter="brand" />;
}
