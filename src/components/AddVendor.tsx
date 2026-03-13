import { useState, useEffect } from 'react';
import { Vendor } from '../types';
import { X } from 'lucide-react';

interface AddVendorProps {
  vendor?: Vendor;
  onAdd: (vendor: Vendor) => void;
  onCancel: () => void;
}

export function AddVendor({ vendor, onAdd, onCancel }: AddVendorProps) {
  const [formData, setFormData] = useState<Vendor>({
    name: '',
    contactNumber: '',
    address: '',
    products: [],
    email: '',
    paymentTerms: '',
  });
  const [productInput, setProductInput] = useState('');

  useEffect(() => {
    if (vendor) {
      setFormData(vendor);
    }
  }, [vendor]);

  const handleAddProduct = () => {
    if (productInput.trim() && !formData.products.includes(productInput.trim())) {
      setFormData({
        ...formData,
        products: [...formData.products, productInput.trim()],
      });
      setProductInput('');
    }
  };

  const handleRemoveProduct = (index: number) => {
    setFormData({
      ...formData,
      products: formData.products.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.contactNumber.trim() || !formData.address.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    onAdd({
      ...formData,
      id: formData.id,
    });
    setFormData({
      name: '',
      contactNumber: '',
      address: '',
      products: [],
      email: '',
      paymentTerms: '',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{vendor ? 'Edit Vendor' : 'Add New Vendor'}</h2>
          <button
            onClick={onCancel}
            className="p-1 hover:bg-green-600 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Vendor Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Vendor Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter vendor name"
              required
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.contactNumber}
              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter phone number"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter email address"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Address <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter vendor address"
              rows={3}
              required
            />
          </div>

          {/* Products Section */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Supplied Products
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={productInput}
                onChange={(e) => setProductInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddProduct();
                  }
                }}
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter product name"
              />
              <button
                type="button"
                onClick={handleAddProduct}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                Add
              </button>
            </div>

            {/* Product Tags */}
            <div className="flex flex-wrap gap-2">
              {formData.products.map((product, index) => (
                <div key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {product}
                  <button
                    type="button"
                    onClick={() => handleRemoveProduct(index)}
                    className="hover:text-blue-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Terms */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">
              Payment Terms (optional)
            </label>
            <input
              type="text"
              value={formData.paymentTerms || ''}
              onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="e.g., Net 30 days, COD"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              type="submit"
              className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              {vendor ? 'Update Vendor' : 'Add Vendor'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-slate-300 hover:bg-slate-400 text-slate-900 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
