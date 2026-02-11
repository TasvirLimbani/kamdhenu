# WhatsApp Integration Guide - Kamdhenu Gaushala

## Overview

The Kamdhenu Gaushala website now features automatic WhatsApp messaging for:
1. **Donation Receipts** - Auto-send invoice on donation completion
2. **Volunteer Inquiries** - Auto-send volunteer details to WhatsApp

## How It Works

### 1. Donation Flow with Auto WhatsApp

**Process:**
1. User selects donation amount
2. User chooses payment method (UPI, Bank Transfer, or QR Code)
3. User enters name, WhatsApp number, and optionally email
4. User clicks "Donate & Generate Invoice"
5. Invoice is generated with unique ID (format: KG-YYYYMMXXXXXX)
6. WhatsApp message automatically opens with:
   - Donation amount
   - Invoice ID
   - Donor name and date
   - Payment method used
   - Impact description
   - Gaushala details

**WhatsApp Message Format:**
```
🙏 Kamdhenu Gaushala - Donation Receipt 🙏

Donation Amount: ₹500
Invoice ID: KG-20260210XXXXX
Donor Name: [Name]
Date: 10/02/2026
Impact: Complete medical checkup

Payment Details:
UPI ID: kamdhenugaushala@okhdfcbank
Payee: Kamdhenu Gaushala

Transaction ID: [if provided]

Thank you for supporting Gau Seva!
Visit: https://kamdhenugaushala.org
```

### 2. Volunteer Inquiry with Auto WhatsApp

**Process:**
1. User fills volunteer inquiry form:
   - Name
   - Email
   - 10-digit WhatsApp number
   - Interest type (volunteering, donation, partnership, etc.)
   - Message
2. User clicks "Send Message"
3. WhatsApp message automatically opens with:
   - All form details
   - Volunteer benefits
   - Organization details

**WhatsApp Message Format:**
```
🙏 Kamdhenu Gaushala - Volunteer Inquiry 🙏

Name: [Name]
Email: [Email]
Phone: [Phone]
Interested In: [Type]

Message:
[User's message]

---
Thank you for your interest in Gau Seva!
We will get back to you within 24 hours.

Volunteer Benefits:
✨ Make a real impact on cow welfare
✨ Join a compassionate community
✨ Flexible timing and roles
✨ Spiritual growth opportunity

Visit: https://kamdhenugaushala.org
```

## Technical Implementation

### Components Used

1. **`donation-steps.tsx`** - Main donation flow component
   - Step 1: Amount selection
   - Step 2: Payment method selection (UPI, Bank, QR)
   - Step 3: Donor details entry
   - Step 4: Success confirmation

2. **`contact/page.tsx`** - Volunteer inquiry form
   - Automatic WhatsApp link generation
   - Form validation
   - Message pre-formatting

### Key Functions

**WhatsApp Link Generation:**
```typescript
const whatsappLink = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`
window.open(whatsappLink, '_blank')
```

**Invoice Generation:**
```typescript
const invoiceId = generateInvoiceId() // Format: KG-YYYYMMXXXXXX
```

## Payment Methods Configuration

### UPI
- **UPI ID:** kamdhenugaushala@okhdfcbank
- **Payee Name:** Kamdhenu Gaushala

### Bank Transfer
- **Account Number:** 50200123456789
- **IFSC Code:** HDFC0000050
- **Bank:** HDFC Bank Limited
- **Branch:** Surat

### QR Code
- Placeholder ready for actual QR code generation

## Customization

### Update Payment Details

Edit `/vercel/share/v0-project/components/donation-steps.tsx`:

```typescript
const PAYMENT_DETAILS: PaymentDetails = {
  upi: {
    id: 'your-upi-id@bank',
    name: 'Your Organization Name',
  },
  bank: {
    account: 'YOUR_ACCOUNT_NUMBER',
    ifsc: 'YOUR_IFSC_CODE',
    name: 'BANK_NAME - BRANCH',
    branch: 'BRANCH_NAME',
  },
}
```

### Update WhatsApp Messages

Edit the message templates in:
- `components/donation-steps.tsx` (line 150-160)
- `app/contact/page.tsx` (line 85-105)

### Update Organization Details

- Website URL: Change `https://kamdhenugaushala.org` to your actual domain
- Contact details: Update in footer and contact page

## Features

✅ **No API Required** - Uses native WhatsApp Web API via wa.me links
✅ **Automatic Messaging** - Messages open pre-filled, ready to send
✅ **Invoice Generation** - Unique invoice IDs for tracking
✅ **Phone Validation** - Ensures 10-digit Indian phone numbers
✅ **Mobile Responsive** - Works on all devices
✅ **Data Storage** - Invoices stored in browser sessionStorage
✅ **User-Friendly** - Clear step-by-step flow

## User Experience Flow

### For Donors:
1. Select Amount → Choose Payment → Enter Details → Auto WhatsApp → Invoice Sent

### For Volunteers:
1. Fill Form → Choose Interest → Enter WhatsApp → Auto WhatsApp Opens → Message Ready to Send

## Mobile Integration

WhatsApp Business API can be integrated in future for:
- Two-way conversations
- Automated responses
- Message templates
- Media sharing
- Payment status updates

## Testing

### Test Donation Flow:
1. Go to `/donate`
2. Select any amount
3. Choose payment method
4. Enter test phone number with WhatsApp
5. Click "Donate & Generate Invoice"
6. WhatsApp opens with message

### Test Volunteer Flow:
1. Go to `/contact`
2. Fill volunteer inquiry form
3. Enter WhatsApp number
4. Click "Send Message"
5. WhatsApp opens with inquiry details

## Privacy & Compliance

- No data stored on server (uses sessionStorage only)
- User can edit message before sending
- Phone numbers collected only for WhatsApp contact
- Follows GDPR principles for data collection
- User has full control over message content

## Future Enhancements

- [ ] WhatsApp Business API integration
- [ ] Automated invoice PDF generation
- [ ] Message templates library
- [ ] Two-way chat support
- [ ] Real-time donation tracking
- [ ] Volunteer scheduling via WhatsApp
- [ ] Media sharing for cow updates
- [ ] Group chat for community updates

## Support

For issues or customizations:
- Check the component files
- Update `PAYMENT_DETAILS` configuration
- Modify message templates as needed
- Test thoroughly before deployment
