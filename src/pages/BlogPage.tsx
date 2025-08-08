import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, Filter, Tag } from 'lucide-react';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const categories = ['All', 'Strategy', 'SEO', 'Social Media', 'PPC', 'Analytics', 'Trends'];

  const blogPosts = [
    {
      id: 1,
      title: '2025 Digital Marketing Trends That Will Define Success',
      excerpt: 'Discover the emerging trends shaping the future of digital marketing and how to leverage them for competitive advantage in the evolving landscape.',
      content: 'The digital marketing landscape is evolving rapidly, with AI-driven personalization, voice search optimization, and privacy-first marketing strategies taking center stage...',
      date: 'Jan 15, 2025',
      readTime: '8 min read',
      author: 'Sarah Johnson',
      authorAvatar: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Trends',
      tags: ['AI', 'Personalization', 'Voice Search', 'Privacy'],
      featured: true,
    },
    {
      id: 2,
      title: 'International SEO: Complete Guide for Global Expansion',
      excerpt: 'Everything you need to know about optimizing your website for global audiences and international markets, including technical implementation.',
      content: 'International SEO requires a strategic approach that goes beyond simple translation. From hreflang implementation to cultural adaptation...',
      date: 'Jan 10, 2025',
      readTime: '12 min read',
      author: 'Michael Chen',
      authorAvatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'SEO',
      tags: ['International', 'Hreflang', 'Global', 'Technical SEO'],
      featured: false,
    },
    {
      id: 3,
      title: 'Converting Social Media Followers into Paying Customers',
      excerpt: 'Proven strategies and tactics to turn your social media engagement into measurable revenue growth and sustainable business results.',
      content: 'Social media conversion is about more than just follower count. It requires strategic content planning, community building...',
      date: 'Jan 5, 2025',
      readTime: '6 min read',
      author: 'Emma Davis',
      authorAvatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Social Media',
      tags: ['Conversion', 'Community', 'Engagement', 'Revenue'],
      featured: false,
    },
    {
      id: 4,
      title: 'AI-Powered PPC: The Future of Paid Advertising',
      excerpt: 'How artificial intelligence is revolutionizing pay-per-click advertising with smart bidding, automated optimization, and predictive analytics.',
      content: 'AI is transforming PPC advertising by enabling more sophisticated targeting, automated bid management, and real-time optimization...',
      date: 'Dec 28, 2024',
      readTime: '10 min read',
      author: 'David Rodriguez',
      authorAvatar: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'PPC',
      tags: ['AI', 'Automation', 'Smart Bidding', 'Optimization'],
      featured: false,
    },
    {
      id: 5,
      title: 'Building a Data-Driven Marketing Strategy',
      excerpt: 'Learn how to leverage analytics and data insights to create marketing campaigns that deliver measurable results and continuous improvement.',
      content: 'Data-driven marketing is no longer optional—it\'s essential for success. From setting up proper tracking to interpreting complex metrics...',
      date: 'Dec 20, 2024',
      readTime: '9 min read',
      author: 'Lisa Thompson',
      authorAvatar: 'https://images.pexels.com/photos/3756680/pexels-photo-3756680.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Analytics',
      tags: ['Data', 'Analytics', 'KPIs', 'ROI'],
      featured: false,
    },
    {
      id: 6,
      title: 'Content Marketing ROI: Measuring What Matters',
      excerpt: 'Discover the key metrics and measurement strategies that prove the value of your content marketing efforts and drive business growth.',
      content: 'Content marketing ROI can be challenging to measure, but with the right metrics and attribution models, you can demonstrate clear value...',
      date: 'Dec 15, 2024',
      readTime: '7 min read',
      author: 'James Wilson',
      authorAvatar: 'https://images.pexels.com/photos/3785075/pexels-photo-3785075.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      category: 'Strategy',
      tags: ['Content', 'ROI', 'Measurement', 'Attribution'],
      featured: false,
    },
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const filteredPosts = regularPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-16 font-inter">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-primary rounded-full opacity-10 float-animation"></div>
          <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-gradient-accent rounded-full opacity-15 float-animation-reverse"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h1 className="text-6xl md:text-7xl font-space font-bold text-charcoal mb-8">
              Latest Insights
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Stay ahead of the curve with expert insights, proven strategies, and the latest trends in digital marketing and business growth.
            </p>

            {/* Search and Filter */}
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 glass rounded-full border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                  />
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                        selectedCategory === category
                          ? 'bg-gradient-primary text-white shadow-lg'
                          : 'glass text-charcoal hover:shadow-lg hover:scale-105'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
              <h2 className="text-3xl font-space font-bold text-charcoal mb-4">Featured Article</h2>
            </div>
            
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover" style={{ transitionDelay: '200ms' }}>
              <article className="glass rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="lg:flex">
                  <div className="lg:w-1/2">
                    <div className="relative h-80 lg:h-full">
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="px-4 py-2 bg-gradient-primary text-white font-semibold rounded-full">
                          Featured
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:w-1/2 p-12">
                    <div className="flex items-center mb-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-primary-600 font-medium rounded-full text-sm mr-3">
                        {featuredPost.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        {featuredPost.date}
                        <Clock className="w-4 h-4 ml-4 mr-2" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-space font-bold text-charcoal mb-6 leading-tight">
                      {featuredPost.title}
                    </h1>
                    
                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {featuredPost.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <img
                          src={featuredPost.authorAvatar}
                          alt={featuredPost.author}
                          className="w-10 h-10 rounded-full object-cover mr-3"
                        />
                        <div>
                          <div className="font-space font-semibold text-charcoal">
                            {featuredPost.author}
                          </div>
                        </div>
                      </div>
                      
                      <Link
                        to={`/blog/${featuredPost.id}`}
                        className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        Read Article
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl font-space font-bold text-charcoal mb-6">
              All Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} 
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {searchTerm ? ` matching "${searchTerm}"` : ''}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="group cursor-pointer animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 right-4">
                      <span className="px-3 py-1 bg-gradient-primary text-white font-medium rounded-full text-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{post.date}</span>
                      <Clock className="w-4 h-4 ml-4 mr-2" />
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-space font-bold text-charcoal mb-4 group-hover:gradient-text transition-all leading-tight">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center">
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-8 h-8 rounded-full object-cover mr-3"
                        />
                        <span className="text-sm font-medium text-gray-700">{post.author}</span>
                      </div>
                      
                      <Link
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center text-primary-500 font-semibold hover:text-gradient-start transition-colors"
                      >
                        Read More
                        <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto mb-4" />
              </div>
              <h3 className="text-xl font-space font-bold text-gray-700 mb-2">
                No articles found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search terms or category filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <div className="glass rounded-3xl p-12">
              <h2 className="text-3xl md:text-4xl font-space font-bold text-charcoal mb-6">
                Stay Updated
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Get the latest digital marketing insights, strategies, and trends delivered straight to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-3 glass rounded-full border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                />
                <button className="px-8 py-3 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105">
                  Subscribe
                </button>
              </div>
              
              <p className="text-sm text-gray-500">
                No spam. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;