# Detailed Features Guide

## 🏠 Dashboard Tab

The Dashboard is your home page showing the overall status of your business.

### Key Metrics
- **Total Vendors**: Count of all suppliers registered in the system
- **Total Purchases**: Count of all purchase records you've created
- **Total Spent**: Sum of (Quantity × Price) for all purchases

### Recent Purchases Section
Shows the last 5 purchases you recorded:
- Product name
- Vendor who supplied it
- Date of purchase
- Total amount for that purchase

### Quick Action Cards
Two cards to quickly jump to common tasks:
1. **Add New Vendor** - Takes you to Vendors tab with form open
2. **Record Purchase** - Takes you to Purchases tab with form open

---

## 👥 Vendors Tab

Manage all your supplier information in one organized place.

### Adding a New Vendor

**Form Fields:**

| Field | Required | Example | Notes |
|-------|----------|---------|-------|
| Vendor Name | ✅ | "Fresh Produce Co." | Name of the supplier |
| Contact Number | ✅ | "9876543210" | Phone number to call them |
| Email Address | ❌ | "vendor@produce.com" | For email orders/correspondence |
| Address | ✅ | "Market Road, New Delhi" | Physical location |
| Supplied Products | ❌ | Tomatoes, Onions, etc. | Add products one by one |
| Payment Terms | ❌ | "Net 15 days", "COD" | When/how you pay them |

### Product Entry
1. Type product name in the text field
2. Click "Add" or press Enter
3. Product appears as a blue tag below
4. Click "×" on any tag to remove it
5. Add as many as needed

### Viewing Vendor Details

Click on any vendor card to expand and see:
- **Contact Information**:
  - Phone number
  - Complete address
  - Email (if provided)
- **Supplied Products**: Color-coded tags showing all products
- **Business Summary**:
  - Number of purchases from them
  - Total amount spent
  - Payment terms
- **Action Buttons**:
  - Edit: Modify vendor details
  - Delete: Remove vendor (with confirmation)

### Vendor Statistics
Each collapsed vendor card shows:
- Vendor name
- Contact number
- Address
- **Number of purchases** from that vendor (in the right corner)

---

## 🛒 Purchases Tab

Track every purchase you make from your vendors.

### Recording a Purchase

**Form Fields:**

| Field | Required | Type | Example |
|-------|----------|------|---------|
| Vendor | ✅ | Dropdown | "Fresh Produce Co." |
| Product Name | ✅ | Text | "Tomatoes" |
| Quantity | ✅ | Number | "50" |
| Price per Unit | ✅ | Number | "40.50" |
| Purchase Date | ✅ | Date | "2024-01-15" |
| Payment Status | ❌ | Dropdown | "Pending" |
| Notes | ❌ | Text | "Extra red variety" |

### Payment Status Options

1. **Pending** 🟠
   - You have goods but haven't paid yet
   - You owe this amount
   - These are shown first for quick review

2. **Paid** 🟢
   - You've already paid the vendor
   - Listed separately for historical record
   - Confirms payment completion

3. **Partial**
   - You've paid part of the amount
   - Some money is still pending
   - Good for tracking part payments

### Amount Calculation
- System automatically calculates: Quantity × Price per Unit
- Shows total before you save
- Helps catch data entry errors

### Viewing Purchases

The tab shows two sections:

#### Pending Payments (Orange Section)
- All unpaid or partially paid purchases
- Shows in table format:
  - Product name
  - Vendor name
  - Quantity
  - Total amount
  - Purchase date
  - Delete button for corrections

#### Paid Purchases (Green Section)
- All paid purchases
- Same columns as pending
- Good for historical records

### Deleting a Purchase
1. Find the purchase in the list
2. Click the trash icon
3. Confirm deletion
4. Record a new one if there was an error

---

## 📊 Reports Tab

Analyze your spending patterns and generate business insights.

### Date Range Filter
- Set "From Date" and "To Date"
- Reports automatically update for selected range
- Default: Last 30 days
- Allows for any custom period

### Summary Cards (at top)

**Total Spent**
- Sum of all purchases in date range
- (Quantity × Price) for each purchase
- Helps track monthly/quarterly spending

**Pending Payments**
- How much money you owe vendors
- Only includes "Pending" status purchases
- Shows financial liability

**Amount Paid**
- How much you've already paid
- Only includes "Paid" status purchases
- Confirms cash outflow

### Vendor-wise Summary Table

Shows details for each vendor:

| Column | Meaning | Use For |
|--------|---------|---------|
| Vendor | Supplier name | Identify vendor |
| Total Amount | All spending with vendor | Know major suppliers |
| Paid | Already paid amount | Confirm payments |
| Pending | Still owe amount | Track receivables |
| Purchases | Number of transactions | Frequency analysis |
| Last Purchase | Most recent buy date | Check if still active |

**Sorted by**: Total amount (highest first)
- Shows biggest suppliers first
- Helps identify where most money goes

### Top Products Report

Shows most frequently purchased products:

For each product:
1. **Product Name**: What you're buying
2. **Number of Purchases**: How many times bought (with badge)
3. **Total Quantity**: Sum of all units bought
4. **Total Cost**: Sum of all amounts spent
5. **Frequency Bar**: Visual percentage indicator

**Sorted by**: Purchase frequency
- Shows most-bought items first
- Helps with inventory planning

### Exporting Data

Click "Export CSV" button:
- Downloads a CSV file to your computer
- File name: `supplier-report-YYYY-MM-DD.csv`
- Includes:
  - Vendor-wise summary
  - Top products list
  - Report generation date

**Using the exported file:**
- Open in Microsoft Excel
- Open in Google Sheets
- Share with accountant
- Print for paper records
- Store for backup

---

## 🔍 Key Features Summary

### Data Organization
✅ All vendor information in one place
✅ Complete purchase history
✅ Product-vendor mapping
✅ Contact details readily accessible

### Payment Tracking
✅ Know exactly how much you owe
✅ Track paid vs pending
✅ Identify vendors with outstanding payments
✅ Payment terms for each vendor

### Purchase Management
✅ Record every transaction
✅ Search by vendor
✅ View by payment status
✅ Delete and correct errors

### Analytics
✅ Spending by vendor
✅ Most bought products
✅ Cost trends over time
✅ Vendor performance metrics

### Data Portability
✅ Export to CSV
✅ Backup to external storage
✅ Share with accountant
✅ Print for records

---

## 💾 Local Storage Information

### What is Stored?
- All vendor information
- All purchase records
- Unique IDs for tracking
- Timestamps (when records were created)

### Where is it Stored?
- On your device's browser
- Specific to each browser used
- Specific to each device
- Survives browser restart

### How to Backup?
1. Use Reports tab → "Export CSV" regularly
2. Save CSV files to a folder
3. Upload to cloud storage (Google Drive, OneDrive, etc.)
4. Email copies to yourself

### How to Clear Data?
1. Browser Settings → Clear Cache/Cookies
2. Will remove all local data
3. Consider exporting first!

### Data Security
- Data never leaves your device
- No internet transmission
- Completely private
- No tracking or monitoring

---

## 🎯 Use Case Examples

### Use Case 1: Daily Operations
1. **Morning**: Check pending payments from yesterday
2. **After buying**: Record purchases in Purchases tab
3. **Weekly**: Check vendor performance in Reports
4. **Monthly**: Export report and review spending

### Use Case 2: Payment Planning
1. Go to Purchases tab
2. Check Pending Payments section
3. Note down amounts and vendors
4. Organize payment schedule
5. Update status to "Paid" after payment

### Use Case 3: Vendor Evaluation
1. Go to Reports tab
2. Review Vendor-wise Summary
3. See total spending per vendor
4. Check last purchase date
5. Identify underperforming vendors

### Use Case 4: Product Analysis
1. Go to Reports tab
2. Check Top Products section
3. Identify best-sellers
4. Plan stock levels
5. Negotiate better prices for top items

### Use Case 5: Month-end Accounting
1. Go to Reports tab
2. Set date range for the month
3. Note total spending
4. Review pending amounts
5. Export CSV for accountant

---

## ⚙️ System Specifications

- **Browser Compatible**: Chrome, Firefox, Safari, Edge
- **Works Offline**: Yes (once loaded)
- **Responsive Design**: Works on desktop, tablet, mobile
- **Data Limit**: Practically unlimited for small businesses
- **Performance**: Fast response on typical devices

---

## 🚀 Optimization Tips

### For Better Performance
1. Regularly export and archive old data
2. Use CSV exports as backups
3. Clear browser cache occasionally
4. Keep product names consistent

### For Better Data
1. Record purchases daily
2. Update payment status immediately
3. Use standardized product names
4. Review reports monthly
5. Keep vendor information current

### For Better Insights
1. Maintain accurate dates
2. Complete all fields properly
3. Update payment terms promptly
4. Review top products regularly
5. Monitor spending trends

---

For more help, refer to the Quick Start Guide or common tasks section.
