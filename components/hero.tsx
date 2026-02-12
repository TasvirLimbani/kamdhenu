// import { Button } from '@/components/ui/button'
// import Link from 'next/link'

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background to-background/90">

//       {/* Decorative background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//         {/* Badge */}
//         <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
//           <p className="text-sm font-semibold text-primary">Serving Gau Mata Since 2010</p>
//         </div>

//         {/* Main Heading */}
//         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
//           Serving Gau Mata with <span className="text-primary">Devotion & Care</span>
//         </h1>

//         {/* Subheading */}
//         <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
//           Kamdhenu Gaushala is dedicated to the protection, welfare, and care of sacred cows. Join us in this sacred mission of Gau Seva.
//         </p>

//         {/* CTA Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
//           <Button
//             asChild
//             size="lg"
//             className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
//           >
//             <Link href="/donate">Donate Now</Link>
//           </Button>
//           <Button
//             asChild
//             variant="outline"
//             size="lg"
//             className="border-primary text-primary hover:bg-primary/10 font-semibold bg-transparent"
//           >
//             <Link href="/contact">Become a Volunteer</Link>
//           </Button>
//         </div>

//         {/* Trust indicators */}
//         <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 bg-primary rounded-full"></span>
//             <span>100% Transparent</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 bg-secondary rounded-full"></span>
//             <span>Daily Cow Care</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="w-2 h-2 bg-primary rounded-full"></span>
//             <span>Community Driven</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }










import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import Kamdhenulogo from "@/public/kamdhenu.jpg"

export default function HeroPage() {
  return (
    <>
      {/* ================= NEW SECTION (LEFT + RIGHT) ================= */}
      <section className="relative py-28 bg-gradient-to-br from-[#FFF7E8] via-[#FFFDF8] to-[#F6FBEF]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#3B2F1E] mb-6">
              Serving <span className="text-primary">Gau Mata</span>
            </h2>

            <p className="text-lg text-[#5A4A3A] leading-relaxed mb-5">
              <strong>Kamdhenu</strong> is a sacred initiative devoted to
              <strong className="text-[#C88A2D]"> Gau Seva</strong> — the selfless
              service of Gau Mata, who is revered as the mother of all living beings
              in Indian culture.
            </p>

            <p className="text-[#6B5A48] leading-relaxed mb-5">
              We provide a safe, loving Gaushala where cows are protected,
              nourished, and cared for throughout their lives. Our work
              combines compassion, tradition, and responsibility.
            </p>

            <p className="text-[#6B5A48] leading-relaxed mb-8">
              Through organic practices, cow-based farming, and community
              participation, Kamdhenu strives to preserve dharmic values
              and promote a healthier, sustainable future.
            </p>

          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative flex justify-center">
            <div className="relative w-[360px] h-[360px] rounded-3xl bg-white shadow-2xl overflow-hidden">

              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl ring-2 ring-[#C88A2D]/30 pointer-events-none"></div>

              <Image
                src={Kamdhenulogo}
                alt="Kamdhenu Gau Mata"
                fill
                priority

                className="object-contain"
              />

            </div>

          </div>

        </div>
      </section>

      {/* ================= OLD HERO SECTION (NO CHANGES) ================= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background to-background/90">

        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          {/* Badge */}
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
            <p className="text-sm font-semibold text-primary">Serving Gau Mata Since 2010</p>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Serving Gau Mata with <span className="text-primary">Devotion & Care</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Kamdhenu Gaushala is dedicated to the protection, welfare, and care of sacred cows. Join us in this sacred mission of Gau Seva.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <Link href="/donate">Donate Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/10 font-semibold bg-transparent"
            >
              <Link href="/contact">Become a Volunteer</Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span>100% Transparent</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              <span>Daily Cow Care</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              <span>Community Driven</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
