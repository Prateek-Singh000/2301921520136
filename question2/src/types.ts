export interface Product {
  id: string;
  productName: string;
  price: number;
  rating: number;
  discount: number;
  availability: string;
  company: string;
}

export interface PaginatedResponse {
  total: number;
  page: number;
  per_page: number;
  products: Product[];
}