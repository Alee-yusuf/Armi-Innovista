import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      details: 'hello@agencypro.com',
      subtitle: 'We respond within 24 hours',
      action: 'mailto:hello@agencypro.com',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri, 9AM-6PM EST',
      action: 'tel:+15551234567',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'WhatsApp',
      details: 'Quick Chat',
      subtitle: 'Instant messaging support',
      action: 'https://wa.me/15551234567',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Us',
      details: 'New York, NY',
      subtitle: 'Schedule an appointment',
      action: '#',
    },
  ];

  const services = [
    'Digital Marketing Strategy',
    'Search Engine Optimization',
    'Pay-Per-Click Advertising',
    'Social Media Marketing',
    'Content Marketing',
    'Email Marketing',
    'Web Development',
    'Conversion Rate Optimization',
    'Marketing Automation',
    'Other'
  ];

  const budgetRanges = [
    'Under $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+'
  ];

  const timelines = [
    'ASAP',
    'Within 1 month',
    '1-3 months',
    '3-6 months',
    '6+ months'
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h1 className="text-6xl md:text-7xl font-space font-bold text-charcoal mb-8">
              Let's 
              <span className="gradient-text block">Connect</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your business with proven digital marketing strategies? Let's discuss your goals and create a custom growth plan.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-space font-bold gradient-text mb-2">24hr</div>
                <div className="text-gray-600 text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-space font-bold gradient-text mb-2">Free</div>
                <div className="text-gray-600 text-sm">Consultation</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-space font-bold gradient-text mb-2">Custom</div>
                <div className="text-gray-600 text-sm">Strategy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-space font-bold gradient-text mb-2">Results</div>
                <div className="text-gray-600 text-sm">Guaranteed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
              <div className="glass rounded-3xl p-8 lg:p-12 shadow-xl">
                {!isSubmitted ? (
                  <>
                    <h2 className="text-3xl font-space font-bold text-charcoal mb-8">
                      Book Your Free Consultation
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-charcoal mb-2">
                            Company Name
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-2">
                          Service Interested In *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="budget" className="block text-sm font-medium text-charcoal mb-2">
                            Monthly Budget
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal"
                          >
                            <option value="">Select budget range</option>
                            {budgetRanges.map((range, index) => (
                              <option key={index} value={range}>{range}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="timeline" className="block text-sm font-medium text-charcoal mb-2">
                            Timeline
                          </label>
                          <select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal"
                          >
                            <option value="">When to start?</option>
                            {timelines.map((timeline, index) => (
                              <option key={index} value={timeline}>{timeline}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                          Tell us about your goals *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 glass rounded-xl border-0 focus:ring-2 focus:ring-primary-500 outline-none text-charcoal placeholder-gray-500 resize-none"
                          placeholder="Describe your current challenges, goals, and what success looks like for your business..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-primary text-white font-space font-bold rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Book Free Consultation
                            <Send className="ml-3 w-5 h-5" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-space font-bold text-charcoal mb-4">
                      Thank You!
                    </h3>
                    <p className="text-gray-600 text-lg mb-6">
                      We've received your consultation request and will be in touch within 24 hours to schedule your free strategy session.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
                        href="https://wa.me/15551234567"
                        className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-colors"
                      >
                        <MessageCircle className="mr-2 w-5 h-5" />
                        WhatsApp Us Now
                      </a>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="inline-flex items-center px-6 py-3 glass text-charcoal font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000" style={{ transitionDelay: '300ms' }}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-space font-bold text-charcoal mb-6">
                    Get in Touch
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Choose the best way to reach us. We're here to answer your questions and discuss how we can help accelerate your business growth.
                  </p>
                </div>

                <div className="grid gap-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.action}
                      className="group p-6 glass rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 card-hover"
                    >
                      <div className="flex items-center">
                        <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-white mr-6 group-hover:scale-110 transition-transform duration-300">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-space font-bold text-charcoal mb-1">
                            {info.title}
                          </h3>
                          <p className="text-primary-600 font-semibold mb-1">
                            {info.details}
                          </p>
                          <p className="text-gray-500 text-sm">
                            {info.subtitle}
                          </p>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Business Hours */}
                <div className="p-6 glass rounded-2xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <Clock className="w-6 h-6 text-primary-500 mr-3" />
                    <h3 className="text-xl font-space font-bold text-charcoal">
                      Business Hours
                    </h3>
                  </div>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-semibold">9:00 AM - 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold">10:00 AM - 4:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-semibold text-red-500">Closed</span>
                    </div>
                  </div>
                </div>

                {/* FAQ Quick Links */}
                <div className="p-6 glass rounded-2xl shadow-lg">
                  <h3 className="text-xl font-space font-bold text-charcoal mb-4">
                    Quick Questions?
                  </h3>
                  <div className="space-y-3">
                    <div className="text-gray-600">
                      <div className="font-semibold mb-1">How much does it cost?</div>
                      <div className="text-sm">We create custom proposals based on your specific needs and goals.</div>
                    </div>
                    <div className="text-gray-600">
                      <div className="font-semibold mb-1">How long to see results?</div>
                      <div className="text-sm">Most clients see initial improvements within 30-60 days.</div>
                    </div>
                    <div className="text-gray-600">
                      <div className="font-semibold mb-1">Do you work internationally?</div>
                      <div className="text-sm">Yes, we serve clients in 25+ countries worldwide.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional) */}
      <section className="py-24 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl font-space font-bold text-charcoal mb-8">
              Global Presence, Personal Service
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Based in New York with clients worldwide. We combine local expertise with global perspective to deliver exceptional results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 glass rounded-3xl">
                <div className="text-3xl font-space font-bold gradient-text mb-3">25+</div>
                <div className="text-charcoal font-semibold mb-2">Countries Served</div>
                <div className="text-gray-600">Global market expertise</div>
              </div>
              <div className="text-center p-8 glass rounded-3xl">
                <div className="text-3xl font-space font-bold gradient-text mb-3">500+</div>
                <div className="text-charcoal font-semibold mb-2">Successful Projects</div>
                <div className="text-gray-600">Proven track record</div>
              </div>
              <div className="text-center p-8 glass rounded-3xl">
                <div className="text-3xl font-space font-bold gradient-text mb-3">24/7</div>
                <div className="text-charcoal font-semibold mb-2">Support Available</div>
                <div className="text-gray-600">Always here when you need us</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;