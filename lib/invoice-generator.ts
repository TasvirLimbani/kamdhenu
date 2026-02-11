export interface Invoice {
  id: string
  date: string
  amount: number
  donorName: string
  donorPhone: string
  paymentMethod: string
  transactionId?: string
  impact: string
}

export function generateInvoiceId(): string {
  const date = new Date()
  const timestamp = date.getTime().toString().slice(-6)
  return `KG-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${timestamp}`
}

export function generateInvoicePDF(invoice: Invoice): string {
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
    .container { max-width: 600px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 20px; border-bottom: 3px solid #8B6F47; padding-bottom: 15px; }
    .logo { font-size: 28px; color: #229C52; font-weight: bold; margin-bottom: 5px; }
    .subtitle { color: #666; font-size: 13px; }
    .invoice-title { font-size: 24px; font-weight: bold; color: #229C52; margin: 20px 0; }
    .details-section { margin: 20px 0; }
    .detail-row { display: flex; justify-content: space-between; margin: 8px 0; }
    .label { font-weight: bold; color: #333; }
    .value { color: #666; }
    .amount-section { background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0; }
    .amount-row { display: flex; justify-content: space-between; margin: 10px 0; font-size: 16px; }
    .total-amount { display: flex; justify-content: space-between; font-weight: bold; color: #229C52; font-size: 20px; border-top: 2px solid #8B6F47; padding-top: 10px; }
    .impact-section { background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; }
    .impact-title { font-weight: bold; color: #229C52; margin-bottom: 5px; }
    .impact-text { color: #555; }
    .footer { text-align: center; margin-top: 30px; padding-top: 15px; border-top: 1px solid #ccc; color: #999; font-size: 12px; }
    .thank-you { text-align: center; color: #229C52; font-weight: bold; margin: 15px 0; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">Kamdhenu Gaushala</div>
      <div class="subtitle">Serving Gau Mata with Devotion & Care</div>
      <div class="subtitle">Surat, Gujarat | E-8726/SURAT</div>
    </div>

    <div class="invoice-title">Donation Receipt</div>

    <div class="details-section">
      <div class="detail-row">
        <span class="label">Receipt Number:</span>
        <span class="value">${invoice.id}</span>
      </div>
      <div class="detail-row">
        <span class="label">Date:</span>
        <span class="value">${invoice.date}</span>
      </div>
      <div class="detail-row">
        <span class="label">Donor Name:</span>
        <span class="value">${invoice.donorName}</span>
      </div>
      <div class="detail-row">
        <span class="label">Phone:</span>
        <span class="value">${invoice.donorPhone}</span>
      </div>
      <div class="detail-row">
        <span class="label">Payment Method:</span>
        <span class="value">${invoice.paymentMethod}</span>
      </div>
      ${invoice.transactionId ? `<div class="detail-row"><span class="label">Transaction ID:</span><span class="value">${invoice.transactionId}</span></div>` : ''}
    </div>

    <div class="amount-section">
      <div class="amount-row">
        <span>Donation Amount</span>
        <span>₹${invoice.amount}</span>
      </div>
      <div class="total-amount">
        <span>Total Amount</span>
        <span>₹${invoice.amount}</span>
      </div>
    </div>

    <div class="impact-section">
      <div class="impact-title">Your Impact:</div>
      <div class="impact-text">${invoice.impact}</div>
    </div>

    <div class="thank-you">Thank you for your generosity and support to Gau Seva!</div>

    <div class="footer">
      <p>This is an auto-generated receipt. No signature required.</p>
      <p>Kamdhenu Gaushala | 80G Tax Certificate Available</p>
    </div>
  </div>
</body>
</html>
  `
  return htmlContent
}

export function generateWhatsAppMessage(invoice: Invoice, invoiceLink: string): string {
  const message = `🙏 *Donation Receipt from Kamdhenu Gaushala* 🙏

Receipt No: ${invoice.id}
Date: ${invoice.date}
Amount: ₹${invoice.amount}
Payment Method: ${invoice.paymentMethod}

*Your Impact:*
${invoice.impact}

Thank you for your support to Gau Seva! 🐄💚

View Receipt: ${invoiceLink}

"Serving Gau Mata with Devotion & Care"
Kamdhenu Gaushala, Surat
E-8726/SURAT`

  return encodeURIComponent(message)
}

export function createWhatsAppLink(phoneNumber: string, message: string): string {
  // Remove any non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '')
  return `https://wa.me/${cleanPhone}?text=${message}`
}
