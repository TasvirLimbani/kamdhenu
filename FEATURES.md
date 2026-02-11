# Kamdhenu Gaushala Website - Features Guide

## Overview
The Kamdhenu Gaushala website is a modern, feature-rich platform dedicated to cow protection and community engagement. It includes comprehensive donation management, team showcase, and invoice generation systems.

## Key Features

### 1. Enhanced Donation System
The donation page has been completely redesigned with multiple payment options and automatic invoice generation.

#### Payment Methods
- **UPI Payment**: Direct UPI transfers with one-click payment
  - UPI ID: `kamdhenugaushala@okhdfcbank`
  - Works with all major apps (Google Pay, PhonePe, Paytm, WhatsApp Pay)
  - Copy-to-clipboard functionality for easy sharing

- **Bank Transfer**: Direct bank account details
  - Account Name: Kamdhenu Gaushala
  - Account Number: 50200123456789
  - IFSC Code: HDFC0000050
  - Bank: HDFC Bank Limited, Surat

- **QR Code Payment**: Quick scanning option
  - Generate dynamic QR codes for instant payments
  - Perfect for in-person collections

#### Donation Amount Selection
- Pre-defined amounts: ₹100, ₹250, ₹500, ₹1000, ₹2500, ₹5000
- Custom amount input for flexible donations
- Real-time impact display showing what each amount achieves

### 2. Automatic Invoice Generation
Donors receive automatic invoices with the following features:

#### Invoice Components
- Unique receipt number (format: KG-YYYYMM-XXXXXX)
- Donor details (name, phone, email)
- Payment method and transaction ID
- Donation amount and impact summary
- Professional HTML-formatted receipt

#### Invoice Features
- Auto-sent to donor's WhatsApp
- Includes donation impact information
- Tax certificate notation (80G)
- Shareable and downloadable format
- Session-based storage for privacy

### 3. WhatsApp Integration
Automatic invoice delivery system:

#### WhatsApp Message Content
- Receipt number and date
- Donation amount and payment method
- Impact statement
- Link to view online receipt
- Branded footer with organization details

#### How It Works
1. Donor completes donation form
2. System generates unique invoice
3. WhatsApp message automatically opens with pre-filled text
4. Donor can send to organization's WhatsApp number
5. Receipt is confirmed and stored

### 4. Team Section
New dedicated team page showcasing the organization's leadership and volunteers.

#### Team Features
- **Leadership Profiles**: 6+ key team members with roles and expertise
- **Department Overview**: 4 main departments with team counts
- **Volunteer Information**: Volunteer types and recruitment details
- **Contact Information**: Direct email and phone for team members

#### Team Departments
- Medical & Healthcare (4 members)
- Nutrition & Feeding (8 members)
- Facility Management (6 members)
- Community & Outreach (5 members)

### 5. Logo & Branding
- Beautiful Kamdhenu Gaushala logo set as favicon and icon
- Logo displayed in browser tabs and bookmarks
- Professional branding throughout the site
- Golden border design with sacred imagery

## Page Structure

### Home Page (`/`)
- Hero section with call-to-action
- Statistics showcase
- Activities preview
- Donation and volunteer buttons

### Donation Page (`/donate`)
- Donation amount selection
- Impact demonstration
- Payment methods display
- Donation form with invoice generation
- FAQ section
- Why donate section

### Team Page (`/team`)
- Team introduction
- Leadership profiles
- Department breakdown
- Volunteer opportunities
- Contact information

### Invoice Display (`/invoice/[id]`)
- Professional invoice display
- Download and share options
- QR code for verification
- Tax certificate information

## Technical Implementation

### Components
- `PaymentMethods.tsx`: Displays UPI, bank transfer, and QR code options
- `DonationForm.tsx`: Handles donor information and invoice generation
- `Navbar.tsx`: Navigation with team link
- `Footer.tsx`: Footer with contact information

### Utilities
- `lib/invoice-generator.ts`: 
  - Invoice ID generation
  - PDF/HTML invoice creation
  - WhatsApp message formatting
  - WhatsApp link generation

### Data Flow
1. User selects donation amount
2. Form captures donor details
3. Invoice generated with unique ID
4. WhatsApp message created with invoice details
5. User sent to WhatsApp to share receipt
6. Invoice stored in sessionStorage
7. Receipt viewable at `/invoice/[id]`

## Environment Variables
No special environment variables required for basic functionality. WhatsApp integration uses standard web links (no API key needed).

## Customization Guide

### Update Payment Details
Edit `/components/payment-methods.tsx`:
```typescript
const upiDetails = {
  id: 'your-upi-id@bank',
  name: 'Your Organization Name',
}

const bankDetails = {
  accountName: 'Your Account Name',
  accountNumber: 'Your Account Number',
  // ... other details
}
```

### Update Team Information
Edit `/app/team/page.tsx`:
```typescript
const teamMembers = [
  {
    id: 1,
    name: 'Name',
    role: 'Role',
    // ... other fields
  },
]
```

### Customize Donation Impacts
Edit `/components/donation-form.tsx`:
```typescript
const donationImpactMap: Record<number, string> = {
  100: 'Your custom impact text',
  // ... other amounts
}
```

## Future Enhancements
- Payment gateway integration (Razorpay, Stripe)
- QR code image generation library
- Email receipt delivery
- Monthly recurring donations
- Donor dashboard
- Admin panel for donation management
- Multi-language support

## File Structure
```
app/
├── donate/page.tsx           # Donation page
├── team/page.tsx             # Team page
├── invoice/[id]/page.tsx    # Invoice display
├── layout.tsx                # Root layout with metadata
└── globals.css               # Theme configuration

components/
├── donation-form.tsx         # Donation form component
├── payment-methods.tsx       # Payment methods display
├── navbar.tsx                # Navigation bar
└── footer.tsx                # Footer

lib/
└── invoice-generator.ts      # Invoice utilities

public/
├── logo.png                  # Kamdhenu Gaushala logo
└── images/
    ├── donation-hero.jpg     # Donation page hero
    ├── team-working.jpg      # Team collaboration
    └── cows-sanctuary.jpg    # Sanctuary image
```

## Support
For technical issues or feature requests, contact the development team or open an issue in the repository.
