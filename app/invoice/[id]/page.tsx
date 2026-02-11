'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Download, Share2, Home } from 'lucide-react'
import Link from 'next/link'
import type { Invoice } from '@/lib/invoice-generator'

interface InvoicePageProps {
  params: {
    id: string
  }
}

export default function InvoicePage({ params }: InvoicePageProps) {
  const [invoice, setInvoice] = useState<Invoice | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const invoiceData = sessionStorage.getItem(`invoice_${params.id}`)
    if (invoiceData) {
      setInvoice(JSON.parse(invoiceData))
    }
    setLoading(false)
  }, [params.id])

  const handleDownloadPDF = () => {
    const htmlContent = sessionStorage.getItem(`invoice_html_${params.id}`)
    if (htmlContent) {
      const element = document.createElement('a')
      element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent))
      element.setAttribute('download', `invoice_${params.id}.html`)
      element.style.display = 'none'
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    }
  }

  const handleShare = async () => {
    if (navigator.share && invoice) {
      try {
        await navigator.share({
          title: `Donation Receipt - ${params.id}`,
          text: `I just donated ₹${invoice.amount} to Kamdhenu Gaushala!`,
          url: window.location.href,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading invoice...</p>
      </div>
    )
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Invoice Not Found</h1>
          <p className="text-muted-foreground mb-6">The requested invoice could not be found. Please try generating a new donation.</p>
        </div>
        <Link href="/donate">
          <Button className="bg-primary hover:bg-primary/90">
            <Home className="w-4 h-4 mr-2" />
            Back to Donate
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Invoice Container */}
        <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center text-primary-foreground">
            <h1 className="text-4xl font-bold mb-2">Kamdhenu Gaushala</h1>
            <p className="text-primary-foreground/90">Serving Gau Mata with Devotion & Care</p>
            <p className="text-sm text-primary-foreground/80">Surat, Gujarat | E-8726/SURAT</p>
          </div>

          {/* Invoice Title */}
          <div className="text-center py-8 border-b border-border">
            <h2 className="text-3xl font-bold text-foreground">Donation Receipt</h2>
          </div>

          {/* Invoice Content */}
          <div className="p-8 space-y-6">
            {/* Details Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Receipt Number</p>
                <p className="text-lg font-semibold text-foreground">{invoice.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Date</p>
                <p className="text-lg font-semibold text-foreground">{invoice.date}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Donor Name</p>
                <p className="text-lg font-semibold text-foreground">{invoice.donorName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="text-lg font-semibold text-foreground">{invoice.donorPhone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Payment Method</p>
                <p className="text-lg font-semibold text-foreground">{invoice.paymentMethod}</p>
              </div>
              {invoice.transactionId && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Transaction ID</p>
                  <p className="text-lg font-semibold text-foreground">{invoice.transactionId}</p>
                </div>
              )}
            </div>

            {/* Amount Section */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground">Donation Amount</span>
                <span className="text-2xl font-bold text-primary">₹{invoice.amount}</span>
              </div>
              <div className="border-t border-primary/20 pt-4 flex justify-between items-center">
                <span className="font-semibold text-foreground">Total Amount</span>
                <span className="text-3xl font-bold text-primary">₹{invoice.amount}</span>
              </div>
            </div>

            {/* Impact Section */}
            <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-2">Your Impact</p>
              <p className="text-lg text-foreground font-semibold">{invoice.impact}</p>
            </div>

            {/* Thank You Message */}
            <div className="text-center py-6 border-t border-border">
              <p className="text-lg font-semibold text-foreground mb-2">Thank You!</p>
              <p className="text-muted-foreground">
                Your generosity and support to Gau Seva is deeply appreciated. Together, we make a difference in the lives of these sacred animals.
              </p>
            </div>

            {/* Footer */}
            <div className="text-center text-sm text-muted-foreground border-t border-border pt-6">
              <p>This is an auto-generated receipt. No signature required.</p>
              <p>Kamdhenu Gaushala | 80G Tax Certificate Available</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <Button onClick={handleDownloadPDF} className="bg-primary hover:bg-primary/90">
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
          {navigator.share && (
            <Button onClick={handleShare} variant="outline" className="border-border bg-transparent">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          )}
          <Link href="/">
            <Button variant="outline" className="border-border bg-transparent">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>

        {/* Information Box */}
        <div className="mt-8 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Invoice sent to WhatsApp</p>
          <p className="text-foreground font-semibold">Check your WhatsApp for the automatic receipt!</p>
        </div>
      </div>
    </div>
  )
}
