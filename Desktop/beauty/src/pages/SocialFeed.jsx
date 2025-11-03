import React, { useState, useEffect } from 'react'
import { FiInstagram, FiTwitter } from 'react-icons/fi'

const SocialFeed = () => {
  const [instagramPosts, setInstagramPosts] = useState([])
  const [twitterPosts, setTwitterPosts] = useState([])

  useEffect(() => {
    setInstagramPosts([
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
        caption: 'Beautiful sunset views 🌅',
        likes: 1250,
        timestamp: '2 hours ago'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
        caption: 'Working on new projects ✨',
        likes: 890,
        timestamp: '5 hours ago'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1522202176988-66270c2a6877?w=400',
        caption: 'Team collaboration 🚀',
        likes: 2100,
        timestamp: '1 day ago'
      }
    ])

    setTwitterPosts([
      {
        id: 1,
        text: 'Excited to share our latest project! Check it out for amazing features and beautiful design. #webdev #design',
        author: '@beautiful',
        likes: 45,
        retweets: 12,
        timestamp: '3 hours ago'
      },
      {
        id: 2,
        text: 'Building something amazing with React and Tailwind. The future of web development is here! 💻',
        author: '@beautiful',
        likes: 78,
        retweets: 23,
        timestamp: '6 hours ago'
      },
      {
        id: 3,
        text: 'Just launched our new website! Modern, responsive, and beautiful. What do you think?',
        author: '@beautiful',
        likes: 120,
        retweets: 34,
        timestamp: '1 day ago'
      }
    ])
  }, [])

  return (
    <section className="section-padding bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
            Social Media
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
            Latest <span className="gradient-text">Updates</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Follow us on social media for the latest news, updates, and behind-the-scenes content.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Instagram Section */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] flex items-center justify-center text-2xl text-white">
                  <FiInstagram />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark">Instagram</h3>
                  <p className="text-sm text-slate-600">@beautiful</p>
                </div>
              </div>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg transition-all">
                Follow
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {instagramPosts.map((post) => (
                <div key={post.id} className="relative group cursor-pointer">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.caption}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/300/667eea/ffffff?text=Post+${post.id}`
                      }}
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-semibold">❤️ {post.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Twitter Section */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1DA1F2] flex items-center justify-center text-2xl text-white">
                  <FiTwitter />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark">Twitter</h3>
                  <p className="text-sm text-slate-600">@beautiful</p>
                </div>
              </div>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-full text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg transition-all">
                Follow
              </a>
            </div>
            <div className="space-y-4">
              {twitterPosts.map((tweet) => (
                <div key={tweet.id} className="bg-light rounded-2xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center text-white">
                      <FiTwitter />
                    </div>
                    <div>
                      <strong className="block text-sm text-dark">{tweet.author}</strong>
                      <span className="text-xs text-slate-500">{tweet.timestamp}</span>
                    </div>
                  </div>
                  <p className="text-dark mb-4 leading-relaxed">{tweet.text}</p>
                  <div className="flex gap-6 pt-4 border-t border-gray-200">
                    <button className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors text-sm">
                      <span>💬</span>
                      <span>Reply</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors text-sm">
                      <span>🔄</span>
                      <span>{tweet.retweets}</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors text-sm">
                      <span>❤️</span>
                      <span>{tweet.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Integration Info */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
          <h4 className="text-xl font-bold text-dark mb-4">Want to display your real posts?</h4>
          <p className="text-slate-600 mb-4">
            To integrate your actual Instagram and Twitter posts, you'll need to:
          </p>
          <ul className="space-y-2 text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">→</span>
              <strong>Instagram:</strong> Use Instagram Basic Display API or Instagram Graph API
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">→</span>
              <strong>Twitter:</strong> Use Twitter API v2 with Bearer Token authentication
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">→</span>
              Add your API credentials to environment variables
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">→</span>
              Implement API calls in the useEffect hook
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SocialFeed

