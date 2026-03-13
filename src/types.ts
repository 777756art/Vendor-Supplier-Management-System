export interface Vendor {
  id?: string;
  name: string;
  contactNumber: string;
  address: string;
  products: string[];
  email?: string;
  paymentTerms?: string;
  createdAt?: string;
}

export interface Purchase {
  id?: string;
  productName: string;
  quantity: number;
  price: number;
  vendorName: string;
  vendorId?: string;
  purchaseDate: string;
  status: 'paid' | 'pending' | 'partial';
  notes?: string;
  createdAt?: string;
}

export interface Report {
  vendorName: string;
  totalPurchases: number;
  totalAmount: number;
  purchaseCount: number;
  lastPurchaseDate?: string;
}
