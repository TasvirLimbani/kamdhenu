import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Heart, Stethoscope, Leaf, Users, Zap, Shield, Target, Droplet } from 'lucide-react'

export const metadata = {
  title: 'Our Activities - Kamdhenu Gaushala',
  description: 'Explore our comprehensive programs and initiatives focused on cow welfare and community education.',
}

export default function Activities() {
  const mainActivities = [
    {
      icon: Heart,
      title: 'Cow Rescue & Shelter',
      image: '/CowRescueShelter.png',
      description:
        'We rescue abandoned, injured, and sick cows from the streets and provide them with safe shelter, clean facilities, and round-the-clock care. Our team works tirelessly to find and protect vulnerable animals.',
      details: [
        'Street rescue operations',
        'Safe sanctuary facilities',
        '24/7 monitoring and care',
        'Individual attention to each cow',
      ],
    },
    {
      icon: Stethoscope,
      title: 'Medical Care & Treatment',
      image: '/MedicalCare.png',
      description:
        'Professional veterinary care is a cornerstone of our work. We provide comprehensive medical treatment, vaccinations, disease prevention, and health monitoring to ensure optimal wellbeing.',
      details: [
        'Regular veterinary check-ups',
        'Emergency medical treatment',
        'Vaccination programs',
        'Disease prevention initiatives',
      ],
    },
    {
      icon: Leaf,
      title: 'Organic Nutrition Program',
      image: '/OrganicNutrition.png',
      description:
        'Every cow receives daily meals consisting of organic fodder, nutritious grains, mineral supplements, and fresh water. Our nutrition program is designed by veterinary experts.',
      details: [
        'Organic fodder cultivation',
        'Balanced grain supplements',
        'Mineral and vitamin fortification',
        'Customized diet plans',
      ],
    },
    {
      icon: Users,
      title: 'Community Education',
      image: '/CommunityEducation.png',
      description:
        'We conduct workshops, seminars, and awareness programs to educate communities about the importance of Gau Seva, animal welfare, and sustainable farming practices.',
      details: [
        'School and college programs',
        'Community workshops',
        'Gau Seva awareness campaigns',
        'Farming technique training',
      ],
    },
    {
      icon: Zap,
      title: 'Organic Product Development',
      image: '/OrganicProduct.png',
      description:
        'We produce and promote organic fertilizers, compost, and other sustainable products derived from cow dung, supporting environmental sustainability and farmer livelihoods.',
      details: [
        'Organic fertilizer production',
        'Compost manufacturing',
        'Biogas generation',
        'Sustainable product promotion',
      ],
    },
    {
      icon: Shield,
      title: 'Lifetime Protection Initiative',
      image: '/LifetimeProtection.png',
      description:
        'Once a cow arrives at Kamdhenu Gaushala, we guarantee lifelong protection, care, and sanctuary. No animal is ever abandoned or sold for commercial purposes.',
      details: [
        'Permanent sanctuary status',
        'Lifelong medical care',
        'Dignified living conditions',
        'Final rites with honor',
      ],
    },
  ]

  const supportPrograms = [
    {
      icon: Droplet,
      title: 'Water & Hygiene',
      description: 'Fresh clean water and hygiene maintenance for all cows throughout the day.',
    },
    {
      icon: Target,
      title: 'Behavioral Care',
      description: 'Expert handling and behavioral care to ensure emotional wellbeing of each animal.',
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Activities & Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive programs dedicated to cow welfare and community empowerment.
          </p>
        </div>
      </section>

      {/* Main Activities */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {mainActivities.map((activity, index) => {
              const Icon = activity.icon
              return (
                <div key={index} className="grid md:grid-cols-2 gap-8 items-start">
                  <div className={index % 2 === 0 ? 'order-1' : 'md:order-2'}>
                    <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl aspect-square flex items-center justify-center">
                      <img src={activity.image} alt="" className="w-full h-full object-cover rounded-xl" />
                    </div>
                  </div>

                  <div className={index % 2 === 0 ? 'order-2' : 'md:order-1'}>
                    <div className="inline-block p-3 bg-primary/10 rounded-lg mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground mb-4">{activity.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{activity.description}</p>

                    <div className="grid grid-cols-2 gap-3">
                      {activity.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Support Programs */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Supporting Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Additional initiatives that complement our core activities.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {supportPrograms.map((program, index) => {
              const Icon = program.icon
              return (
                <Card key={index} className="bg-card border border-border p-8">
                  <div className="mb-4 inline-block p-3 bg-secondary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3">{program.title}</h4>
                  <p className="text-muted-foreground">{program.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Impact</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">500+</p>
                <p className="text-muted-foreground">Cows rescued and protected since 2010</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-secondary mb-2">5000+</p>
                <p className="text-muted-foreground">Daily meals and care provided</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary mb-2">2000+</p>
                <p className="text-muted-foreground">Community members engaged and involved</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
