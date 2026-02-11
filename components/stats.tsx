export default function Stats() {
  const stats = [
    {
      number: '500+',
      label: 'Sacred Cows Protected',
      description: 'Safe and healthy in our care',
    },
    {
      number: '14',
      label: 'Years of Service',
      description: 'Dedicated to Gau Seva since 2010',
    },
    {
      number: '5000+',
      label: 'Daily Meals Provided',
      description: 'Nutritious food for all cows',
    },
    {
      number: '2000+',
      label: 'Community Members',
      description: 'Supporting our mission',
    },
  ]

  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg">
                <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.number}</p>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
