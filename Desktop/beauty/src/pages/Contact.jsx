import React, { useState } from 'react'
import { FiSend, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
            Contact
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Have a question or want to work together? We'd love to hear from you.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-light rounded-2xl p-8 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center text-2xl text-white">
                <FiMail />
              </div>
              <h5 className="font-bold text-dark mb-2">Email</h5>
              <p className="text-slate-600">hello@beautiful.com</p>
            </div>
            <div className="bg-light rounded-2xl p-8 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center text-2xl text-white">
                <FiPhone />
              </div>
              <h5 className="font-bold text-dark mb-2">Phone</h5>
              <p className="text-slate-600">+1 (555) 123-4567</p>
            </div>
            <div className="bg-light rounded-2xl p-8 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center text-2xl text-white">
                <FiMapPin />
              </div>
              <h5 className="font-bold text-dark mb-2">Location</h5>
              <p className="text-slate-600">San Francisco, CA</p>
            </div>
          </div>

          <div className="bg-light rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <textarea
                rows={6}
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all mb-6 resize-none"
              />
              <div className="text-center">
                <button
                  type="submit"
                  className="px-10 py-4 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full font-semibold hover:-translate-y-1 hover:shadow-xl transition-all duration-300 inline-flex items-center"
                >
                  Send Message
                  <FiSend className="ml-2" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

