# Transaction ID Guide - Kamdhenu Gaushala

## Overview

The Transaction ID is now a **REQUIRED field** in the donation process. This field captures the payment reference ID from the donor's payment application, allowing for proper verification and record-keeping.

---

## Why Transaction ID is Important

1. **Payment Verification** - Confirms payment was made through the correct channel
2. **Record Keeping** - Creates a traceable audit trail for donations
3. **Dispute Resolution** - Helps resolve payment disputes if needed
4. **Professional Documentation** - Shows transparency in your operations
5. **Tax Compliance** - Helps with donation records and tax receipts

---

## Donation Flow with Transaction ID

### Step 1: Select Amount
- User chooses donation amount (₹100 - ₹10,000+)
- Shows impact of donation

### Step 2: Choose Payment Method
- **UPI** (Google Pay, PhonePe, Paytm)
- **Bank Transfer** (Direct account transfer)
- **QR Code** (Mobile scan)

### Step 3: Enter Details & Transaction ID ⭐
- Full Name *
- WhatsApp Number *
- Email (Optional)
- **Transaction ID *** ← REQUIRED
  - User enters their payment reference ID
  - Minimum 6 characters
  - Validation ensures it's provided

### Step 4: Auto-Send Invoice
- Invoice generated with Transaction ID
- WhatsApp message sent with all details
- Receipt includes Transaction ID prominently
- User can download/save invoice

---

## Where to Find Transaction IDs

### Google Pay
1. Open Google Pay app
2. Go to Payment History
3. Find your payment to Kamdhenu Gaushala
4. Transaction ID shown in payment details
5. Example: `GPay-XXXXXXXXXXXX`

### PhonePe
1. Open PhonePe app
2. Go to Money Sent section
3. Tap on transaction to Kamdhenu Gaushala
4. Transaction ID visible
5. Example: `PPe-XXXXXXXXXXXX`

### Paytm
1. Open Paytm app
2. Go to My Activity
3. Find transaction to Kamdhenu Gaushala
4. Transaction Reference ID shown
5. Example: `TXID-XXXXXXXXXXXX`

### Bank Transfer (NEFT/RTGS)
1. Check your bank app
2. Go to Recent Transactions
3. Find transfer to Kamdhenu Gaushala
4. Reference Number or UTR visible
5. Example: `UTR-XXXXXXXXXXXX`

### QR Code Scan
- After scanning, payment app shows Transaction ID
- Copy and paste in the form
- Example: `QR-XXXXXXXXXXXX`

---

## Validation Rules

The system validates Transaction ID with:

✅ **Required Field** - Cannot be empty
✅ **Minimum Length** - At least 6 characters
✅ **Format Flexible** - Accepts any alphanumeric format
✅ **Error Messages** - Clear feedback if validation fails

### Validation Errors

| Error | Solution |
|-------|----------|
| "Please enter your transaction ID" | You left the field empty. Get ID from your payment app. |
| "Transaction ID must be at least 6 characters" | Your Transaction ID is too short. Double-check it. |

---

## WhatsApp Message Format

When user submits donation, they receive this on WhatsApp:

```
🙏 Kamdhenu Gaushala - Donation Receipt 🙏

DONATION CONFIRMED
═══════════════════════════════

Donation Amount: ₹5000
Invoice ID: KG-20260210XXXXX
Donor Name: John Doe
Date: 10/02/2026
Impact: Monthly care for 1 cow

PAYMENT INFORMATION
═══════════════════════════════

🔐 Transaction ID: GPay-ABC123XYZ789
Payment Method: UPI

Sent to UPI ID: kamdhenugaushala@okhdfcbank
Payee Name: Kamdhenu Gaushala

NEXT STEPS
═══════════════════════════════
✅ Save this receipt for your records
✅ Our team will verify payment within 24 hours
✅ You'll receive a formal invoice soon
✅ Your donation helps save cows!

Thank you for supporting Gau Seva! 🐄
https://kamdhenugaushala.org
```

---

## Invoice Display

### Success Screen Shows:
- Invoice ID
- Donation Amount
- Donor Name
- Date
- **Transaction ID** (prominently displayed)
- Message to check WhatsApp

### User Can Also:
- View invoice on `/invoice/[id]` page
- Share receipt
- Download/print invoice
- Save for tax records

---

## Your Admin View (Manual Processing)

### In Your Records, Each Donation Will Show:
1. **Invoice ID** - KG-20260210XXXXX
2. **Donor Name** - John Doe
3. **Phone** - 98XXXXXXXX
4. **Email** - john@example.com
5. **Amount** - ₹5000
6. **Payment Method** - UPI
7. **Transaction ID** - GPay-ABC123XYZ789 ⭐
8. **Date** - 10/02/2026
9. **Status** - Pending Verification (you verify manually)

### Verification Process:
1. Receive WhatsApp with donation details
2. Check Transaction ID against payment app
3. Verify payment was received
4. Generate official invoice
5. Send back to donor via WhatsApp

---

## Common Scenarios

### Scenario 1: UPI Payment
```
User pays ₹1000 via Google Pay
Transaction ID: GPay-12AB34CD5
Form submitted with this ID
Invoice generated with this ID
Receipt sent to WhatsApp
You verify the payment and mark complete
```

### Scenario 2: Bank Transfer
```
User transfers ₹5000 via NEFT
UTR: 123456789ABC
Form submitted with UTR
Invoice generated with this ID
Receipt sent to WhatsApp
You verify in bank account
```

### Scenario 3: QR Code Scan
```
User scans QR code
PhonePe shows Transaction ID: PPe-QRSTUVWXYZ
User pastes in form
Invoice generated with this ID
Receipt sent to WhatsApp
You verify payment received
```

---

## Best Practices

### For Donors:
✅ Always copy Transaction ID from payment app before closing
✅ Paste Transaction ID carefully without extra spaces
✅ Save the WhatsApp receipt for records
✅ Keep the Transaction ID handy for any queries

### For Your Organization:
✅ Verify Transaction ID against actual payment
✅ Keep all WhatsApp receipts as backup
✅ Match Transaction IDs to bank statements
✅ Create monthly reconciliation report
✅ Maintain audit trail for transparency

---

## Technical Implementation

### Code Changes:
1. **validation.ts** - Added Transaction ID validation
2. **donation-steps.tsx** - Made Transaction ID required
3. **invoice-generator.ts** - Transaction ID included in invoice
4. **WhatsApp messages** - Transaction ID prominently displayed

### Database Storage:
- Transaction ID stored with each donation record
- Queryable for verification
- Included in invoice document
- Sent in WhatsApp message

### Error Handling:
- Clear validation messages
- Prevents submission without Transaction ID
- Guides users to get correct ID
- Stores Transaction ID in invoice

---

## Customization

### If You Want to Change Validation Rules:

Edit `/components/donation-steps.tsx`:

```typescript
// Change minimum length validation
if (formData.transactionId.length < 6) {  // Change 6 to any number
  setError('Transaction ID must be at least 6 characters')
  return false
}

// Add more validation rules as needed
if (!formData.transactionId.match(/^[A-Z0-9-]+$/)) {
  setError('Transaction ID should contain only letters, numbers, and hyphens')
  return false
}
```

---

## FAQ

**Q: What if the user doesn't have a Transaction ID?**
A: The field is required. User must find their Transaction ID from their payment app before submitting.

**Q: Can we make it optional?**
A: You can change validation in `donation-steps.tsx`, but it's recommended to keep it required for proper records.

**Q: Where is the Transaction ID displayed?**
A: It appears in:
- Form submission page
- Invoice ID display
- WhatsApp receipt message
- Your manual records
- Invoice on website

**Q: What if the Transaction ID is wrong?**
A: You can verify it against your bank statement and contact the donor via WhatsApp to confirm.

**Q: Can donors edit the Transaction ID later?**
A: Currently no - it's captured at donation time. For edits, you can manually update records and resend invoice.

---

## Support

For questions about Transaction IDs:
- Check the "Where to Find Transaction IDs" section
- Ask donors to share payment screenshot
- Verify against bank statement
- Contact user via WhatsApp for clarification

---

## Summary

✅ Transaction ID is now **REQUIRED**
✅ Validated for minimum 6 characters
✅ Prominently displayed in receipts
✅ Included in WhatsApp messages
✅ Stored with every donation
✅ Available for verification
✅ Supports all payment methods
✅ Professional documentation
