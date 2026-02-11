import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Heart } from 'lucide-react'

const teamMembers = [
  {
    id: 1,
    name: 'Raj Kumar Patel',
    role: 'Founder & Chairman',
    experience: '20+ years in animal welfare',
    image: 'RK',
    bio: 'Dedicated to cow protection since 2004. Established Kamdhenu Gaushala with a mission to rescue and care for abandoned cows.',
    contact: 'raj@kamdhenugaushala.org',
    specialty: 'Strategic Planning & Rescue Operations',
  },
  {
    id: 2,
    name: 'Dr. Priya Sharma',
    role: 'Chief Veterinarian',
    experience: '15+ years in veterinary practice',
    image: 'PS',
    bio: 'Leading veterinary professional ensuring the health and wellness of all cows at our facility.',
    contact: 'dr.priya@kamdhenugaushala.org',
    specialty: 'Animal Healthcare & Medical Management',
  },
  {
    id: 3,
    name: 'Arvind Desai',
    role: 'Operations Manager',
    experience: '12+ years in facility management',
    image: 'AD',
    bio: 'Manages day-to-day operations, maintenance, and ensures optimal living conditions for all cows.',
    contact: 'arvind@kamdhenugaushala.org',
    specialty: 'Facility Management & Logistics',
  },
  {
    id: 4,
    name: 'Meera Gupta',
    role: 'Community Outreach Lead',
    experience: '10+ years in social work',
    image: 'MG',
    bio: 'Engages with the community, organizes outreach programs, and educates about cow welfare.',
    contact: 'meera@kamdhenugaushala.org',
    specialty: 'Community Engagement & Education',
  },
  {
    id: 5,
    name: 'Suresh Reddy',
    role: 'Senior Caretaker',
    experience: '18+ years with cattle',
    image: 'SR',
    bio: 'Leads the caretaking team with expertise in daily cow care, feeding, and nurturing.',
    contact: 'suresh@kamdhenugaushala.org',
    specialty: 'Daily Care & Feeding Programs',
  },
  {
    id: 6,
    name: 'Aisha Khan',
    role: 'Volunteer Coordinator',
    experience: '8+ years in volunteer management',
    image: 'AK',
    bio: 'Recruits, trains, and manages volunteers who help with various activities at the Gaushala.',
    contact: 'aisha@kamdhenugaushala.org',
    specialty: 'Volunteer Programs & Training',
  },
]

const departments = [
  {
    name: 'Medical & Healthcare',
    members: 4,
    description: 'Dedicated to preventive and curative healthcare for all cows',
    icon: '🏥',
  },
  {
    name: 'Nutrition & Feeding',
    members: 8,
    description: 'Ensures balanced diet and optimal nutrition for all animals',
    icon: '🌾',
  },
  {
    name: 'Facility Management',
    members: 6,
    description: 'Maintains shelter, water systems, and living areas',
    icon: '🏠',
  },
  {
    name: 'Community & Outreach',
    members: 5,
    description: 'Engages with donors, volunteers, and the community',
    icon: '🤝',
  },
]

export default function Team() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Team</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated professionals and volunteers committed to serving Gau Mata with devotion and care.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">United by Purpose</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our diverse team of professionals, veterinarians, caretakers, and volunteers work together every day to ensure that every cow receives the love, care, and respect they deserve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className="bg-card border border-border p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{dept.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{dept.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{dept.description}</p>
                <p className="text-primary font-bold">{dept.members} Members</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Leadership Team</h2>
            <p className="text-muted-foreground">Experienced professionals guiding our mission</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.id} className="bg-card border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center text-2xl font-bold text-primary">
                    {member.image}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-3">{member.role}</p>

                  <div className="mb-4 space-y-2">
                    <div className="flex items-start gap-2">
                      <Heart className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground">{member.experience}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground">{member.specialty}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{member.bio}</p>

                  <a
                    href={`mailto:${member.contact}`}
                    className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {member.contact}
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteers Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Volunteers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Beyond our core team, over 100 dedicated volunteers contribute their time and skills to support our mission.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border border-border p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Types of Volunteers</h3>
              <ul className="space-y-3">
                {[
                  'Daily Care Volunteers - Help with feeding and basic care',
                  'Medical Assistants - Support veterinary work',
                  'Community Outreach - Organize awareness programs',
                  'Administrative Support - Help with records and documentation',
                  'Skill-based Volunteers - Contribute specialized expertise',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-card border border-border p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Why Join Us?</h3>
              <ul className="space-y-3">
                {[
                  'Be part of a meaningful mission of animal welfare',
                  'Gain hands-on experience in animal care',
                  'Meet like-minded community members',
                  'Flexible volunteering schedules',
                  'Training and support provided',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors"
            >
              Join Our Volunteer Team
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
          <p className="text-muted-foreground mb-8">Have questions about our team or want to collaborate?</p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center">
              <Phone className="w-8 h-8 text-primary mb-3" />
              <p className="font-semibold text-foreground mb-1">Phone</p>
              <p className="text-muted-foreground">+91-261-XXXX-XXXX</p>
            </div>
            <div className="flex flex-col items-center">
              <Mail className="w-8 h-8 text-primary mb-3" />
              <p className="font-semibold text-foreground mb-1">Email</p>
              <p className="text-muted-foreground">info@kamdhenugaushala.org</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-8 h-8 text-primary mb-3" />
              <p className="font-semibold text-foreground mb-1">Location</p>
              <p className="text-muted-foreground">Surat, Gujarat</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
