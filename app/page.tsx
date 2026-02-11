import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Stats from '@/components/stats'
import Activities from '@/components/activities'
import CallToAction from '@/components/call-to-action'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Kamdhenu Gaushala - Serving Gau Mata with Devotion',
  description: 'Dedicated to cow protection and welfare. Join us in Gau Seva - rescue, shelter, and care for sacred cows.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Activities />
      <CallToAction />
      <Footer />
    </main>
  )
}
