import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { Heart, Stethoscope, Leaf, Users, Zap, Shield } from 'lucide-react'

export default function Activities() {
  const activities = [
    {
      icon: Heart,
      title: 'Cow Rescue & Shelter',
      description: 'We rescue abandoned and sick cows from streets and provide them safe shelter and loving care.',
    },
    {
      icon: Stethoscope,
      title: 'Medical Care',
      description: 'Professional veterinary care, treatments, and vaccinations to ensure the health of every cow.',
    },
    {
      icon: Leaf,
      title: 'Organic Nutrition',
      description: 'Daily meals with organic fodder, grains, and supplements for optimal health and energy.',
    },
    {
      icon: Users,
      title: 'Community Programs',
      description: 'Educational programs and workshops on Gau Seva and sustainable farming practices.',
    },
    {
      icon: Zap,
      title: 'Sustainable Products',
      description: 'Organic fertilizers and products from cow dung supporting environmental sustainability.',
    },
    {
      icon: Shield,
      title: 'Lifetime Protection',
      description: 'Once rescued, each cow receives permanent protection and care for their entire lifespan.',
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-sm font-semibold text-primary mb-2">Our Mission</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Core Activities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive care and protection through multiple initiatives focused on cow welfare and community education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <Card
                key={index}
                className="bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-6 rounded-xl"
              >
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{activity.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{activity.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/activities"
            className="inline-block px-6 py-2 text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Learn More About Our Activities →
          </Link>
        </div>
      </div>
    </section>
  )
}
