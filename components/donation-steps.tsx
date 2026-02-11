'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Heart, Loader2, CheckCircle, AlertCircle, Copy, Check } from 'lucide-react'
import { generateInvoiceId, generateWhatsAppMessage, createWhatsAppLink } from '@/lib/invoice-generator'
import type { Invoice } from '@/lib/invoice-generator'

type Step = 'amount' | 'method' | 'details' | 'success'

interface PaymentDetails {
  upi: {
    id: string
    name: string
  }
  bank: {
    account: string
    ifsc: string
    name: string
    branch: string
  }
}

const PAYMENT_DETAILS: PaymentDetails = {
  upi: {
    id: 'kamdhenugaushala@okhdfcbank',
    name: 'Kamdhenu Gaushala',
  },
  bank: {
    account: '50200123456789',
    ifsc: 'HDFC0000050',
    name: 'HDFC Bank Limited - Surat',
    branch: 'Surat',
  },
}

export default function DonationSteps() {
  const [step, setStep] = useState<Step>('amount')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'bank' | 'qr' | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    transactionId: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [generatedInvoice, setGeneratedInvoice] = useState<Invoice | null>(null)

  const donationAmounts = [100, 250, 500, 1000, 2500, 5000, 10000]

  const getImpactText = (amount: number): string => {
    const impacts: Record<number, string> = {
      100: 'Feeds a cow for 1 day',
      250: 'Daily nutrition & water',
      500: 'Complete medical checkup',
      1000: 'Veterinary treatment',
      2500: 'Monthly care for 1 cow',
      5000: 'Complete medical package',
      10000: 'Sponsor a cow for 3 months',
    }
    return impacts[amount] || impacts[500]
  }

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const handleMethodSelect = (method: 'upi' | 'bank' | 'qr') => {
    setSelectedMethod(method)
    setStep('details')
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setError('Please enter your name')
      return false
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number')
      return false
    }
    if (!selectedAmount || selectedAmount <= 0) {
      setError('Please select a donation amount')
      return false
    }
    if (!formData.transactionId.trim()) {
      setError('Please enter your transaction ID from your payment app')
      return false
    }
    if (formData.transactionId.length < 6) {
      setError('Transaction ID must be at least 6 characters')
      return false
    }
    return true
  }

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const invoiceId = generateInvoiceId()
      const currentDate = new Date().toLocaleDateString('en-IN')

      const invoice: Invoice = {
        id: invoiceId,
        date: currentDate,
        amount: selectedAmount!,
        donorName: formData.name,
        donorPhone: formData.phone,
        paymentMethod: selectedMethod?.toUpperCase() || 'UPI',
        transactionId: formData.transactionId || undefined,
        impact: getImpactText(selectedAmount!),
      }

      setGeneratedInvoice(invoice)

      // Store invoice
      sessionStorage.setItem(`invoice_${invoiceId}`, JSON.stringify(invoice))

      // Generate WhatsApp message with payment details
      let whatsappText = `*🙏 Kamdhenu Gaushala - Donation Receipt 🙏*\n\n`
      whatsappText += `*DONATION CONFIRMED*\n`
      whatsappText += `═══════════════════════════════\n\n`
      whatsappText += `*Donation Amount:* ₹${invoice.amount}\n`
      whatsappText += `*Invoice ID:* ${invoice.id}\n`
      whatsappText += `*Donor Name:* ${invoice.donorName}\n`
      whatsappText += `*Date:* ${invoice.date}\n`
      whatsappText += `*Impact:* ${invoice.impact}\n\n`
      whatsappText += `*PAYMENT INFORMATION*\n`
      whatsappText += `═══════════════════════════════\n\n`
      whatsappText += `*🔐 Transaction ID:* ${formData.transactionId}\n`
      whatsappText += `*Payment Method:* ${selectedMethod?.toUpperCase()}\n\n`

      if (selectedMethod === 'upi') {
        whatsappText += `*Sent to UPI ID:* ${PAYMENT_DETAILS.upi.id}\n`
        whatsappText += `*Payee Name:* ${PAYMENT_DETAILS.upi.name}\n`
      } else if (selectedMethod === 'bank') {
        whatsappText += `*Bank Account:* ${PAYMENT_DETAILS.bank.account}\n`
        whatsappText += `*IFSC Code:* ${PAYMENT_DETAILS.bank.ifsc}\n`
        whatsappText += `*Bank:* ${PAYMENT_DETAILS.bank.name}\n`
      } else if (selectedMethod === 'qr') {
        whatsappText += `*Payment Method:* QR Code Scan\n`
        whatsappText += `*Please provide transaction ID:* ${formData.transactionId}\n`
      }

      whatsappText += `\n*NEXT STEPS*\n`
      whatsappText += `═══════════════════════════════\n`
      whatsappText += `✅ Save this receipt for your records\n`
      whatsappText += `✅ Our team will verify payment within 24 hours\n`
      whatsappText += `✅ You'll receive a formal invoice soon\n`
      whatsappText += `✅ Your donation helps save cows!\n\n`
      whatsappText += `*Thank you for supporting Gau Seva!* 🐄\n`
      whatsappText += `https://kamdhenugaushala.org\n`

      const whatsappLink = createWhatsAppLink(formData.phone, whatsappText)

      setSuccess(true)

      // Open WhatsApp after 1 second
      setTimeout(() => {
        window.open(whatsappLink, '_blank')
      }, 1000)

      setStep('success')
    } catch (err) {
      setError('Error processing donation. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Step Indicator */}
      <div className="flex gap-2 mb-8">
        <div className={`h-2 flex-1 rounded-full ${step === 'amount' || step === 'method' || step === 'details' || step === 'success' ? 'bg-primary' : 'bg-muted'}`} />
        <div className={`h-2 flex-1 rounded-full ${step === 'method' || step === 'details' || step === 'success' ? 'bg-primary' : 'bg-muted'}`} />
        <div className={`h-2 flex-1 rounded-full ${step === 'details' || step === 'success' ? 'bg-primary' : 'bg-muted'}`} />
        <div className={`h-2 flex-1 rounded-full ${step === 'success' ? 'bg-primary' : 'bg-muted'}`} />
      </div>

      {/* Step 1: Amount Selection */}
      {step === 'amount' && (
        <Card className="bg-card border border-border p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Step 1: Choose Donation Amount</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {donationAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setSelectedAmount(amount)
                  setStep('method')
                }}
                className={`p-4 rounded-lg font-semibold transition-all border-2 ${
                  selectedAmount === amount
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-foreground hover:border-primary'
                }`}
              >
                ₹{amount}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">Custom Amount</label>
            <input
              type="number"
              placeholder="Enter custom amount"
              onChange={(e) => setSelectedAmount(Number(e.target.value) || null)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              min="10"
            />
          </div>

          {selectedAmount && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm font-semibold text-foreground">Your Impact:</p>
              <p className="text-primary font-bold text-lg mt-1">₹{selectedAmount}</p>
              <p className="text-sm text-muted-foreground mt-2">{getImpactText(selectedAmount)}</p>
            </div>
          )}

          <Button
            onClick={() => setStep('method')}
            disabled={!selectedAmount}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3"
          >
            Continue to Payment Method
          </Button>
        </Card>
      )}

      {/* Step 2: Payment Method Selection */}
      {step === 'method' && (
        <Card className="bg-card border border-border p-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Step 2: Choose Payment Method</h2>
          <p className="text-muted-foreground mb-6">Amount: <span className="font-bold text-primary">₹{selectedAmount}</span></p>

          <div className="space-y-4 mb-6">
            {/* UPI */}
            <button
              onClick={() => handleMethodSelect('upi')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">UPI Payment</p>
                  <p className="text-sm text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                </div>
                <div className="text-primary">→</div>
              </div>
            </button>

            {/* Bank Transfer */}
            <button
              onClick={() => handleMethodSelect('bank')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">Bank Transfer</p>
                  <p className="text-sm text-muted-foreground">Direct account transfer</p>
                </div>
                <div className="text-primary">→</div>
              </div>
            </button>

            {/* QR Code */}
            <button
              onClick={() => handleMethodSelect('qr')}
              className="w-full p-4 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-foreground">QR Code Scan</p>
                  <p className="text-sm text-muted-foreground">Quick mobile scan</p>
                </div>
                <div className="text-primary">→</div>
              </div>
            </button>
          </div>

          <Button
            onClick={() => setStep('amount')}
            variant="outline"
            className="w-full border-border text-foreground hover:bg-muted"
          >
            Back
          </Button>
        </Card>
      )}

      {/* Step 3: Donor Details & Payment Info */}
      {step === 'details' && (
        <Card className="bg-card border border-border p-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Step 3: Confirm & Donate</h2>
          <p className="text-muted-foreground mb-6">
            Amount: <span className="font-bold text-primary">₹{selectedAmount}</span> • 
            Method: <span className="font-bold text-primary">{selectedMethod?.toUpperCase()}</span>
          </p>

          {error && (
            <div className="mb-6 flex gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          {/* Payment Details */}
          <div className="bg-muted/30 rounded-lg p-4 mb-6">
            <p className="font-semibold text-foreground mb-4">Payment Details:</p>
            {selectedMethod === 'upi' && (
              <div className="bg-background p-4 rounded-lg mb-4">
                <p className="text-xs text-muted-foreground mb-2">UPI ID</p>
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-foreground font-bold flex-1 break-all">{PAYMENT_DETAILS.upi.id}</code>
                  <button
                    onClick={() => copyToClipboard(PAYMENT_DETAILS.upi.id, 0)}
                    className="p-2 hover:bg-muted rounded"
                  >
                    {copiedIndex === 0 ? (
                      <Check className="w-4 h-4 text-primary" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {selectedMethod === 'bank' && (
              <div className="space-y-3">
                <div className="bg-background p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Account Number</p>
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-foreground font-bold">{PAYMENT_DETAILS.bank.account}</code>
                    <button onClick={() => copyToClipboard(PAYMENT_DETAILS.bank.account, 1)} className="p-1 hover:bg-muted rounded">
                      {copiedIndex === 1 ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                    </button>
                  </div>
                </div>
                <div className="bg-background p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">IFSC Code</p>
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-foreground font-bold">{PAYMENT_DETAILS.bank.ifsc}</code>
                    <button onClick={() => copyToClipboard(PAYMENT_DETAILS.bank.ifsc, 2)} className="p-1 hover:bg-muted rounded">
                      {copiedIndex === 2 ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'qr' && (
              <div className="bg-background p-4 rounded-lg text-center">
                <p className="text-muted-foreground mb-2">Scan QR code with any UPI app</p>
                <div className="inline-block p-4 bg-white rounded">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <rect width="120" height="120" fill="white" />
                    <text x="60" y="60" textAnchor="middle" fontSize="10" fill="black">QR Code</text>
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Donor Form */}
          <form onSubmit={handleDonate} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Your name"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">WhatsApp Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="10-digit number"
                maxLength={10}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email (Optional)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Transaction ID *</label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleFormChange}
                placeholder="Enter your payment transaction/reference ID"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                required
              />
              <p className="text-xs text-muted-foreground mt-1">You'll find this in your payment app (Google Pay, PhonePe, NEFT ref, etc.)</p>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4 mr-2" />
                  Donate & Generate Invoice
                </>
              )}
            </Button>
          </form>

          <div className="flex gap-3">
            <Button
              onClick={() => setStep('method')}
              variant="outline"
              className="flex-1 border-border text-foreground hover:bg-muted"
            >
              Back
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-4">
            Invoice will be sent to your WhatsApp number automatically
          </p>
        </Card>
      )}

      {/* Step 4: Success */}
      {step === 'success' && (
        <Card className="bg-card border border-border p-8 text-center">
          <div className="mb-6 inline-block p-4 bg-green-50 dark:bg-green-950/30 rounded-full">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-2">Thank You!</h2>
          <p className="text-muted-foreground mb-6">
            Your donation has been recorded and invoice is being sent to WhatsApp
          </p>

          {generatedInvoice && (
            <div className="bg-muted/30 rounded-lg p-6 mb-6 text-left space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Invoice ID</p>
                  <p className="font-bold text-foreground">{generatedInvoice.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="font-bold text-primary text-lg">₹{generatedInvoice.amount}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Donor</p>
                  <p className="font-bold text-foreground">{generatedInvoice.donorName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-bold text-foreground">{generatedInvoice.date}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-1">Transaction ID</p>
                <p className="font-bold text-lg text-primary break-all">{generatedInvoice.transactionId || 'Pending'}</p>
                <p className="text-xs text-muted-foreground mt-2">Check your WhatsApp for the full receipt</p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={() => {
                setStep('amount')
                setSelectedAmount(null)
                setSelectedMethod(null)
                setFormData({ name: '', phone: '', email: '', transactionId: '' })
                setSuccess(false)
              }}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Donate Again
            </Button>
            <Button
              onClick={() => (window.location.href = '/')}
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted"
            >
              Back to Home
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
