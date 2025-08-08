import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Globe, Zap, Target, BarChart3, Star, Linkedin, Twitter } from 'lucide-react';

const AboutPage = () => {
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

  const team = [
    {
      name: 'Sarah Johnson',
      position: 'CEO & Founder',
      bio: 'Former VP of Marketing at Fortune 500 company with 15+ years experience building global marketing strategies.',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['Strategy', 'Leadership', 'International Expansion'],
    },
    {
      name: 'Michael Chen',
      position: 'Head of Digital Strategy',
      bio: 'SEO expert and data scientist who has driven $50M+ in revenue growth for international clients across 25 countries.',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['SEO', 'Analytics', 'International Markets'],
    },
    {
      name: 'Emma Davis',
      position: 'Creative Director',
      bio: 'Award-winning designer and brand strategist with expertise in creating compelling campaigns that drive engagement.',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['Branding', 'Creative Strategy', 'Social Media'],
    },
    {
      name: 'David Rodriguez',
      position: 'Performance Marketing Lead',
      bio: 'PPC specialist with a track record of managing $10M+ in ad spend and achieving 300%+ average ROAS.',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['PPC', 'Paid Social', 'Performance Analytics'],
    },
    {
      name: 'Lisa Thompson',
      position: 'Client Success Manager',
      bio: 'Customer experience expert dedicated to ensuring every client achieves their growth objectives and maximizes ROI.',
      image: 'https://images.pexels.com/photos/3756680/pexels-photo-3756680.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['Client Relations', 'Project Management', 'Growth Strategy'],
    },
    {
      name: 'James Wilson',
      position: 'Technical Director',
      bio: 'Full-stack developer and conversion optimization expert who builds high-performing websites and marketing technology.',
      image: 'https://images.pexels.com/photos/3785075/pexels-photo-3785075.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      linkedin: '#',
      twitter: '#',
      specialties: ['Web Development', 'CRO', 'Marketing Technology'],
    },
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Results-Driven',
      description: 'Every strategy, campaign, and decision is focused on delivering measurable results that drive real business growth.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Partnership Approach',
      description: 'We work as an extension of your team, collaborating closely to understand your unique challenges and opportunities.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Innovation First',
      description: 'We stay ahead of industry trends and leverage cutting-edge technologies to give our clients a competitive advantage.',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Expertise',
      description: 'With experience across 25+ countries, we understand the nuances of international markets and cultural differences.',
    },
  ];

  const achievements = [
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Industry Recognition',
      items: [
        'Top Digital Marketing Agency 2024',
        'Best International Campaign Award',
        'Excellence in Innovation Award',
        'Client Satisfaction Award'
      ]
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: 'Performance Metrics',
      items: [
        '$50M+ Revenue Generated',
        '500+ Successful Campaigns',
        '95% Client Retention Rate',
        '250% Average ROI Increase'
      ]
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Global Reach',
      items: [
        'Clients in 25+ Countries',
        'Multi-language Campaigns',
        'Cultural Localization Experts',
        'International Compliance'
      ]
    },
  ];

  const timeline = [
    {
      year: '2018',
      title: 'Agency Founded',
      description: 'Started with a vision to help businesses achieve extraordinary growth through data-driven marketing strategies.',
    },
    {
      year: '2019',
      title: 'International Expansion',
      description: 'Began serving clients across Europe and Asia, developing expertise in international market dynamics.',
    },
    {
      year: '2020',
      title: 'Digital Innovation',
      description: 'Pioneered AI-driven marketing automation and advanced analytics solutions for better campaign performance.',
    },
    {
      year: '2021',
      title: 'Award Recognition',
      description: 'Received multiple industry awards for outstanding client results and innovative campaign strategies.',
    },
    {
      year: '2022',
      title: 'Team Growth',
      description: 'Expanded to 50+ team members across strategy, creative, technical, and client success departments.',
    },
    {
      year: '2023',
      title: 'Technology Leadership',
      description: 'Launched proprietary marketing technology platform, giving clients unprecedented insights and control.',
    },
    {
      year: '2024',
      title: 'Industry Leadership',
      description: 'Recognized as a top digital marketing agency with $50M+ in client revenue generated.',
    },
    {
      year: '2025',
      title: 'Future Forward',
      description: 'Continuing to push boundaries with AI, automation, and innovative strategies for client success.',
    },
  ];

  return (
    <div className="pt-16 font-inter">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-hero overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-primary rounded-full opacity-10 float-animation"></div>
          <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-gradient-accent rounded-full opacity-15 float-animation-reverse"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
              <h1 className="text-5xl md:text-6xl font-space font-bold text-charcoal mb-8 leading-tight">
                About 
                <span className="gradient-text block">AgencyPro</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                We're not just another marketing agency. We're growth partners, innovation catalysts, and results-driven strategists who transform businesses through the power of digital marketing.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-primary text-white font-space font-semibold rounded-full hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  Work With Us
                  <ArrowRight className="ml-3 w-5 h-5" />
                </Link>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center px-8 py-4 glass text-charcoal font-space font-semibold rounded-full hover:shadow-lg transition-all duration-300"
                >
                  See Our Work
                </Link>
              </div>
            </div>
            
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '300ms' }}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 blur-xl"></div>
                <img
                  src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="AgencyPro Team"
                  className="relative w-full h-96 object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Our Story
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Founded on the belief that every business deserves exceptional growth, we've built our reputation on delivering results that exceed expectations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
              <h3 className="text-3xl font-space font-bold text-charcoal mb-6">
                From Vision to Industry Leadership
              </h3>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  What started as a small team of passionate marketers has evolved into an internationally recognized agency that serves clients across 25+ countries. Our journey began with a simple yet powerful vision: to help businesses unlock their full growth potential through innovative, data-driven marketing strategies.
                </p>
                <p>
                  Over the years, we've weathered market changes, embraced new technologies, and continuously evolved our methodologies. Today, we're proud to have generated over $50M in revenue for our clients while maintaining a 95% retention rate—a testament to our commitment to excellence.
                </p>
                <p>
                  Our success isn't measured just in numbers, but in the transformative impact we've had on businesses of all sizes—from ambitious startups to established enterprises seeking to expand into new markets.
                </p>
              </div>
            </div>
            
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '200ms' }}>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                  alt="Agency Growth"
                  className="w-full h-80 object-cover rounded-3xl shadow-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These core principles guide every decision we make and every strategy we develop.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="p-8 glass rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center h-full">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-space font-bold text-charcoal mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              World-class professionals with decades of combined experience in digital marketing, strategy, and business growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <div
                key={index}
                className="group animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000 card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="glass rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <a
                        href={member.linkedin}
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href={member.twitter}
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-xl font-space font-bold text-charcoal mb-2">
                      {member.name}
                    </h3>
                    <p className="text-primary-600 font-semibold mb-4">
                      {member.position}
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-primary-700 text-sm rounded-full font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Recognition and results that speak to our commitment to excellence and client success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000"
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="glass rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center text-white mb-6">
                    {achievement.icon}
                  </div>
                  <h3 className="text-2xl font-space font-bold text-charcoal mb-6">
                    {achievement.title}
                  </h3>
                  <ul className="space-y-3">
                    {achievement.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <Star className="w-4 h-4 text-yellow-500 mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-charcoal mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From humble beginnings to industry leadership—here's how we've evolved over the years.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 to-gradient-start"></div>
            
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex-1 md:w-1/2">
                    <div className={`p-8 glass rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="text-2xl font-space font-bold gradient-text mb-4">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-space font-bold text-charcoal mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Circle on timeline */}
                  <div className="hidden md:flex w-6 h-6 bg-gradient-primary rounded-full flex-shrink-0 relative z-10 border-4 border-white shadow-lg"></div>
                  
                  <div className="flex-1 md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-space font-bold text-white mb-8">
              Ready to Start Your Growth Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              Join the hundreds of successful businesses that have transformed their digital presence and achieved extraordinary growth with our proven strategies.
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
                to="/case-studies"
                className="inline-flex items-center px-10 py-4 glass-dark text-white font-space font-semibold rounded-full text-lg border border-white/20 hover:bg-white/30 transition-all duration-300"
              >
                View Success Stories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;