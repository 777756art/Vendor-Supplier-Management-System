import { useState } from 'react';
import { Vendor, Purchase } from '../types';
import { Trash2, Edit2, Phone, MapPin, Package } from 'lucide-react';
import { AddVendor } from './AddVendor';

interface VendorListProps {
  vendors: Vendor[];
  onDelete: (id: string) => void;
  onEdit: (vendor: Vendor) => void;
  purchases: Purchase[];
}

export function VendorList({ vendors, onDelete, purchases }: VendorListProps) {
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getVendorPurchaseCount = (vendorName: string) => {
    return purchases.filter(p => p.vendorName === vendorName).length;
  };

  const getVendorTotalSpent = (vendorName: string) => {
    return purchases
      .filter(p => p.vendorName === vendorName)
      .reduce((sum, p) => sum + (p.quantity * p.price), 0);
  };

  if (vendors.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-12 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Package className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Vendors Yet</h3>
        <p className="text-slate-500">Start by adding your first vendor to manage suppliers.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {editingVendor && (
        <AddVendor
          vendor={editingVendor}
          onAdd={() => {
            setEditingVendor(null);
          }}
          onCancel={() => setEditingVendor(null)}
        />
      )}

      <div className="grid grid-cols-1 gap-4">
        {vendors.map(vendor => (
          <div key={vendor.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="p-6 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpandedId(expandedId === vendor.id ? null : (vendor.id || null))}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">{vendor.name}</h3>
                  <div className="flex flex-col gap-2 mt-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{vendor.contactNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span className="line-clamp-1">{vendor.address}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-2xl font-bold text-green-600">{getVendorPurchaseCount(vendor.name)}</div>
                  <p className="text-xs text-slate-500">purchases</p>
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedId === vendor.id && (
              <div className="border-t border-slate-200 bg-slate-50 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Supplied Products</h4>
                    <div className="flex flex-wrap gap-2">
                      {vendor.products.length > 0 ? (
                        vendor.products.map((product, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                            {product}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-sm">No products listed</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Business Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Total Purchases:</span>
                        <span className="font-semibold text-slate-900">{getVendorPurchaseCount(vendor.name)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Total Amount:</span>
                        <span className="font-semibold text-slate-900">₹{getVendorTotalSpent(vendor.name).toFixed(2)}</span>
                      </div>
                      {vendor.email && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Email:</span>
                          <span className="font-semibold text-slate-900">{vendor.email}</span>
                        </div>
                      )}
                      {vendor.paymentTerms && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Payment Terms:</span>
                          <span className="font-semibold text-slate-900">{vendor.paymentTerms}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 border-t border-slate-200 pt-6">
                  <button
                    onClick={() => setEditingVendor(vendor)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex-1"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete ${vendor.name}?`)) {
                        onDelete(vendor.id!);
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
