import { useState } from 'react';
import { Vendor, Purchase } from '../types';
import { Trash2, Plus } from 'lucide-react';

interface PurchaseTrackingProps {
  vendors: Vendor[];
  purchases: Purchase[];
  onAddPurchase: (purchase: Purchase) => void;
  onDeletePurchase: (id: string) => void;
}

export function PurchaseTracking({
  vendors,
  purchases,
  onAddPurchase,
  onDeletePurchase,
}: PurchaseTrackingProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Purchase>({
    productName: '',
    quantity: 0,
    price: 0,
    vendorName: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    status: 'pending',
    notes: '',
  });

  const handleAddPurchase = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.productName.trim() ||
      !formData.vendorName ||
      formData.quantity <= 0 ||
      formData.price <= 0
    ) {
      alert('Please fill in all required fields with valid values');
      return;
    }

    onAddPurchase(formData);
    setFormData({
      productName: '',
      quantity: 0,
      price: 0,
      vendorName: '',
      purchaseDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      notes: '',
    });
    setShowForm(false);
  };

  const pendingPurchases = purchases.filter(p => p.status === 'pending');
  const paidPurchases = purchases.filter(p => p.status === 'paid');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Purchase Tracking</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Record Purchase
        </button>
      </div>

      {/* Add Purchase Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Record New Purchase</h3>
          <form onSubmit={handleAddPurchase} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Vendor Select */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Vendor <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.vendorName}
                  onChange={(e) => setFormData({ ...formData, vendorName: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a vendor</option>
                  {vendors.map(vendor => (
                    <option key={vendor.id} value={vendor.name}>
                      {vendor.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter product name"
                  required
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.quantity || ''}
                  onChange={(e) => setFormData({ ...formData, quantity: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter quantity"
                  step="0.01"
                  required
                />
              </div>

              {/* Price per Unit */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Price per Unit (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter price"
                  step="0.01"
                  required
                />
              </div>

              {/* Purchase Date */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Purchase Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Payment Status */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Payment Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'paid' | 'pending' | 'partial' })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="partial">Partial</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes || ''}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add any notes about this purchase"
                rows={2}
              />
            </div>

            {/* Total Amount Display */}
            <div className="bg-slate-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-900">Total Amount:</span>
                <span className="text-2xl font-bold text-blue-600">
                  ₹{((formData.quantity || 0) * (formData.price || 0)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <button
                type="submit"
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Record Purchase
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-slate-300 hover:bg-slate-400 text-slate-900 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Pending Purchases */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-orange-50 border-b border-orange-200 p-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
            Pending Payments ({pendingPurchases.length})
          </h3>
        </div>

        {pendingPurchases.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No pending payments
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Vendor</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Qty</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pendingPurchases.map(purchase => (
                  <tr key={purchase.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">{purchase.productName}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{purchase.vendorName}</td>
                    <td className="px-6 py-4 text-sm text-slate-900">{purchase.quantity}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                      ₹{(purchase.quantity * purchase.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(purchase.purchaseDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => {
                          if (confirm('Delete this purchase?')) {
                            onDeletePurchase(purchase.id!);
                          }
                        }}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Paid Purchases */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-green-50 border-b border-green-200 p-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Paid Purchases ({paidPurchases.length})
          </h3>
        </div>

        {paidPurchases.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No paid purchases yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Vendor</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Qty</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {paidPurchases.map(purchase => (
                  <tr key={purchase.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-900 font-medium">{purchase.productName}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{purchase.vendorName}</td>
                    <td className="px-6 py-4 text-sm text-slate-900">{purchase.quantity}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                      ₹{(purchase.quantity * purchase.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(purchase.purchaseDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => {
                          if (confirm('Delete this purchase?')) {
                            onDeletePurchase(purchase.id!);
                          }
                        }}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
