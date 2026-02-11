import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Check } from 'lucide-react'

export const metadata = {
  title: 'About Us - Kamdhenu Gaushala',
  description: 'Learn about our mission, vision, and the history of Kamdhenu Gaushala in protecting sacred cows.',
}

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">About Kamdhenu Gaushala</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Understanding our mission, values, and the sacred purpose behind our work.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Kamdhenu Gaushala was established in 2010 with a simple but profound mission: to protect and care for sacred cows. Founded by devoted individuals who recognized the spiritual and cultural significance of Gau Seva, our organization has grown to become a beacon of hope for abandoned and suffering cows.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Over the past fourteen years, we have rescued and provided shelter to more than 500 cows. Each cow in our care receives daily nutrition, medical attention, and the love and dignity they deserve. We believe that serving cows is not just an act of charity, but a sacred responsibility.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our work extends beyond the walls of our Gaushala. We actively engage with communities, conduct educational programs, and promote sustainable practices that honor both the environment and animal welfare.
              </p>
            </div>

            {/* Image Placeholder */}
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl aspect-square flex items-center justify-center">
              {/* <div className="text-center">
                <div className="text-6xl mb-4">🐄</div>
                <p className="text-muted-foreground">Gaushala Image</p>
              </div> */}
              <video
                src="/about.mp4"
                className="w-full h-full object-cover rounded-xl"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-card border border-border rounded-xl p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide comprehensive care, protection, and sanctuary to abandoned and suffering cows while promoting the values of Gau Seva within our community.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8">
              <h3 className="text-2xl font-bold text-secondary mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where every cow is treated with respect and dignity, where Gau Seva is celebrated as a spiritual practice, and where communities work together for animal welfare.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Values</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Compassion and devotion</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Transparency and integrity</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Community engagement</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Why Gau Seva Matters */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">Why Gau Seva Matters</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-2xl">🙏</span> Spiritual Significance
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  In Hindu culture and traditions, cows are revered as sacred beings. Serving cows (Gau Seva) is considered one of the highest forms of worship and compassion.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-2xl">🌍</span> Environmental Impact
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Cows contribute significantly to sustainable agriculture and environmental health through their natural products and organic waste that enriches soil.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-2xl">❤️</span> Animal Welfare
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Thousands of cows face abandonment and suffering. Gaushala protects them and provides medical care, nutrition, and a safe environment.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="text-2xl">🤝</span> Community Building
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Gau Seva brings communities together around a shared purpose of compassion and creates lasting bonds between volunteers and supporters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
