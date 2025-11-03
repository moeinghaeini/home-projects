import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiStar, FiZap, FiShield, FiTrendingUp, FiUsers, FiAward, FiHeart } from 'react-icons/fi'

const Home = () => {
  const features = [
    {
      icon: <FiZap />,
      title: 'Lightning Fast',
      description: 'Optimized for speed with cutting-edge technology and best practices.',
      gradient: 'from-[#667eea] to-[#764ba2]'
    },
    {
      icon: <FiShield />,
      title: 'Secure & Safe',
      description: 'Built with security in mind, protecting your data and privacy.',
      gradient: 'from-[#f093fb] to-[#f5576c]'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Scalable',
      description: 'Grows with your business, handling any scale effortlessly.',
      gradient: 'from-[#4facfe] to-[#00f2fe]'
    },
    {
      icon: <FiUsers />,
      title: 'User Friendly',
      description: 'Intuitive design that makes everything feel natural and easy.',
      gradient: 'from-[#fa709a] to-[#fee140]'
    },
    {
      icon: <FiAward />,
      title: 'Premium Quality',
      description: 'Crafted with attention to detail and excellence in every pixel.',
      gradient: 'from-[#30cfd0] to-[#330867]'
    },
    {
      icon: <FiHeart />,
      title: 'Made with Love',
      description: 'Every feature designed with passion and care for the best experience.',
      gradient: 'from-[#a8edea] to-[#fed6e3]'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#667eea] to-[#764ba2] overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up text-white">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30 mb-6">
                <FiStar className="mr-2" />
                <span className="text-sm font-medium">Welcome to the Future</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                Create Something
                <br />
                <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">Beautiful</span>
              </h1>
              <p className="text-xl mb-8 text-white/90 max-w-lg leading-relaxed">
                Experience the perfect blend of design and functionality. 
                A modern, responsive website that captivates your audience 
                from the first glance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary-custom">
                  Get Started
                  <FiArrowRight className="ml-2" />
                </Link>
                <Link to="/about" className="btn-outline-custom">
                  Learn More
                </Link>
              </div>
            </div>
            
            <div className="relative h-[500px] animate-fade-in">
              <div className="absolute w-[200px] h-[250px] top-0 left-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl animate-float">
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 rounded-2xl"></div>
              </div>
              <div className="absolute w-[180px] h-[220px] top-36 right-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 rounded-2xl"></div>
              </div>
              <div className="absolute w-[160px] h-[200px] bottom-0 left-36 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl animate-float" style={{ animationDelay: '4s' }}>
                <div className="w-full h-full bg-gradient-to-br from-white/20 to-white/5 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
              Features
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Discover the powerful features that make this website stand out 
              from the crowd. Built for modern needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl text-white shadow-lg mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

