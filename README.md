# Vendor & Supplier Management System

A comprehensive web-based management system for small grocery shops to manage suppliers, track purchases, and maintain organized supplier records.

## 📋 Features

### 1. **Dashboard**
- Quick overview of key metrics:
  - Total number of vendors
  - Total number of purchases recorded
  - Total amount spent with suppliers
- Quick action buttons to add vendors or record purchases
- Recent purchase history at a glance

### 2. **Vendor Management**
- **Add New Vendors**: Register suppliers with:
  - Vendor name
  - Contact number
  - Email address
  - Physical address
  - List of products supplied
  - Payment terms

- **View Vendor Details**:
  - Expand vendor cards to see complete information
  - View supplied products
  - Check total purchases and spending with each vendor
  - Last purchase date tracking

- **Edit & Delete**: Modify or remove vendor information easily

### 3. **Purchase Tracking**
- **Record Purchases**: Log each purchase with:
  - Product name
  - Quantity
  - Unit price
  - Purchase date
  - Vendor name
  - Payment status (Pending/Paid/Partial)
  - Additional notes

- **Payment Status Tracking**:
  - Separate sections for pending and paid purchases
  - Quick identification of outstanding payments
  - Status-based filtering

- **Delete Records**: Remove incorrect purchase entries

### 4. **Reports & Analytics**
- **Date Range Filtering**: Generate reports for specific time periods
- **Vendor-wise Summary**: 
  - Total amount spent with each supplier
  - Breakdown of paid and pending amounts
  - Number of purchases from each vendor
  - Last purchase date

- **Top Products Report**:
  - Most frequently supplied products
  - Total quantity and cost for each product
  - Visual frequency indicators

- **Summary Statistics**:
  - Total spending in selected period
  - Total pending payments
  - Total paid amount

- **CSV Export**: Download reports for further analysis and record-keeping

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd supplier-management-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## 📱 User Interface

The system features a clean, intuitive interface with:
- **Color-coded sections** for easy navigation
- **Responsive design** that works on desktop and mobile devices
- **Interactive cards** with expandable details
- **Modal dialogs** for adding/editing vendors
- **Data tables** with sorting capabilities
- **Visual indicators** for payment status and trends

## 💾 Data Storage

All data is stored locally using the browser's localStorage API:
- Vendors data
- Purchase records
- Historical information

*Note: Data persists between sessions but is local to the browser/device.*

## 🎯 Key Benefits for Grocery Shop Owners

1. **Better Organization**: All supplier information in one place
2. **Quick Reference**: Easily find vendor contact details and product lists
3. **Payment Management**: Track which payments are pending
4. **Purchase History**: Complete record of all purchases and costs
5. **Analytics**: Understand spending patterns and supplier relationships
6. **Time Saving**: No more paper records or scattered notes
7. **Easy Reporting**: Export data for accounting and analysis
8. **Simple to Use**: No technical knowledge required

## 🔧 Technology Stack

- **Frontend Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Storage**: Browser localStorage

## 📊 Sample Use Cases

### Scenario 1: Tracking Regular Suppliers
- Add 3-4 regular vendors (wholesalers, distributors)
- Record daily/weekly purchases from each
- Use reports to identify most expensive suppliers
- Optimize purchasing decisions

### Scenario 2: Managing Payments
- Mark purchases as pending when received on credit
- Update to "paid" once payment is made
- Generate pending payment reports for accounting
- Maintain payment history for vendors

### Scenario 3: Product Analysis
- Track which vendor supplies which products
- Identify frequently purchased items
- Monitor product cost trends over time
- Plan inventory based on supplier reliability

## 🎨 Navigation

The system uses a tab-based interface:

1. **Dashboard** - Home page with overview and quick actions
2. **Vendors** - Manage supplier information
3. **Purchases** - Record and track purchases
4. **Reports** - View analytics and generate reports

## 📝 Tips for Using the System

1. **Complete Vendor Information**: Enter all details including email and payment terms
2. **Consistent Product Names**: Use the same name for products across purchases
3. **Regular Updates**: Record purchases immediately for accurate tracking
4. **Regular Backups**: Periodically export reports as CSV for backup
5. **Periodic Review**: Check reports monthly to identify trends

## 🔐 Data Privacy

All data is stored locally in your browser. No information is sent to external servers. Your vendor and purchase information remains completely private.

## 🆘 Troubleshooting

### Data Not Saving
- Check if browser allows localStorage
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)

### Clearing Data
- Use browser's developer tools to clear localStorage
- Or clear browser cache and cookies

## 📈 Future Enhancements

Potential features for future versions:
- Multi-user support with authentication
- Cloud backup and synchronization
- Advanced filtering and search
- Supplier performance ratings
- Automatic reorder alerts
- Integration with accounting software
- Mobile app version

## 📞 Support

For issues or suggestions, please refer to the documentation or contact the development team.

## 📄 License

This project is provided as-is for use by grocery shop owners and small businesses.

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Created for**: Small Grocery Shop Owners
