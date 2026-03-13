import { useState } from 'react';
import { Vendor, Purchase } from '../types';
import { Download, TrendingUp } from 'lucide-react';

interface ReportsProps {
  vendors: Vendor[];
  purchases: Purchase[];
}

export function Reports({ vendors, purchases }: ReportsProps) {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  // Filter purchases by date range
  const filteredPurchases = purchases.filter(p => {
    const purchaseDate = new Date(p.purchaseDate);
    const startDate = new Date(dateRange.startDate);
    const endDate = new Date(dateRange.endDate);
    return purchaseDate >= startDate && purchaseDate <= endDate;
  });

  // Generate vendor-wise report
  const vendorReport = vendors.map(vendor => {
    const vendorPurchases = filteredPurchases.filter(p => p.vendorName === vendor.name);
    const totalAmount = vendorPurchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);
    const pendingAmount = vendorPurchases
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + (p.quantity * p.price), 0);

    return {
      vendorName: vendor.name,
      totalAmount,
      pendingAmount,
      paidAmount: totalAmount - pendingAmount,
      purchaseCount: vendorPurchases.length,
      lastPurchaseDate: vendorPurchases.length > 0
        ? new Date(Math.max(...vendorPurchases.map(p => new Date(p.purchaseDate).getTime()))).toLocaleDateString()
        : 'N/A',
    };
  }).filter(r => r.purchaseCount > 0).sort((a, b) => b.totalAmount - a.totalAmount);

  // Most supplied products
  const productReport = purchases.reduce((acc, p) => {
    const existing = acc.find(pr => pr.productName === p.productName);
    if (existing) {
      existing.quantity += p.quantity;
      existing.count += 1;
      existing.totalCost += p.quantity * p.price;
    } else {
      acc.push({
        productName: p.productName,
        quantity: p.quantity,
        count: 1,
        totalCost: p.quantity * p.price,
      });
    }
    return acc;
  }, [] as any[]).sort((a, b) => b.count - a.count);

  // Summary stats
  const totalSpent = filteredPurchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);
  const totalPending = filteredPurchases
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + (p.quantity * p.price), 0);
  const totalPaid = filteredPurchases
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + (p.quantity * p.price), 0);

  const handleExportReport = () => {
    let csv = 'Vendor and Supplier Management Report\n';
    csv += `Generated on: ${new Date().toLocaleString()}\n`;
    csv += `Date Range: ${dateRange.startDate} to ${dateRange.endDate}\n\n`;

    csv += 'VENDOR-WISE SUMMARY\n';
    csv += 'Vendor,Total Amount,Pending,Paid,Purchases\n';
    vendorReport.forEach(r => {
      csv += `${r.vendorName},${r.totalAmount.toFixed(2)},${r.pendingAmount.toFixed(2)},${r.paidAmount.toFixed(2)},${r.purchaseCount}\n`;
    });

    csv += '\n\nTOP PRODUCTS\n';
    csv += 'Product,Quantity,Count,Total Cost\n';
    productReport.slice(0, 10).forEach(p => {
      csv += `${p.productName},${p.quantity},${p.count},${p.totalCost.toFixed(2)}\n`;
    });

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', `supplier-report-${new Date().toISOString().split('T')[0]}.csv`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Reports & Analytics</h2>
        <button
          onClick={handleExportReport}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Date Range Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Filter by Date Range</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">From Date</label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">To Date</label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Spent</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">₹{totalSpent.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">Pending Payments</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">₹{totalPending.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm font-medium">Amount Paid</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">₹{totalPaid.toFixed(2)}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Vendor-wise Report */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-blue-50 border-b border-blue-200 p-6">
          <h3 className="text-lg font-bold text-slate-900">Vendor-wise Summary</h3>
          <p className="text-sm text-slate-600 mt-1">Total vendors with purchases: {vendorReport.length}</p>
        </div>

        {vendorReport.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No data available for the selected date range
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Vendor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Total Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Paid</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Pending</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Purchases</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Last Purchase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {vendorReport.map((report, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{report.vendorName}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">₹{report.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-green-600 font-medium">₹{report.paidAmount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-orange-600 font-medium">₹{report.pendingAmount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-slate-900">{report.purchaseCount}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{report.lastPurchaseDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Most Frequently Supplied Products */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-purple-50 border-b border-purple-200 p-6">
          <h3 className="text-lg font-bold text-slate-900">Most Frequently Supplied Products</h3>
          <p className="text-sm text-slate-600 mt-1">Top products by number of purchases</p>
        </div>

        {productReport.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No purchase data available
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {productReport.slice(0, 10).map((product, idx) => {
              const percentage = (product.count / purchases.length) * 100;
              return (
                <div key={idx} className="p-6 hover:bg-slate-50">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-900">{product.productName}</h4>
                    <span className="text-sm font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {product.count} purchases
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600">Total Quantity</p>
                      <p className="text-lg font-semibold text-slate-900">{product.quantity}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Total Cost</p>
                      <p className="text-lg font-semibold text-slate-900">₹{product.totalCost.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Frequency</p>
                      <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-purple-500 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
