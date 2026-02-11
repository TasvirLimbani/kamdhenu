'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { QrCode, Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface PaymentMethodsProps {
  amount: number
}

export default function PaymentMethods({ amount }: PaymentMethodsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const upiDetails = {
    id: 'kamdhenugaushala@okhdfcbank',
    name: 'Kamdhenu Gaushala',
  }

  const bankDetails = {
    accountName: 'Kamdhenu Gaushala',
    accountNumber: '50200123456789',
    ifscCode: 'HDFC0000050',
    bankName: 'HDFC Bank Limited',
    branch: 'Surat',
  }

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const generateUPILink = () => {
    const upiUrl = `upi://pay?pa=${upiDetails.id}&pn=${encodeURIComponent(upiDetails.name)}&am=${amount}&tn=Donation%20to%20Kamdhenu%20Gaushala`
    window.location.href = upiUrl
  }

  return (
    <div className="space-y-6">
      {/* UPI Payment */}
      <Card className="bg-card border border-border p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">UPI Payment</h3>
            <p className="text-muted-foreground">Quick and secure UPI transfer</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-lg">
            <QrCode className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">UPI ID</p>
            <div className="flex items-center gap-3">
              <code className="flex-1 text-foreground font-mono text-lg break-all">{upiDetails.id}</code>
              <button
                onClick={() => copyToClipboard(upiDetails.id, 0)}
                className="p-2 hover:bg-muted rounded transition-colors"
              >
                {copiedIndex === 0 ? (
                  <Check className="w-5 h-5 text-primary" />
                ) : (
                  <Copy className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <Button
              onClick={generateUPILink}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Pay with UPI
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-muted bg-transparent">
              Open UPI App
            </Button>
          </div>

          <p className="text-xs text-muted-foreground pt-2">
            Works with Google Pay, PhonePe, Paytm, WhatsApp Pay, and other UPI apps
          </p>
        </div>
      </Card>

      {/* QR Code Payment */}
      <Card className="bg-card border border-border p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">QR Code Payment</h3>
            <p className="text-muted-foreground">Scan to donate instantly</p>
          </div>
          <div className="p-3 bg-secondary/10 rounded-lg">
            <QrCode className="w-6 h-6 text-secondary" />
          </div>
        </div>

        <div className="bg-muted/30 p-8 rounded-lg text-center mb-4">
          <div className="inline-block bg-white p-4 rounded">
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              className="text-foreground"
            >
              <rect width="200" height="200" fill="white" />
              <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fontSize="14" fill="black">
                [QR Code Placeholder]
              </text>
            </svg>
          </div>
          <p className="text-sm text-muted-foreground mt-4">QR codes will be generated with actual UPI link</p>
        </div>

        <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold">
          Generate QR Code
        </Button>
      </Card>

      {/* Bank Transfer */}
      <Card className="bg-card border border-border p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">Bank Transfer</h3>
            <p className="text-muted-foreground">Direct bank account transfer</p>
          </div>
          <div className="p-3 bg-accent/10 rounded-lg">
            <QrCode className="w-6 h-6 text-accent" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Account Holder Name</p>
            <div className="flex items-center justify-between">
              <p className="text-foreground font-semibold">{bankDetails.accountName}</p>
              <button
                onClick={() => copyToClipboard(bankDetails.accountName, 1)}
                className="p-1 hover:bg-muted rounded"
              >
                {copiedIndex === 1 ? (
                  <Check className="w-4 h-4 text-primary" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Account Number</p>
            <div className="flex items-center justify-between">
              <code className="text-foreground font-mono">{bankDetails.accountNumber}</code>
              <button
                onClick={() => copyToClipboard(bankDetails.accountNumber, 2)}
                className="p-1 hover:bg-muted rounded"
              >
                {copiedIndex === 2 ? (
                  <Check className="w-4 h-4 text-primary" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">IFSC Code</p>
            <div className="flex items-center justify-between">
              <code className="text-foreground font-mono font-bold">{bankDetails.ifscCode}</code>
              <button
                onClick={() => copyToClipboard(bankDetails.ifscCode, 3)}
                className="p-1 hover:bg-muted rounded"
              >
                {copiedIndex === 3 ? (
                  <Check className="w-4 h-4 text-primary" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Bank & Branch</p>
            <p className="text-foreground">{bankDetails.bankName}</p>
            <p className="text-sm text-muted-foreground">{bankDetails.branch}</p>
          </div>

          <p className="text-xs text-muted-foreground bg-amber-50 dark:bg-amber-950/30 p-3 rounded border border-amber-200 dark:border-amber-800">
            Please mention your name and phone number as remarks while transferring to help us identify your donation.
          </p>
        </div>
      </Card>

      {/* Additional Note */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          All donations are 100% secure and transparent. You will receive an automatic invoice and receipt on your WhatsApp within minutes of successful payment.
        </p>
      </div>
    </div>
  )
}
