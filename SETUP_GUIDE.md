# Kamdhenu Gaushala Website - Setup & Customization Guide

## Quick Start

### 1. Installation
```bash
# Clone or download the project
git clone <repository-url>
cd v0-project

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open in browser
http://localhost:3000
```

### 2. Update Organization Details

#### Website Metadata (app/layout.tsx)
```typescript
export const metadata: Metadata = {
  title: 'Kamdhenu Gaushala - Your Title Here',
  description: 'Your organization description',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}
```

#### Update UPI Payment Details
File: `components/payment-methods.tsx`

```typescript
const upiDetails = {
  id: 'your-upi-id@bankname',  // Format: userID@bankcode
  name: 'Kamdhenu Gaushala',     // Organization name
}
```

**Common Bank Codes:**
- HDFC Bank: @hdfcbank
- ICICI Bank: @icici
- Axis Bank: @axisbank
- SBI: @okhdfcbank (or @upi)
- State Bank of India: @sbi

#### Update Bank Account Details
File: `components/payment-methods.tsx`

```typescript
const bankDetails = {
  accountName: 'Kamdhenu Gaushala',
  accountNumber: 'Your 12-16 digit account number',
  ifscCode: 'HDFC0000050',
  bankName: 'HDFC Bank Limited',
  branch: 'Surat',
}
```

To find your IFSC code:
1. Check your bank statements or passbook
2. Visit your bank's website
3. Use IFSC finder tools online (IFSC format: BANKCODE000XXX)

#### Update Donation Amounts
File: `app/donate/page.tsx`

```typescript
const donationAmounts = [100, 250, 500, 1000, 2500, 5000]  // Add or remove amounts
```

#### Customize Donation Impact Messages
File: `components/donation-form.tsx`

```typescript
const donationImpactMap: Record<number, string> = {
  100: 'Feeds a cow for 1 day with nutritious food',
  250: 'Provides drinking water and shelter for a day',
  500: 'Complete medical checkup for a cow',
  1000: 'Full veterinary treatment and medicines',
  2500: 'Monthly nutrition program for 1 cow',
  5000: 'Complete medical care package',
  10000: 'Sponsor a cow for 3 months',
}
```

### 3. Customize Team Information

File: `app/team/page.tsx`

#### Add/Edit Team Members
```typescript
const teamMembers = [
  {
    id: 1,
    name: 'Raj Kumar Patel',
    role: 'Founder & Chairman',
    experience: '20+ years in animal welfare',
    image: 'RK',  // 2-letter initials for avatar
    bio: 'Your bio text here',
    contact: 'email@example.com',
    specialty: 'Your specialty',
  },
  // Add more team members...
]
```

#### Update Departments
```typescript
const departments = [
  {
    name: 'Medical & Healthcare',
    members: 4,  // Number of team members
    description: 'Dedicated to preventive and curative healthcare for all cows',
    icon: '🏥',
  },
  // Update other departments...
]
```

### 4. Update Organization Contact Information

File: `components/footer.tsx`

```typescript
// Update contact details
const phone = '+91-261-XXXX-XXXX'
const email = 'info@kamdhenugaushala.org'
const address = 'Surat, Gujarat'
const whatsapp = '+91-98765-43210'  // WhatsApp business number
```

File: `app/team/page.tsx`

```typescript
// Contact section
<p className="text-muted-foreground">+91-261-XXXX-XXXX</p>
<p className="text-muted-foreground">info@kamdhenugaushala.org</p>
<p className="text-muted-foreground">Surat, Gujarat</p>
```

### 5. Customize Invoice Details

File: `lib/invoice-generator.ts`

Update the invoice HTML template with your organization details:

```typescript
export function generateInvoicePDF(invoice: Invoice): string {
  const htmlContent = `
    <div class="logo">Kamdhenu Gaushala</div>
    <div class="subtitle">Serving Gau Mata with Devotion & Care</div>
    <div class="subtitle">Surat, Gujarat | E-8726/SURAT</div>  // Update these
  `
  return htmlContent
}
```

### 6. Replace Logo

1. Save your logo as `logo.png` in `/public/` folder
2. Logo will automatically appear as favicon in browser tab
3. Update logo display in navbar if needed:

File: `components/navbar.tsx`
```typescript
// Option 1: Use image logo
<img src="/logo.png" alt="Logo" className="w-10 h-10" />

// Option 2: Use letter as before
<div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
  K
</div>
```

### 7. Update Donation Impact List

File: `app/donate/page.tsx`

```typescript
const donationImpacts = [
  {
    amount: '₹100',
    impact: 'Your custom impact for ₹100 donation',
  },
  // Update more impacts...
]
```

### 8. Social Media Links

File: `components/footer.tsx`

```typescript
const socialLinks = [
  { icon: Facebook, link: 'https://facebook.com/your-page' },
  { icon: Twitter, link: 'https://twitter.com/your-handle' },
  { icon: Instagram, link: 'https://instagram.com/your-handle' },
  // Add more social links...
]
```

## Environment Setup (Optional)

If you want to add backend features later:

1. **WhatsApp API** (Future): If integrating official WhatsApp Business API
   - Get API credentials from Meta Business
   - Add to `.env.local`:
   ```
   WHATSAPP_API_KEY=your_key
   WHATSAPP_PHONE_ID=your_phone_id
   ```

2. **Payment Gateway** (Future): For online payments
   ```
   RAZORPAY_KEY_ID=your_key
   RAZORPAY_KEY_SECRET=your_secret
   ```

3. **Email Service** (Future): For email receipts
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your_email
   SMTP_PASSWORD=your_app_password
   ```

## Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set custom domain
vercel --prod --domains yourdomain.com
```

### Deploy to Other Platforms
- **Netlify**: Push to GitHub and connect repository
- **AWS Amplify**: Same GitHub connection method
- **Self-hosted**: Use `pnpm build` then deploy the `.next` folder

## Color Customization

The website uses a design system with CSS variables. To change colors:

File: `app/globals.css`

```css
:root {
  --primary: 142 72% 45%;        /* Green - main brand color */
  --secondary: 39 77% 50%;       /* Saffron/Orange - accent */
  --foreground: 37 20% 20%;      /* Text color */
  --background: 47 100% 98%;     /* Page background */
}
```

**HSL Color Format**: `hue saturation% lightness%`
- Adjust hue (0-360) to change color
- Adjust saturation (0-100%) for intensity
- Adjust lightness (0-100%) for brightness/darkness

## Typography

Font families are defined in `app/layout.tsx`:

```typescript
// Change fonts
import { Poppins, Inter } from 'next/font/google'

const font = Poppins({ subsets: ['latin'] })
```

## Common Customizations Checklist

- [ ] Update UPI ID and bank details
- [ ] Customize team member information
- [ ] Replace logo with your organization logo
- [ ] Update contact information
- [ ] Customize donation impact messages
- [ ] Update social media links
- [ ] Change organization address/location
- [ ] Update email addresses
- [ ] Customize donation amounts
- [ ] Verify invoice details
- [ ] Test donation flow with WhatsApp

## Testing

### Test Donation Flow
1. Go to `/donate`
2. Select donation amount
3. Fill donor form
4. System opens WhatsApp with pre-filled message
5. Check invoice is generated at `/invoice/[id]`

### Test Payment Links
1. Click on UPI payment button - should open UPI apps
2. Copy bank account details - verify they're correct
3. QR code placeholder displays properly

### Test Team Page
1. Navigate to `/team`
2. Verify all team members display correctly
3. Check contact information is accurate
4. Verify volunteer information

## Troubleshooting

### WhatsApp Link Not Opening
- Verify phone number format (10 digits for India)
- Ensure message is properly encoded
- Check browser WhatsApp Web support

### Invoice Not Displaying
- Clear browser cookies/cache
- Check sessionStorage in DevTools
- Verify invoice ID is correct in URL

### Images Not Loading
- Verify images exist in `/public/images/`
- Check image file names match URLs
- Verify image format is supported (JPG, PNG)

## Support & Help
- Check `FEATURES.md` for detailed feature documentation
- Review component comments in source code
- Check Next.js documentation for framework features

## Next Steps
1. Customize all the details mentioned above
2. Test the entire donation flow
3. Deploy to your domain
4. Share with your community
5. Monitor and gather feedback
