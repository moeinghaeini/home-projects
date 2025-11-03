import React from 'react'
import { FiCheckCircle } from 'react-icons/fi'

const About = () => {
  const benefits = [
    'Modern and responsive design',
    'Fast loading times',
    'SEO optimized',
    'Mobile-first approach',
    'Cross-browser compatible',
    'Accessibility standards'
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative mb-8 lg:mb-0">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-square bg-gradient-to-br from-[#667eea] to-[#764ba2] relative">
                <div className="absolute inset-0 flex items-center justify-center gap-5">
                  <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md animate-pulse"></div>
                  <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-10">
              <div className="text-center">
                <strong className="block text-3xl font-extrabold gradient-text">100%</strong>
                <span className="block text-sm text-slate-600 mt-2">Customizable</span>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
              About
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
              Built for <span className="gradient-text">Excellence</span>
            </h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              This beautiful website is crafted with the latest technologies 
              and best practices. Every detail is carefully considered to 
              provide an exceptional user experience.
            </p>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              We combine modern design principles with cutting-edge 
              development techniques to create something truly special.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 text-dark font-medium">
                  <FiCheckCircle className="text-green-500 text-2xl flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

