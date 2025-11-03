import React from 'react'

const Gallery = () => {
  const galleryItems = [
    { id: 1, gradient: 'from-[#667eea] to-[#764ba2]' },
    { id: 2, gradient: 'from-[#f093fb] to-[#f5576c]' },
    { id: 3, gradient: 'from-[#4facfe] to-[#00f2fe]' },
    { id: 4, gradient: 'from-[#fa709a] to-[#fee140]' },
    { id: 5, gradient: 'from-[#30cfd0] to-[#330867]' },
    { id: 6, gradient: 'from-[#a8edea] to-[#fed6e3]' },
  ]

  return (
    <section className="section-padding bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
            Gallery
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
            Beautiful <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Explore our collection of stunning designs and creative works.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="relative group cursor-pointer rounded-2xl overflow-hidden">
              <div className={`aspect-square bg-gradient-to-br ${item.gradient} transition-transform duration-400 group-hover:scale-105`}>
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                  <div className="text-center text-white transform translate-y-5 group-hover:translate-y-0 transition-transform duration-400">
                    <h4 className="text-2xl font-bold mb-2">Project {item.id}</h4>
                    <p className="text-white/90">Beautiful Design</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery

