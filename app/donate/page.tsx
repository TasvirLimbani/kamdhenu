'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'
import DonationSteps from '@/components/donation-steps'

export default function Donate() {
  const donationImpacts = [
    {
      amount: '₹100',
      impact: 'Feeds a cow for 1 day',
    },
    {
      amount: '₹500',
      impact: 'Medical checkup for a cow',
    },
    {
      amount: '₹1000',
      impact: 'Veterinary treatment',
    },
    {
      amount: '₹2500',
      impact: 'Monthly nutrition for 1 cow',
    },
    {
      amount: '₹5000',
      impact: 'Complete medical care package',
    },
    {
      amount: '₹10000+',
      impact: 'Sponsor a cow for a year',
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Support Gau Seva</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose donation amount → Select payment method → Receive automatic invoice on WhatsApp. Your donation directly helps us rescue, protect, and care for sacred cows.
          </p>
        </div>
      </section>

      {/* Donation Impact */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Your Impact Matters</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See exactly how your donation helps protect and care for sacred cows.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {donationImpacts.map((impact, index) => (
              <Card key={index} className="bg-card border border-border p-6 text-center">
                <p className="text-2xl font-bold text-primary mb-2">{impact.amount}</p>
                <p className="text-muted-foreground">{impact.impact}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Steps */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <DonationSteps />
        </div>
      </section>

      {/* Why Donate */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Why Donate to Kamdhenu?</h2>

          <div className="space-y-4">
            {[
              'Every rupee goes directly to cow care, medical treatment, and facility improvements',
              'Complete transparency - detailed reports on how donations are used',
              '100% of your donation is tax-deductible (80G registration available)',
              'Your donation provides lifelong care for rescued cows',
              'You become part of a sacred mission to protect Gau Mata',
              'Regular updates and impact reports for donors',
            ].map((reason, index) => (
              <div key={index} className="flex items-start gap-4">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: 'Is my donation tax-deductible?',
                a: 'Yes, Kamdhenu Gaushala is registered under 80G. You will receive a tax certificate for your donation.',
              },
              {
                q: 'Can I donate monthly?',
                a: 'Yes, we offer monthly donation plans. You can set up automatic transfers through UPI or bank account.',
              },
              {
                q: 'How is my donation used?',
                a: 'All donations are used for cow food, medical care, facility maintenance, and welfare programs. We provide detailed reports quarterly.',
              },
              {
                q: 'Can I sponsor a specific cow?',
                a: 'Yes, you can sponsor a cow for a year or more. We will provide updates and photos of your sponsored cow.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
