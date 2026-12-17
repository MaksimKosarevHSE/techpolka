export interface DirectoryRecord {
  id: number;
  name: string;
  description: string;
}

export interface Product extends DirectoryRecord {
  price: number;
  specifications: string;
  imageUrl: string;
  inStock: boolean;
  categoryId: number;
  brandId: number;
  category: DirectoryRecord;
  brand: DirectoryRecord;
}

export type CatalogRecord = DirectoryRecord | Product;
export type DirectoryType = 'categories' | 'brands';
