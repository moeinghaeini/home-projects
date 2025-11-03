import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FiInstagram, FiTwitter } from 'react-icons/fi'

const SocialFeed = () => {
  const [instagramPosts, setInstagramPosts] = useState([])
  const [twitterPosts, setTwitterPosts] = useState([])

  // Note: For production, you'll need to integrate with Instagram Basic Display API
  // and Twitter API v2. For now, this shows placeholder structure.
  
  // Sample data structure - replace with actual API calls
  useEffect(() => {
    // Placeholder posts - in production, fetch from APIs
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
        text: 'Building something amazing with React and Bootstrap. The future of web development is here! 💻',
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
    <section id="social" className="social-feed-section section-padding">
      <Container>
        <Row className="mb-5">
          <Col lg={8} className="mx-auto text-center">
            <div className="section-header">
              <span className="section-badge">Social Media</span>
              <h2 className="section-title mt-3 mb-4">
                Latest <span className="gradient-text">Updates</span>
              </h2>
              <p className="section-description">
                Follow us on social media for the latest news, updates, and behind-the-scenes content.
              </p>
            </div>
          </Col>
        </Row>

        <Row className="g-4 mb-5">
          {/* Instagram Section */}
          <Col lg={6}>
            <div className="social-platform-card">
              <div className="platform-header">
                <div className="platform-icon instagram-icon">
                  <FiInstagram />
                </div>
                <div>
                  <h3 className="platform-title">Instagram</h3>
                  <p className="platform-handle">@beautiful</p>
                </div>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="follow-btn"
                >
                  Follow
                </a>
              </div>
              <div className="posts-grid">
                {instagramPosts.map((post) => (
                  <div key={post.id} className="instagram-post">
                    <div className="post-image-wrapper">
                      <img 
                        src={post.image} 
                        alt={post.caption}
                        className="post-image"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/300x300/667eea/ffffff?text=Post+${post.id}`
                        }}
                      />
                      <div className="post-overlay">
                        <div className="post-stats">
                          <span>❤️ {post.likes}</span>
                        </div>
                      </div>
                    </div>
                    <div className="post-info">
                      <p className="post-caption">{post.caption}</p>
                      <span className="post-time">{post.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>

          {/* Twitter Section */}
          <Col lg={6}>
            <div className="social-platform-card">
              <div className="platform-header">
                <div className="platform-icon twitter-icon">
                  <FiTwitter />
                </div>
                <div>
                  <h3 className="platform-title">Twitter</h3>
                  <p className="platform-handle">@beautiful</p>
                </div>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="follow-btn"
                >
                  Follow
                </a>
              </div>
              <div className="tweets-container">
                {twitterPosts.map((tweet) => (
                  <div key={tweet.id} className="tweet-card">
                    <div className="tweet-header">
                      <div className="tweet-avatar">
                        <FiTwitter />
                      </div>
                      <div className="tweet-author-info">
                        <strong>{tweet.author}</strong>
                        <span className="tweet-time">{tweet.timestamp}</span>
                      </div>
                    </div>
                    <p className="tweet-text">{tweet.text}</p>
                    <div className="tweet-actions">
                      <button className="tweet-action-btn">
                        <span>💬</span>
                        <span>Reply</span>
                      </button>
                      <button className="tweet-action-btn">
                        <span>🔄</span>
                        <span>{tweet.retweets}</span>
                      </button>
                      <button className="tweet-action-btn">
                        <span>❤️</span>
                        <span>{tweet.likes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>

        {/* Integration Instructions */}
        <Row>
          <Col lg={10} className="mx-auto">
            <div className="integration-info">
              <h4>Want to display your real posts?</h4>
              <p>
                To integrate your actual Instagram and Twitter posts, you'll need to:
              </p>
              <ul>
                <li><strong>Instagram:</strong> Use Instagram Basic Display API or Instagram Graph API</li>
                <li><strong>Twitter:</strong> Use Twitter API v2 with Bearer Token authentication</li>
                <li>Add your API credentials to environment variables</li>
                <li>Implement API calls in the useEffect hook</li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default SocialFeed

