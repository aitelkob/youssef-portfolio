'use client';

import { Section } from '@/components/Section';

async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  const body = Object.fromEntries(new FormData(form).entries());
  
  try {
    const response = await fetch('/api/contact', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body) 
    });
    
    if (response.ok) {
      alert('Thanks! I&apos;ll get back to you soon.');
      form.reset();
    } else {
      alert('Sorry, there was an error. Please try again.');
    }
  } catch {
    alert('Sorry, there was an error. Please try again.');
  }
}

export default function ContactPage() {
  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'youssef@example.com',
      description: 'Send me an email anytime'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/youssefaitelkob',
      description: 'Connect with me professionally'
    },
    {
      icon: '🐙',
      title: 'GitHub',
      value: 'github.com/youssefaitelkob',
      description: 'Check out my code'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Morocco',
      description: 'Available for remote work'
    }
  ];

  return (
    <div className="min-h-screen">
      <Section 
        title="Get in Touch" 
        subtitle="Ready to build something amazing together?"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h3 className="text-title text-primary mb-4">Send a Message</h3>
                <p className="text-body text-secondary">Available for part‑time or project‑based engagements.</p>
              </div>
              
              <form className="space-y-6" onSubmit={onSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                      Name *
                    </label>
                    <input 
                      className="w-full px-4 py-3 bg-secondary border border-gray-200 rounded-lg text-primary placeholder-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300" 
                      name="name" 
                      placeholder="Your name" 
                      required 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                      Email *
                    </label>
                    <input 
                      className="w-full px-4 py-3 bg-secondary border border-gray-200 rounded-lg text-primary placeholder-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300" 
                      name="email" 
                      placeholder="Email" 
                      type="email" 
                      required 
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                    Message *
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 bg-secondary border border-gray-200 rounded-lg text-primary placeholder-tertiary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none transition-all duration-300" 
                    name="message" 
                    rows={6} 
                    placeholder="Tell me about your project" 
                    required 
                  />
                </div>
                
                <button className="w-full btn btn-primary btn-lg">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-title text-primary mb-4">Contact Information</h3>
                <p className="text-body text-secondary">
                  I&apos;m always excited to discuss new projects and opportunities. Whether you have a specific AI challenge 
                  or just want to explore possibilities, I&apos;d love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4 group hover-lift">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-subtitle text-primary mb-1">{info.title}</h4>
                      <p className="text-accent font-medium mb-1">{info.value}</p>
                      <p className="text-caption text-tertiary">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <h4 className="text-subtitle text-primary mb-3">Response Time</h4>
                <p className="text-body text-secondary mb-4">
                  I typically respond within 24 hours. For urgent matters, feel free to mention it in your message.
                </p>
                <div className="flex items-center space-x-2 text-sm text-tertiary">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <span>Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}