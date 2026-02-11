import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CallToAction() {
  const ctas = [
    {
      icon: '🤝',
      title: 'Volunteer With Us',
      description: 'Your time and dedication can directly impact cow welfare. Join our team of passionate volunteers.',
      href: '/contact',
      buttonText: 'Become a Volunteer',
    },
    {
      icon: '❤️',
      title: 'Make a Donation',
      description: 'Every donation goes directly to cow care, medical treatment, and facility improvements.',
      href: '/donate',
      buttonText: 'Donate Now',
    },
    {
      icon: '📚',
      title: 'Learn More',
      description: 'Understand the importance of Gau Seva and how you can contribute to this sacred mission.',
      href: '/about',
      buttonText: 'About Us',
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-muted/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How You Can Help</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Multiple ways to support Gau Seva and make a difference in the lives of sacred cows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ctas.map((cta, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-4xl mb-4">{cta.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{cta.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{cta.description}</p>
              <Button
                asChild
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 font-semibold w-full gap-2 bg-transparent"
              >
                <Link href={cta.href}>
                  {cta.buttonText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
