import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Globe, Award, ExternalLink, Calendar } from 'lucide-react';

const CaseStudiesPage = () => {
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

  const caseStudies = [
    {
      id: 1,
      title: 'E-commerce Revenue Transformation',
      company: 'TechStart Inc.',
      industry: 'Technology',
      challenge: 'Low online sales conversion and poor user experience',
      solution: 'Comprehensive digital marketing overhaul with UX optimization',
      results: {
        revenue: '300%',
        traffic: '250%',
        conversion: '180%',
        timeline: '6 months',
        roi: '450%'
      },
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['E-commerce', 'SEO', 'PPC', 'CRO'],
      featured: true,
      clientTestimonial: "AgencyPro transformed our entire digital presence. The results speak for themselves.",
      metrics: [
        { label: 'Revenue Growth', value: '+$2.4M', color: 'text-green-500' },
        { label: 'New Customers', value: '12,500+', color: 'text-blue-500' },
        { label: 'Conversion Rate', value: '8.2%', color: 'text-purple-500' },
        { label: 'ROI', value: '450%', color: 'text-orange-500' },
      ]
    },
    {
      id: 2,
      title: 'Global Brand Recognition Campaign',
      company: 'Global Retail Co.',
      industry: 'Retail',
      challenge: 'Limited brand awareness in international markets',
      solution: 'Multi-channel brand strategy with localized social media campaigns',
      results: {
        revenue: '400%',
        traffic: '350%',
        conversion: '220%',
        timeline: '8 months',
        roi: '520%'
      },
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['Branding', 'Social Media', 'International', 'Content'],
      featured: true,
      clientTestimonial: "The international expansion wouldn't have been possible without their expertise.",
      metrics: [
        { label: 'Brand Awareness', value: '+250%', color: 'text-green-500' },
        { label: 'Social Reach', value: '2.1M', color: 'text-blue-500' },
        { label: 'Market Share', value: '+15%', color: 'text-purple-500' },
        { label: 'New Markets', value: '12', color: 'text-orange-500' },
      ]
    },
    {
      id: 3,
      title: 'B2B Lead Generation Mastery',
      company: 'Service Pro LLC',
      industry: 'Professional Services',
      challenge: 'Inconsistent lead quality and quantity in competitive market',
      solution: 'LinkedIn advertising strategy with high-value content marketing',
      results: {
        revenue: '250%',
        traffic: '180%',
        conversion: '300%',
        timeline: '4 months',
        roi: '380%'
      },
      image: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['B2B', 'Lead Generation', 'LinkedIn', 'Content'],
      featured: false,
      clientTestimonial: "Our sales team couldn't be happier with the quality of leads we're receiving.",
      metrics: [
        { label: 'Qualified Leads', value: '1,200+', color: 'text-green-500' },
        { label: 'Lead Quality Score', value: '9.1/10', color: 'text-blue-500' },
        { label: 'Sales Cycle', value: '-30%', color: 'text-purple-500' },
        { label: 'Cost Per Lead', value: '-45%', color: 'text-orange-500' },
      ]
    },
    {
      id: 4,
      title: 'Startup Growth Acceleration',
      company: 'InnovateTech',
      industry: 'SaaS',
      challenge: 'Limited marketing budget with need for rapid user acquisition',
      solution: 'Growth hacking methodology with automated marketing funnels',
      results: {
        revenue: '500%',
        traffic: '400%',
        conversion: '250%',
        timeline: '5 months',
        roi: '650%'
      },
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['Startup', 'Growth Hacking', 'Automation', 'SaaS'],
      featured: false,
      clientTestimonial: "They helped us achieve in 5 months what we thought would take 2 years.",
      metrics: [
        { label: 'User Growth', value: '50,000+', color: 'text-green-500' },
        { label: 'MRR Growth', value: '+400%', color: 'text-blue-500' },
        { label: 'Churn Rate', value: '2.1%', color: 'text-purple-500' },
        { label: 'LTV:CAC', value: '8:1', color: 'text-orange-500' },
      ]
    },
    {
      id: 5,
      title: 'Local Business Digital Transformation',
      company: 'City Restaurants Group',
      industry: 'Food & Beverage',
      challenge: 'Competing with delivery apps and declining foot traffic',
      solution: 'Comprehensive local SEO strategy with direct ordering platform',
      results: {
        revenue: '200%',
        traffic: '300%',
        conversion: '150%',
        timeline: '3 months',
        roi: '320%'
      },
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['Local SEO', 'Food Service', 'Mobile', 'Direct Sales'],
      featured: false,
      clientTestimonial: "Our online orders increased dramatically while reducing commission fees.",
      metrics: [
        { label: 'Online Orders', value: '+280%', color: 'text-green-500' },
        { label: 'Local Visibility', value: '+350%', color: 'text-blue-500' },
        { label: 'Commission Savings', value: '$45K/mo', color: 'text-purple-500' },
        { label: 'Customer Retention', value: '+65%', color: 'text-orange-500' },
      ]
    },
    {
      id: 6,
      title: 'Healthcare Practice Expansion',
      company: 'MedCare Specialists',
      industry: 'Healthcare',
      challenge: 'Attracting new patients in highly competitive medical market',
      solution: 'Medical SEO optimization with reputation management system',
      results: {
        revenue: '280%',
        traffic: '220%',
        conversion: '190%',
        timeline: '6 months',
        roi: '410%'
      },
      image: 'https://images.pexels.com/photos/3184420/pexels-photo-3184420.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
      tags: ['Healthcare', 'Medical SEO', 'Reputation', 'Local'],
      featured: false,
      clientTestimonial: "Patient inquiries have tripled and our online reputation is stronger than ever.",
      metrics: [
        { label: 'New Patients', value: '850+', color: 'text-green-500' },
        { label: 'Online Reviews', value: '4.9★', color: 'text-blue-500' },
        { label: 'Appointment Bookings', value: '+320%', color: 'text-purple-500' },
        { label: 'Practice Value', value: '+$1.2M', color: 'text-orange-500' },
      ]
    },
  ];

  const featuredStudies = caseStudies.filter(study => study.featured);
  const regularStudies = caseStudies.filter(study => !study.featured);

  const industries = ['All', 'Technology', 'Retail', 'Professional Services', 'SaaS', 'Food & Beverage', 'Healthcare'];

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
              Success Stories
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Real results from real clients. See how we've helped businesses across industries achieve extraordinary growth and transform their digital presence.
            </p>
            
            {/* Industry Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {industries.map((industry, index) => (
                <button
                  key={index}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    industry === 'All' 
                      ? 'bg-gradient-primary text-white shadow-lg' 
                      : 'glass text-charcoal hover:shadow-lg hover:scale-105'
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Featured Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most impactful transformations showcase the power of strategic digital marketing.
            </p>
          </div>
          
          <div className="space-y-20">
            {featuredStudies.map((study, index) => (
              <div
                key={study.id}
                className={`animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex flex-col lg:flex items-center gap-12`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="lg:w-1/2">
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl"></div>
                    <img
                      src={study.image}
                      alt={study.title}
                      className="relative w-full h-80 object-cover rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-500"
                    />
                    <div className="absolute top-6 left-6">
                      <span className="px-4 py-2 bg-gradient-primary text-white font-semibold rounded-full">
                        {study.industry}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-1/2 space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 glass text-charcoal text-sm rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-space font-bold text-charcoal">
                    {study.title}
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-space font-bold text-charcoal mb-2">Challenge</h4>
                      <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-space font-bold text-charcoal mb-2">Solution</h4>
                      <p className="text-gray-600 leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                  
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    {study.metrics.map((metric, idx) => (
                      <div key={idx} className="text-center p-4 glass rounded-2xl">
                        <div className={`text-2xl font-space font-bold ${metric.color} mb-1`}>
                          {metric.value}
                        </div>
                        <div className="text-sm text-gray-600">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Client Testimonial */}
                  <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
                    <p className="text-gray-700 italic mb-3">"{study.clientTestimonial}"</p>
                    <div className="text-sm font-semibold text-charcoal">— {study.company}</div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Timeline: {study.results.timeline}</span>
                    </div>
                    <Link
                      to={`/case-studies/${study.id}`}
                      className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      View Full Study
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Case Studies Grid */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              More Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how we've helped businesses across different industries achieve remarkable growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {regularStudies.map((study, index) => (
              <div
                key={study.id}
                className="group cursor-pointer animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 right-4">
                      <div className="flex justify-between items-center">
                        <span className="px-3 py-1 bg-gradient-primary text-white font-semibold rounded-full text-sm">
                          {study.industry}
                        </span>
                        <span className="px-3 py-1 glass-dark text-white font-medium rounded-full text-sm">
                          ROI: {study.results.roi}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="text-xl font-space font-bold text-charcoal mb-2 group-hover:gradient-text transition-all">
                      {study.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{study.company}</p>
                    
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                        <div className="text-lg font-space font-bold text-green-600">+{study.results.revenue}</div>
                        <div className="text-xs text-green-700">Revenue</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                        <div className="text-lg font-space font-bold text-blue-600">+{study.results.traffic}</div>
                        <div className="text-xs text-blue-700">Traffic</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                        <div className="text-lg font-space font-bold text-purple-600">+{study.results.conversion}</div>
                        <div className="text-xs text-purple-700">Conversion</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="mt-auto">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {study.results.timeline}
                        </span>
                        <div className="inline-flex items-center text-primary-500 font-semibold hover:text-gradient-start transition-colors">
                          View Study
                          <ExternalLink className="ml-1 w-4 h-4 group-hover:scale-110 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Proven Results Across Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our data-driven approach consistently delivers exceptional outcomes for businesses of all sizes and industries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-8 glass rounded-3xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
              <div className="text-4xl font-space font-bold gradient-text mb-3">$50M+</div>
              <div className="text-gray-600 font-medium">Revenue Generated</div>
            </div>
            <div className="text-center p-8 glass rounded-3xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '100ms' }}>
              <div className="text-4xl font-space font-bold gradient-text mb-3">500+</div>
              <div className="text-gray-600 font-medium">Successful Campaigns</div>
            </div>
            <div className="text-center p-8 glass rounded-3xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '200ms' }}>
              <div className="text-4xl font-space font-bold gradient-text mb-3">95%</div>
              <div className="text-gray-600 font-medium">Client Retention Rate</div>
            </div>
            <div className="text-center p-8 glass rounded-3xl animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '300ms' }}>
              <div className="text-4xl font-space font-bold gradient-text mb-3">250%</div>
              <div className="text-gray-600 font-medium">Average ROI Increase</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-white mb-8">
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join the ranks of successful businesses that have transformed their digital presence and achieved extraordinary growth with our proven strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center px-10 py-4 bg-white text-primary-600 font-space font-bold rounded-full text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                Book Free Consultation
                <ArrowRight className="ml-3 w-6 h-6" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-10 py-4 glass-dark text-white font-space font-semibold rounded-full text-lg border border-white/20 hover:bg-white/30 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;