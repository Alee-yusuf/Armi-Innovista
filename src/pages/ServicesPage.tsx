import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Globe, Award, Search, BarChart3, Megaphone, Smartphone, ArrowRight, Check } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Search className="w-12 h-12" />,
      title: 'SEO & Content Marketing',
      description: 'Dominate search results with our comprehensive SEO and content strategies.',
      features: ['Technical SEO Audits', 'Keyword Research & Strategy', 'Content Creation & Optimization', 'Link Building', 'Local & International SEO'],
      results: '150% average organic traffic increase',
    },
    {
      icon: <Megaphone className="w-12 h-12" />,
      title: 'Paid Advertising',
      description: 'Maximize ROI with data-driven PPC campaigns across all major platforms.',
      features: ['Google Ads Management', 'Facebook & Instagram Ads', 'LinkedIn Advertising', 'Campaign Optimization', 'Conversion Tracking'],
      results: '300% average ROAS improvement',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Social Media Management',
      description: 'Build engaged communities and amplify your brand across social platforms.',
      features: ['Content Strategy & Creation', 'Community Management', 'Influencer Partnerships', 'Social Media Advertising', 'Analytics & Reporting'],
      results: '500% average engagement increase',
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Web Development',
      description: 'Custom websites and applications that convert visitors into customers.',
      features: ['Responsive Design', 'E-commerce Development', 'CMS Integration', 'Performance Optimization', 'Maintenance & Support'],
      results: '250% average conversion rate boost',
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: 'Analytics & Optimization',
      description: 'Turn data into actionable insights for continuous growth.',
      features: ['Google Analytics Setup', 'Conversion Rate Optimization', 'A/B Testing', 'Performance Monitoring', 'Custom Dashboards'],
      results: '200% improvement in data accuracy',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Brand Strategy',
      description: 'Develop a powerful brand that resonates with your target audience.',
      features: ['Brand Positioning', 'Visual Identity Design', 'Brand Guidelines', 'Market Research', 'Competitive Analysis'],
      results: '400% brand recognition increase',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We analyze your business, market, and competitors to develop a customized strategy.',
      duration: '1-2 weeks',
    },
    {
      step: '02',
      title: 'Planning & Setup',
      description: 'Create detailed project plans, set up tracking systems, and prepare for execution.',
      duration: '1 week',
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Execute campaigns, build assets, and launch initiatives according to our proven methodology.',
      duration: '2-4 weeks',
    },
    {
      step: '04',
      title: 'Optimization & Growth',
      description: 'Continuously monitor, test, and optimize for maximum performance and ROI.',
      duration: 'Ongoing',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to accelerate your growth and maximize ROI across all channels.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-gray-600">
                            <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl mb-6">
                      <div className="text-sm text-gray-600 mb-1">Average Results</div>
                      <div className="text-lg font-bold text-gray-900">{service.results}</div>
                    </div>
                    
                    <Link
                      to="/contact"
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that delivers consistent results for businesses of all sizes.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600"></div>
            
            <div className="space-y-12">
              {process.map((step, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 md:w-1/2">
                    <div className={`p-8 bg-white rounded-2xl shadow-lg ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 mb-4">{step.description}</p>
                      <div className="text-sm text-blue-600 font-semibold">
                        Timeline: {step.duration}
                      </div>
                    </div>
                  </div>
                  
                  {/* Circle on timeline */}
                  <div className="hidden md:flex w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex-shrink-0 relative z-10"></div>
                  
                  <div className="flex-1 md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your goals and create a custom strategy that delivers real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-full text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full text-lg border border-white/20 hover:bg-white/30 transition-all duration-300"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;