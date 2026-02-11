'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { useState } from 'react'
import { X } from 'lucide-react'

interface GalleryImage {
  id: number
  title: string
  category: string
  emoji: string
}

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const galleryImages: GalleryImage[] = [
    { id: 1, title: 'Morning Feeding Time', category: 'Daily Care', emoji: '🌅' },
    { id: 2, title: 'Cows at Rest', category: 'Sanctuary', emoji: '😴' },
    { id: 3, title: 'Medical Checkup', category: 'Health', emoji: '⚕️' },
    { id: 4, title: 'Community Volunteers', category: 'Community', emoji: '🤝' },
    { id: 5, title: 'Grazing in Meadows', category: 'Wellness', emoji: '🌾' },
    { id: 6, title: 'Veterinary Care', category: 'Health', emoji: '💊' },
    { id: 7, title: 'Facility Tour', category: 'Infrastructure', emoji: '🏢' },
    { id: 8, title: 'Educational Workshop', category: 'Community', emoji: '📚' },
    { id: 9, title: 'Organic Products', category: 'Sustainability', emoji: '♻️' },
  ]

  const categories = ['All', 'Daily Care', 'Sanctuary', 'Health', 'Community', 'Wellness', 'Infrastructure', 'Sustainability']
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages = activeCategory === 'All' ? galleryImages : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Gallery</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Glimpses of our daily operations, care, and the community working together for Gau Seva.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="relative group overflow-hidden rounded-xl bg-muted aspect-square cursor-pointer"
              >
                <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-105 transition-transform duration-300">
                  {image.emoji}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-6">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <h3 className="text-white font-semibold text-lg">{image.title}</h3>
                    <p className="text-white/80 text-sm">{image.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div
            className="bg-background rounded-xl max-w-2xl w-full max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-50 p-2 bg-foreground/10 hover:bg-foreground/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            {/* Image */}
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 rounded-t-xl">
              <div className="text-9xl">{selectedImage.emoji}</div>
            </div>

            {/* Info */}
            <div className="p-8 border-t border-border">
              <h2 className="text-2xl font-bold text-foreground mb-2">{selectedImage.title}</h2>
              <p className="text-muted-foreground mb-4 text-sm">Category: {selectedImage.category}</p>
              <p className="text-muted-foreground">
                This image showcases the important work we do at Kamdhenu Gaushala. Every moment captured here represents our commitment to Gau Seva and animal welfare.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Stats */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8">Documenting Our Impact</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">{galleryImages.length}+</p>
              <p className="text-muted-foreground">Photos Shared</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-secondary mb-2">{categories.length - 1}</p>
              <p className="text-muted-foreground">Categories</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">Always</p>
              <p className="text-muted-foreground">Growing Collection</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
