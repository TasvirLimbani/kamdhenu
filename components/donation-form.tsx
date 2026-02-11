'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Heart, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { generateInvoiceId, generateInvoicePDF, generateWhatsAppMessage, createWhatsAppLink } from '@/lib/invoice-generator'
import type { Invoice } from '@/lib/invoice-generator'

interface DonationFormProps {
  selectedAmount: number | null
}

interface FormData {
  name: string
  phone: string
  email: string
  paymentMethod: string
  transactionId: string
}

const donationImpactMap: Record<number, string> = {
  100: 'Feeds a cow for 1 day with nutritious food',
  250: 'Provides drinking water and shelter for a day',
  500: 'Complete medical checkup for a cow',
  1000: 'Full veterinary treatment and medicines',
  2500: 'Monthly nutrition program for 1 cow',
  5000: 'Complete medical care package',
  10000: 'Sponsor a cow for 3 months',
}

export default function DonationForm({ selectedAmount }: DonationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    paymentMethod: 'upi',
    transactionId: '',
  })

  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name')
      return false
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone number')
      return false
    }
    if (!selectedAmount || selectedAmount <= 0) {
      setErrorMessage('Please select a donation amount')
      return false
    }
    return true
  }

  const getImpactText = (amount: number): string => {
    return donationImpactMap[amount] || donationImpactMap[500]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      const invoiceId = generateInvoiceId()
      const currentDate = new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })

      const invoice: Invoice = {
        id: invoiceId,
        date: currentDate,
        amount: selectedAmount!,
        donorName: formData.name,
        donorPhone: formData.phone,
        paymentMethod: formData.paymentMethod.toUpperCase(),
        transactionId: formData.transactionId || undefined,
        impact: getImpactText(selectedAmount!),
      }

      // Generate invoice PDF HTML
      const invoicePdfHtml = generateInvoicePDF(invoice)

      // Store invoice data in sessionStorage for display
      sessionStorage.setItem(`invoice_${invoiceId}`, JSON.stringify(invoice))
      sessionStorage.setItem(`invoice_html_${invoiceId}`, invoicePdfHtml)

      // Generate WhatsApp message
      const invoiceLink = `${window.location.origin}/invoice/${invoiceId}`
      const whatsappMessage = generateWhatsAppMessage(invoice, invoiceLink)
      const whatsappLink = createWhatsAppLink(formData.phone, whatsappMessage)

      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccessMessage(
        `Donation received! Invoice #${invoiceId} has been generated. Redirecting to WhatsApp to send receipt...`
      )

      // Redirect to WhatsApp after short delay
      setTimeout(() => {
        window.open(whatsappLink, '_blank')
      }, 1000)

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        paymentMethod: 'upi',
        transactionId: '',
      })
    } catch (error) {
      setErrorMessage(
        'Error processing donation. Please try again or contact us at support@kamdhenugaushala.org'
      )
      console.error('Donation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="bg-card border border-border p-8">
      <h3 className="text-2xl font-bold text-foreground mb-6">Donate Now</h3>

      {successMessage && (
        <div className="mb-6 flex gap-3 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-700 dark:text-green-300">{successMessage}</p>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 flex gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 dark:text-red-300">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your full name"
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="10-digit mobile number"
            maxLength={10}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">Invoice will be sent to this WhatsApp number</p>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Optional"
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          />
        </div>

        <div>
          <label htmlFor="paymentMethod" className="block text-sm font-medium text-foreground mb-2">
            Payment Method *
          </label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          >
            <option value="upi">UPI Payment</option>
            <option value="bank">Bank Transfer</option>
            <option value="qr">QR Code Scan</option>
          </select>
        </div>

        <div>
          <label htmlFor="transactionId" className="block text-sm font-medium text-foreground mb-2">
            Transaction ID (if applicable)
          </label>
          <input
            type="text"
            id="transactionId"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleInputChange}
            placeholder="Optional - helps us track your donation"
            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          />
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-6">
          <p className="text-sm font-semibold text-foreground mb-1">Donation Summary</p>
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">Amount:</span>
            <span className="text-xl font-bold text-primary">₹{selectedAmount || 0}</span>
          </div>
          <p className="text-sm text-muted-foreground">{getImpactText(selectedAmount || 500)}</p>
        </div>

        <Button
          type="submit"
          disabled={isLoading || !selectedAmount}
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
              Confirm Donation & Generate Invoice
            </>
          )}
        </Button>

        <p className="text-xs text-center text-muted-foreground mt-4">
          Your invoice will be automatically sent to your WhatsApp number after payment confirmation.
        </p>
      </form>
    </Card>
  )
}
