'use client'

import React from "react"

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Clock, Users, Heart, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    volunteerType: '',
    message: '',
  })

  const volunteerOpportunities = [
    {
      icon: Heart,
      title: 'Daily Care',
      description: 'Help with feeding, cleaning, and daily care of cows',
      commitment: '2-4 hours per day',
    },
    {
      icon: Users,
      title: 'Community Outreach',
      description: 'Participate in awareness programs and workshops',
      commitment: 'Flexible hours',
    },
    {
      icon: CheckCircle,
      title: 'Medical Support',
      description: 'Assist veterinary staff with animal health care',
      commitment: 'As per schedule',
    },
    {
      icon: Mail,
      title: 'Administrative Help',
      description: 'Support with documentation, fundraising, and communications',
      commitment: 'Flexible hours',
    },
  ]

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      details: ['Kamdhenu Gaushala', 'Location Address, City', 'State 12345'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 98765 43210', '+91 87654 32109'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@kamdhenu.org', 'volunteer@kamdhenu.org'],
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Monday - Sunday', '8:00 AM - 6:00 PM'],
    },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formData.phone || formData.phone.length < 10) {
      alert('Please enter a valid 10-digit WhatsApp number')
      return
    }

    // Create WhatsApp message with volunteer details
    let whatsappText = `*🙏 Kamdhenu Gaushala - Volunteer Inquiry 🙏*\n\n`
    whatsappText += `*Name:* ${formData.name}\n`
    whatsappText += `*Email:* ${formData.email}\n`
    whatsappText += `*Phone:* ${formData.phone}\n`
    whatsappText += `*Interested In:* ${formData.volunteerType}\n\n`
    whatsappText += `*Message:*\n${formData.message}\n\n`
    whatsappText += `---\n`
    whatsappText += `Thank you for your interest in Gau Seva!\n`
    whatsappText += `We will get back to you within 24 hours.\n\n`
    whatsappText += `*Volunteer Benefits:*\n`
    whatsappText += `✨ Make a real impact on cow welfare\n`
    whatsappText += `✨ Join a compassionate community\n`
    whatsappText += `✨ Flexible timing and roles\n`
    whatsappText += `✨ Spiritual growth opportunity\n\n`
    whatsappText += `Visit: https://kamdhenugaushala.org`

    // Create WhatsApp link
    const encodedText = encodeURIComponent(whatsappText)
    const whatsappLink = `https://wa.me/91${formData.phone}?text=${encodedText}`

    // Log for debugging
    console.log('Volunteer inquiry:', formData)

    // Reset form
    setFormData({ name: '', email: '', phone: '', volunteerType: '', message: '' })

    // Show success and open WhatsApp
    alert('Thank you for your interest! Opening WhatsApp to send your inquiry...')
    window.open(whatsappLink, '_blank')
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us in the mission of Gau Seva or learn more about our work.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <div key={index} className="bg-card border border-border rounded-xl p-6">
                  <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-3">{info.title}</h3>
                  <ul className="space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Volunteer Opportunities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We welcome volunteers of all ages and backgrounds. Choose the role that fits your schedule and interests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {volunteerOpportunities.map((opportunity, index) => {
              const Icon = opportunity.icon
              return (
                <Card key={index} className="bg-card border border-border p-6">
                  <div className="mb-4 inline-block p-3 bg-secondary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{opportunity.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{opportunity.description}</p>
                  <p className="text-xs bg-muted px-2 py-1 rounded text-foreground inline-block">{opportunity.commitment}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-border rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-2 text-center">Connect With Us</h2>
            <p className="text-muted-foreground text-center mb-8">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Volunteer Type */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">I am interested in</label>
                <select
                  name="volunteerType"
                  value={formData.volunteerType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground"
                >
                  <option value="">Select an option</option>
                  <option value="volunteering">Becoming a Volunteer</option>
                  <option value="donation">Making a Donation</option>
                  <option value="partnership">Partnership/Collaboration</option>
                  <option value="sponsorship">Cow Sponsorship</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your interest..."
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Submit Button */}
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3">
                Send Message
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                We respect your privacy. Your information will only be used to respond to your inquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Why Join Our Community?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Make a Real Impact',
                description: 'Your efforts directly improve the lives of rescued cows and the communities we serve.',
              },
              {
                title: 'Meaningful Community',
                description: 'Join a growing community of compassionate individuals united by the mission of Gau Seva.',
              },
              {
                title: 'Spiritual Growth',
                description: 'Participate in the sacred tradition of serving and protecting cows in Indian culture.',
              },
            ].map((benefit, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
