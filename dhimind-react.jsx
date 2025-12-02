import React, { useState, useEffect } from 'react';
import { ChevronDown, Brain, BookOpen, Lightbulb, Globe, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

const DhiMindWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleIntersection = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSections(prev => new Set(prev).add(entry.target.id));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });

    document.querySelectorAll('.fade-in-section').forEach(el => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const businessUnits = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "DhiMind AI Labs",
      description: "Exploring the frontiers of intelligent systems through research, experimentation, and prototyping. We're investigating how AI can augment human cognition and decision-making.",
      status: "Developing",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "DhiMind Education",
      description: "Designing AI-powered learning tools that adapt to individual needs. We're building the foundation for personalised education and innovative EdTech solutions.",
      status: "Prototyping",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "DhiMind Consulting",
      description: "Partnering with organisations to navigate AI adoption and digital transformation. We're developing frameworks for responsible, strategic AI implementation.",
      status: "Building",
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "DhiMind Digital",
      description: "Creating intelligent digital products and platforms. We're exploring how AI can enhance web experiences and enable smarter digital ecosystems.",
      status: "Exploring",
      color: "bg-purple-50 text-purple-600"
    }
  ];

  const values = [
    {
      title: "Ethical Intelligence",
      description: "Building AI that respects human values and promotes responsible innovation"
    },
    {
      title: "Deep Insight",
      description: "Combining data-driven analysis with human wisdom and contextual understanding"
    },
    {
      title: "Continuous Learning",
      description: "Evolving our systems and ourselves through perpetual discovery and adaptation"
    },
    {
      title: "Meaningful Impact",
      description: "Focusing on solutions that create genuine value for people and organisations"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#0a1628] font-['Work_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600&family=Work+Sans:wght@300;400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        .font-display {
          font-family: 'Crimson Text', Georgia, serif;
        }

        .gradient-text {
          background: linear-gradient(135deg, #0a1628 0%, #1e3a5f 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-5px);
        }

        .fade-in-section {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .fade-in-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .neural-pattern {
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(45, 212, 191, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(30, 58, 95, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(251, 191, 36, 0.03) 0%, transparent 50%);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .float-animation {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#fdfbf7]/95 backdrop-blur-md shadow-lg' : 'bg-[#fdfbf7]/90'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <a href="#home" className="flex items-center space-x-2">
              <span className="font-display text-2xl font-semibold text-[#0a1628]">DhiMind</span>
              <span className="text-sm text-[#4a5568]">Technologies</span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-[#4a5568] hover:text-[#0a1628] transition-colors">Home</a>
              <a href="#about" className="text-[#4a5568] hover:text-[#0a1628] transition-colors">About</a>
              <a href="#what-we-do" className="text-[#4a5568] hover:text-[#0a1628] transition-colors">What We Do</a>
              <a href="#vision" className="text-[#4a5568] hover:text-[#0a1628] transition-colors">Vision</a>
              <a href="#contact" className="bg-[#0a1628] text-[#fdfbf7] px-6 py-3 rounded-md hover:bg-[#1e3a5f] transition-all hover-lift">
                Start a Conversation
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#0a1628]"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#fdfbf7] border-t border-[#0a1628]/10">
            <div className="px-6 py-4 space-y-4">
              <a href="#home" className="block text-[#4a5568] hover:text-[#0a1628]">Home</a>
              <a href="#about" className="block text-[#4a5568] hover:text-[#0a1628]">About</a>
              <a href="#what-we-do" className="block text-[#4a5568] hover:text-[#0a1628]">What We Do</a>
              <a href="#vision" className="block text-[#4a5568] hover:text-[#0a1628]">Vision</a>
              <a href="#contact" className="block bg-[#0a1628] text-[#fdfbf7] px-6 py-3 rounded-md text-center">
                Start a Conversation
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 min-h-screen flex items-center neural-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-[#e0f2fe] text-[#1e3a5f] px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Sparkles size={16} />
              <span>Early Stage • Building the Future</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl leading-tight mb-6">
              Where Insight Becomes <span className="gradient-text">Intelligence</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#4a5568] font-light mb-6">
              Building intelligent AI solutions for learning, platforms, and digital transformation.
            </p>
            
            <p className="text-lg text-[#4a5568] mb-10 leading-relaxed">
              DhiMind is exploring the intersection of human wisdom and artificial intelligence. 
              We're designing systems that amplify human thinking, enhance learning, and drive meaningful transformation 
              across education, technology, and business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#what-we-do" className="inline-flex items-center justify-center bg-[#0a1628] text-[#fdfbf7] px-8 py-4 rounded-md hover:bg-[#1e3a5f] transition-all hover-lift">
                Explore Our Vision
                <ArrowRight className="ml-2" size={20} />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center border border-[#0a1628] text-[#0a1628] px-8 py-4 rounded-md hover:bg-[#0a1628] hover:text-[#fdfbf7] transition-all">
                Start a Conversation
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-5">
          <svg width="600" height="600" viewBox="0 0 600 600">
            <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="300" cy="300" r="200" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="300" cy="300" r="150" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="300" cy="300" r="100" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="300" cy="300" r="50" stroke="currentColor" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="what-we-do" className="py-20 px-6 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#1e3a5f] uppercase tracking-wider mb-4">What We Do</p>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Four Pillars of Intelligence</h2>
            <p className="text-lg text-[#4a5568] max-w-3xl mx-auto">
              We're building capabilities across research, education, consulting, and digital innovation. 
              Each unit represents our commitment to creating thoughtful, impactful AI solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessUnits.map((unit, index) => (
              <div
                key={index}
                id={`unit-${index}`}
                className={`fade-in-section ${visibleSections.has(`unit-${index}`) ? 'fade-in-visible' : ''} bg-white rounded-xl p-8 border border-[#0a1628]/5 hover-lift hover:shadow-xl transition-all relative overflow-hidden group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#2dd4bf] to-[#1e3a5f] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${unit.color} mb-6`}>
                  {unit.icon}
                </div>
                
                <h3 className="font-display text-2xl mb-4">{unit.title}</h3>
                <p className="text-[#4a5568] mb-6 leading-relaxed">{unit.description}</p>
                
                <span className="inline-block bg-[#f9f7f4] text-[#1e3a5f] px-3 py-1 rounded-full text-sm font-medium">
                  {unit.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#1e3a5f] uppercase tracking-wider mb-4">About DhiMind</p>
            <h2 className="font-display text-4xl md:text-5xl">Intelligence with Purpose</h2>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-[#4a5568] mb-6 leading-relaxed">
              DhiMind represents the convergence of "Dhi" (wisdom, intellect) and "Mind" - 
              embodying our belief that true intelligence emerges from the synthesis of human insight 
              and artificial capability.
            </p>
            <p className="text-lg text-[#4a5568] mb-6 leading-relaxed">
              We're an early-stage AI company with a clear vision: to create intelligent systems that 
              amplify human potential rather than replace it. Our work spans education, enterprise technology, 
              and digital innovation, united by a commitment to ethical, thoughtful AI development.
            </p>
            <p className="text-lg text-[#4a5568] leading-relaxed">
              While we're still building our foundational capabilities, our approach is grounded in 
              deep technical expertise, responsible innovation, and a genuine desire to solve meaningful problems.
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                id={`value-${index}`}
                className={`fade-in-section ${visibleSections.has(`value-${index}`) ? 'fade-in-visible' : ''} text-center`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="font-display text-xl mb-3">{value.title}</h4>
                <p className="text-[#4a5568]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section id="vision" className="py-20 px-6 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#1e3a5f] uppercase tracking-wider mb-4">Our Purpose</p>
            <h2 className="font-display text-4xl md:text-5xl">Vision & Mission</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="relative p-8 bg-white rounded-xl border border-[#0a1628]/5">
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#2dd4bf]"></div>
              <h3 className="font-display text-3xl mb-6">Vision</h3>
              <p className="text-lg text-[#4a5568] mb-4">
                To create intelligent systems that amplify human thinking and learning.
              </p>
              <p className="text-[#4a5568]">
                We envision a world where AI enhances human capability, making complex problems solvable 
                and deep learning accessible to all.
              </p>
            </div>

            <div className="relative p-8 bg-white rounded-xl border border-[#0a1628]/5">
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#2dd4bf]"></div>
              <h3 className="font-display text-3xl mb-6">Mission</h3>
              <p className="text-lg text-[#4a5568] mb-4">
                To design ethical, scalable AI solutions that deliver insight-driven impact across 
                education, technology, and business.
              </p>
              <p className="text-[#4a5568]">
                We're committed to building tools that transform how people learn, work, and innovate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-[#0a1628] to-[#1e3a5f] text-[#fdfbf7]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-6">Start a Conversation</h2>
          <p className="text-lg mb-12 opacity-90">
            We're actively exploring partnerships, collaborations, and opportunities to create meaningful impact. 
            Whether you're an educator, enterprise leader, or innovation enthusiast, we'd love to hear from you.
          </p>

          <form className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-left">
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:border-[#2dd4bf] transition-colors"
                placeholder="John Smith"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:border-[#2dd4bf] transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Organisation (Optional)</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:border-[#2dd4bf] transition-colors"
                placeholder="Your company or institution"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium mb-2">Your Message</label>
              <textarea
                rows="5"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md focus:outline-none focus:border-[#2dd4bf] transition-colors resize-none"
                placeholder="Tell us about your interest in DhiMind..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#fdfbf7] text-[#0a1628] py-4 rounded-md font-semibold hover:bg-[#2dd4bf] hover:text-white transition-all hover-lift"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a1628] text-[#fdfbf7] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-8 border-b border-white/10">
            <div className="mb-6 md:mb-0">
              <span className="font-display text-2xl">DhiMind Technologies Ltd</span>
            </div>
            <div className="flex space-x-8">
              <a href="#about" className="hover:text-[#2dd4bf] transition-colors">About</a>
              <a href="#what-we-do" className="hover:text-[#2dd4bf] transition-colors">What We Do</a>
              <a href="#vision" className="hover:text-[#2dd4bf] transition-colors">Vision</a>
              <a href="#contact" className="hover:text-[#2dd4bf] transition-colors">Contact</a>
            </div>
          </div>
          <div className="text-center text-sm opacity-60">
            <p>© 2024 DhiMind Technologies Ltd. All rights reserved. | dhimind.ai</p>
            <p className="mt-2">Building intelligent futures, thoughtfully.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DhiMindWebsite;