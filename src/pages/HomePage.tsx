import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Globe, Award, Star, ChevronRight, Zap, Target, BarChart3 } from 'lucide-react';

const HomePage = () => {
  useEffect(() => {
    // Simple fade-in animation on mount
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

  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Digital Marketing',
      description: 'Data-driven strategies that deliver measurable growth and ROI for your business across all digital channels.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Social Media',
      description: 'Build engaged communities and amplify your brand across all social platforms with creative content.',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Web Development',
      description: 'Custom websites and applications that convert visitors into customers with premium design.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Brand Strategy',
      description: 'Comprehensive brand positioning that sets you apart from the competition globally.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'PPC Advertising',
      description: 'Maximize ROI with expertly managed pay-per-click campaigns across Google, Meta, and LinkedIn.',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Analytics & CRO',
      description: 'Turn data into actionable insights with advanced analytics and conversion rate optimization.',
    },
  ];

  const caseStudies = [
    {
      title: 'E-commerce Growth',
      company: 'TechStart Inc.',
      result: '300% Revenue Increase',
      metric: '+$2.4M ARR',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tags: ['E-commerce', 'SEO', 'PPC'],
    },
    {
      title: 'Brand Transformation',
      company: 'Global Retail Co.',
      result: '500K New Customers',
      metric: '+250% Brand Awareness',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tags: ['Branding', 'Social Media', 'International'],
    },
    {
      title: 'Lead Generation',
      company: 'Service Pro LLC',
      result: '250% More Leads',
      metric: '+1,200 Qualified Leads',
      image: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tags: ['B2B', 'Lead Gen', 'LinkedIn'],
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'CEO, TechStart Inc.',
      content: 'AgencyPro transformed our digital presence completely. Their strategic approach and flawless execution delivered results that exceeded our wildest expectations. The ROI has been incredible.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
    {
      name: 'Michael Chen',
      company: 'CMO, Global Retail Co.',
      content: 'Working with this team has been a game-changer. Their expertise in international markets helped us expand globally with confidence. Outstanding results and world-class service.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
    {
      name: 'Emma Davis',
      company: 'Founder, Service Pro LLC',
      content: 'Professional, data-driven, and results-focused. AgencyPro is exactly the partner every growing business needs to scale effectively in today\'s competitive market.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    },
  ];

  const blogPosts = [
    {
      title: '2025 Digital Marketing Trends That Will Define Success',
      excerpt: 'Discover the emerging trends shaping the future of digital marketing and how to leverage them for competitive advantage.',
      date: 'Jan 15, 2025',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      category: 'Strategy',
    },
    {
      title: 'International SEO: Complete Guide for Global Expansion',
      excerpt: 'Everything you need to know about optimizing your website for global audiences and international markets.',
      date: 'Jan 10, 2025',
      readTime: '12 min read',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      category: 'SEO',
    },
    {
      title: 'Converting Social Media Followers into Paying Customers',
      excerpt: 'Proven strategies and tactics to turn your social media engagement into measurable revenue growth.',
      date: 'Jan 5, 2025',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      category: 'Social Media',
    },
  ];

  const stats = [
    { number: '500+', label: 'Clients Served' },
    { number: '$50M+', label: 'Revenue Generated' },
    { number: '95%', label: 'Client Retention' },
    { number: '250%', label: 'Avg. ROI Increase' },
  ];

  return (
    <div className="pt-16 font-inter">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
        {/* Floating Abstract Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-primary rounded-full opacity-10 float-animation"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-accent rounded-full opacity-15 float-animation-reverse"></div>
          <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-blue-300 to-purple-400 rounded-full opacity-10 float-animation delay-1000"></div>
          <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-accent rounded-full opacity-20 float-animation-reverse delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h1 className="text-6xl md:text-8xl font-space font-bold text-charcoal mb-8 leading-tight">
              Transform Your
              <span className="block gradient-text">
                Digital Empire
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed">
              We're a world-class marketing agency helping international businesses achieve extraordinary growth through innovative strategies, cutting-edge technology, and data-driven results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Link
                to="/contact"
                className="group inline-flex items-center px-10 py-5 bg-gradient-primary text-white font-space font-bold rounded-full text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                Book a Meeting
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/case-studies"
                className="group inline-flex items-center px-10 py-5 glass text-charcoal font-space font-semibold rounded-full text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                View Success Stories
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-space font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-5xl md:text-6xl font-space font-bold text-charcoal mb-6">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital solutions designed to accelerate your growth and maximize ROI across every touchpoint.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="p-8 h-full glass rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-space font-bold text-charcoal mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-primary-500 font-semibold hover:text-gradient-start transition-colors group"
                  >
                    Learn More
                    <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-5xl md:text-6xl font-space font-bold text-charcoal mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real results from real clients. See how we've helped businesses transform their digital presence and achieve extraordinary growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="group cursor-pointer animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="glass-dark rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {study.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 glass text-white text-sm rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-space font-bold text-white mb-2 group-hover:gradient-text transition-all">
                      {study.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{study.company}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-2xl font-space font-bold gradient-text">
                          {study.result}
                        </div>
                        <div className="text-sm text-gray-300">{study.metric}</div>
                      </div>
                      <div className="inline-flex items-center text-primary-500 font-semibold">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link
              to="/case-studies"
              className="inline-flex items-center px-10 py-4 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              View All Case Studies
              <ArrowRight className="ml-3 w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-5xl md:text-6xl font-space font-bold text-charcoal mb-6">
              What Leaders Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Here's what industry leaders and successful entrepreneurs have to say about our partnership.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="p-8 glass rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="font-space font-bold text-charcoal">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-5xl md:text-6xl font-space font-bold text-charcoal mb-6">
              Latest Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Stay ahead of the curve with our latest thoughts on digital marketing, growth strategies, and industry innovations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="group cursor-pointer animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gradient-primary text-white text-sm rounded-full font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-space font-bold text-charcoal mb-4 group-hover:gradient-text transition-all">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="inline-flex items-center text-primary-500 font-semibold group-hover:text-gradient-start transition-colors">
                      Read More
                      <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link
              to="/blog"
              className="inline-flex items-center px-10 py-4 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              View All Articles
              <ArrowRight className="ml-3 w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;