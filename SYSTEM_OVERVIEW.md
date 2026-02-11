# Kamdhenu Gaushala Website - System Overview

## Website Architecture

```
┌─────────────────────────────────────────────────────┐
│           KAMDHENU GAUSHALA WEBSITE                 │
│              (Next.js 16 + React 19)                │
└─────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        ▼                 ▼                 ▼
   ┌─────────┐      ┌─────────┐      ┌─────────┐
   │  Pages  │      │Component│      │ Utilities│
   │         │      │   Tree  │      │ & Libs  │
   └─────────┘      └─────────┘      └─────────┘
```

## Page Structure

```
app/
├── page.tsx                          [HOME PAGE]
│   ├── Navbar
│   ├── Hero
│   ├── Stats
│   ├── Activities
│   ├── CallToAction
│   └── Footer
│
├── about/page.tsx                    [ABOUT PAGE]
├── activities/page.tsx               [ACTIVITIES PAGE]
├── gallery/page.tsx                  [GALLERY PAGE]
│
├── donate/page.tsx                   [DONATION PAGE] ★ ENHANCED
│   ├── Hero Section
│   ├── Amount Selection
│   ├── Impact Display
│   ├── PaymentMethods
│   │   ├── UPI Section
│   │   ├── Bank Transfer Section
│   │   └── QR Code Section
│   ├── DonationForm ★ NEW
│   │   ├── Name Input
│   │   ├── Phone Input (WhatsApp)
│   │   ├── Email Input
│   │   ├── Payment Method Selection
│   │   └── Transaction ID (Optional)
│   ├── Why Donate Section
│   └── FAQ Section
│
├── team/page.tsx                     [TEAM PAGE] ★ NEW
│   ├── Team Introduction
│   ├── Department Cards
│   ├── Leadership Profiles
│   ├── Volunteer Section
│   └── Contact Information
│
├── contact/page.tsx                  [CONTACT PAGE]
│
├── invoice/[id]/page.tsx             [INVOICE DISPLAY] ★ NEW
│   ├── Invoice Header
│   ├── Invoice Details
│   ├── Amount Display
│   ├── Impact Summary
│   └── Action Buttons
│       ├── Download
│       ├── Share
│       └── Home
│
└── layout.tsx
    ├── Metadata (with favicon)
    └── Global Styles

components/
├── navbar.tsx                        [NAVIGATION]
├── footer.tsx                        [FOOTER]
├── hero.tsx                          [HERO SECTION]
├── stats.tsx                         [STATISTICS]
├── activities.tsx                    [ACTIVITIES CARDS]
├── call-to-action.tsx               [CTA SECTION]
│
├── payment-methods.tsx ★ NEW         [PAYMENT OPTIONS]
│   ├── UPI Display
│   ├── Bank Display
│   └── QR Code Display
│
└── donation-form.tsx ★ NEW           [DONATION FORM]
    ├── Form Fields
    ├── Validation
    └── Invoice Generation

lib/
└── invoice-generator.ts ★ NEW        [INVOICE UTILITIES]
    ├── generateInvoiceId()
    ├── generateInvoicePDF()
    ├── generateWhatsAppMessage()
    └── createWhatsAppLink()

public/
├── logo.png ★ NEW                    [FAVICON & ICON]
└── images/
    ├── donation-hero.jpg ★ NEW
    ├── team-working.jpg ★ NEW
    └── cows-sanctuary.jpg ★ NEW
```

## Donation System Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    DONATION PROCESS FLOW                     │
└──────────────────────────────────────────────────────────────┘

    USER SELECTS AMOUNT
            ↓
    ┌───────────────────────┐
    │ Amount: ₹500          │
    │ Impact: Medical Care  │
    └───────────────────────┘
            ↓
    FILLS DONATION FORM
            ↓
    ┌─────────────────────────────┐
    │ Name: John Doe              │
    │ Phone: 9876543210           │
    │ Email: john@example.com     │
    │ Method: UPI                 │
    │ Txn ID: TXN123456          │
    └─────────────────────────────┘
            ↓
    CLICKS "CONFIRM DONATION"
            ↓
    ┌──────────────────────────────────────┐
    │  INVOICE GENERATION (Backend)        │
    │  • Generate Invoice ID: KG-202602001 │
    │  • Create Invoice HTML               │
    │  • Store in sessionStorage           │
    └──────────────────────────────────────┘
            ↓
    ┌──────────────────────────────────────┐
    │  WHATSAPP MESSAGE GENERATION         │
    │  • Format message with details       │
    │  • Add invoice link                  │
    │  • Create WhatsApp API URL           │
    └──────────────────────────────────────┘
            ↓
    WHATSAPP OPENS WITH PREFILLED MESSAGE
            ↓
    ┌────────────────────────────────────────┐
    │ WhatsApp Message Preview:              │
    │ 🙏 *Donation Receipt*                  │
    │ Receipt No: KG-202602001               │
    │ Amount: ₹500                           │
    │ Your Impact: Medical care for a cow    │
    │ View: [Invoice Link]                   │
    └────────────────────────────────────────┘
            ↓
    USER SENDS TO ORGANIZATION
            ↓
    ┌──────────────────────────────────────┐
    │  ORGANIZATION RECEIVES & CONFIRMS    │
    │  • Donation recorded                 │
    │  • Thank you message sent back       │
    └──────────────────────────────────────┘
            ↓
    INVOICE VIEWABLE AT
    /invoice/KG-202602001
```

## Payment Methods

```
┌─────────────────────────────────────────────────┐
│         PAYMENT METHOD OPTIONS                  │
└─────────────────────────────────────────────────┘

1. UPI PAYMENT
   ├── ID: kamdhenugaushala@okhdfcbank
   ├── Apps: Google Pay, PhonePe, Paytm
   ├── Speed: Instant
   └── Fees: None (free for non-profits in many apps)

2. BANK TRANSFER
   ├── Account: 50200123456789
   ├── IFSC: HDFC0000050
   ├── Bank: HDFC Bank, Surat
   ├── Speed: 1-2 hours (NEFT)
   └── Fees: Minimal bank charges

3. QR CODE
   ├── Format: Dynamic UPI QR
   ├── Scanning: Any phone camera
   ├── Convenience: In-person collections
   └── Link: Opens default UPI app
```

## Invoice System

```
┌──────────────────────────────────────────┐
│      INVOICE GENERATION SYSTEM           │
└──────────────────────────────────────────┘

INPUT:
  {
    donorName: "John Doe",
    donorPhone: "9876543210",
    amount: 500,
    paymentMethod: "UPI",
    transactionId: "TXN123"
  }
      ↓
PROCESSING:
  ├── Generate unique ID: KG-YYYYMMXXXXXX
  ├── Create HTML template
  ├── Add donor information
  ├── Calculate impact
  ├── Store in sessionStorage
  └── Generate WhatsApp message
      ↓
OUTPUT:
  ├── Invoice Display Page: /invoice/[id]
  ├── WhatsApp Message: Pre-filled
  ├── Download Link: PDF/HTML
  └── Email: Future enhancement
```

## Invoice Template

```
╔═══════════════════════════════════════════════╗
║    KAMDHENU GAUSHALA - DONATION RECEIPT       ║
║  Serving Gau Mata with Devotion & Care        ║
║  Surat, Gujarat | E-8726/SURAT                ║
╚═══════════════════════════════════════════════╝

┌─────────────────────────────────────────────┐
│ RECEIPT DETAILS                             │
├─────────────────────────────────────────────┤
│ Receipt Number:     KG-202602001            │
│ Date:               10/02/2026               │
│ Donor Name:         John Doe                 │
│ Phone:              9876543210               │
│ Payment Method:     UPI                      │
│ Transaction ID:     TXN123456               │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ AMOUNT DETAILS                              │
├─────────────────────────────────────────────┤
│ Donation Amount     ₹500                     │
│ Total Amount        ₹500                     │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ YOUR IMPACT                                 │
├─────────────────────────────────────────────┤
│ Complete medical checkup for a cow           │
└─────────────────────────────────────────────┘

Thank you for your generosity!
80G Tax Certificate Available
```

## Team Page Structure

```
TEAM PAGE
├── Introduction
├── Department Cards
│   ├── Medical & Healthcare (4)
│   ├── Nutrition & Feeding (8)
│   ├── Facility Management (6)
│   └── Community & Outreach (5)
├── Leadership Profiles
│   ├── Card 1: Name, Role, Experience
│   ├── Card 2: Bio, Contact, Specialty
│   └── ... 6 team members
├── Volunteer Section
│   ├── Volunteer Types
│   ├── Why Join
│   └── Call to Action
└── Contact Information
    ├── Phone
    ├── Email
    └── Location
```

## Data Flow Diagram

```
┌─────────────┐
│  USER INPUT │
│  (Donation) │
└──────┬──────┘
       │
       ▼
┌─────────────────────────┐
│ FORM VALIDATION         │
│ • Name                  │
│ • Phone (10 digits)     │
│ • Amount (> 0)          │
│ • Payment Method        │
└──────┬──────────────────┘
       │
       ▼ (Valid)
┌─────────────────────────────┐
│ INVOICE GENERATION          │
│ • Unique ID (KG-YYYYMMXXX)  │
│ • Donor Details             │
│ • Payment Info              │
│ • Impact Statement          │
│ • HTML Template             │
└──────┬──────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ STORAGE                      │
│ • sessionStorage (client)    │
│ • Invoice Data               │
│ • Invoice HTML               │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ WHATSAPP MESSAGE             │
│ • Pre-formatted text         │
│ • Invoice link               │
│ • Organization info          │
│ • Open WhatsApp web link     │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ USER SENDS TO ORG            │
│ • Completes payment          │
│ • Receives confirmation      │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ INVOICE VIEWABLE             │
│ /invoice/[id]                │
│ • Display                    │
│ • Download                   │
│ • Share                      │
└──────────────────────────────┘
```

## Technology Stack

```
Frontend Framework: Next.js 16 (App Router)
UI Library: React 19
Styling: Tailwind CSS 4
Components: shadcn/ui
Icons: Lucide React
State Management: React Hooks
Storage: sessionStorage (client-side)
Deployment: Vercel
```

## Key Features Matrix

| Feature | Implemented | Future |
|---------|-------------|--------|
| UPI Payment | ✓ | - |
| Bank Transfer Info | ✓ | - |
| QR Code Display | ✓ | Generate actual QR |
| Invoice Generation | ✓ | - |
| WhatsApp Integration | ✓ | Official API |
| Team Management | ✓ | - |
| Logo/Favicon | ✓ | - |
| Donation Forms | ✓ | - |
| Email Receipts | - | ✓ |
| Payment Gateway | - | ✓ |
| Admin Panel | - | ✓ |
| Multi-language | - | ✓ |
| Donor Dashboard | - | ✓ |
| Monthly Recurring | - | ✓ |

## Security & Privacy

```
SECURITY MEASURES:
├── Form Validation
│   ├── Input sanitization
│   └── Required field checks
├── Data Storage
│   ├── sessionStorage only (client)
│   ├── Auto-clears on browser close
│   └── No server storage
├── Communication
│   ├── WhatsApp Web (HTTPS)
│   └── Standard API links
└── No External APIs
    └── No sensitive data transmission
```

## Future Enhancement Roadmap

```
PHASE 1 (Current)
├── Basic donation system ✓
├── Invoice generation ✓
├── WhatsApp integration ✓
└── Team showcase ✓

PHASE 2 (Next)
├── Razorpay/Stripe integration
├── Email receipt delivery
├── Admin dashboard
└── Donor management

PHASE 3 (Future)
├── Mobile app
├── Multi-language support
├── Advanced analytics
├── Automated email campaigns
└── Recurring donations

PHASE 4 (Long-term)
├── AI-powered donor insights
├── Blockchain donation tracking
├── Community social features
└── Mobile-first redesign
```

## Support & Maintenance

```
DOCUMENTATION:
├── FEATURES.md - Feature documentation
├── SETUP_GUIDE.md - Installation & customization
├── CHANGES.md - Changelog
└── SYSTEM_OVERVIEW.md - This file

CUSTOMIZATION:
├── Payment Details - payment-methods.tsx
├── Team Info - app/team/page.tsx
├── Donation Amounts - app/donate/page.tsx
├── Invoice Details - lib/invoice-generator.ts
└── Contact Info - footer.tsx & team/page.tsx

DEPLOYMENT:
├── Vercel (Recommended)
├── GitHub Pages
├── Netlify
└── Self-hosted
```
