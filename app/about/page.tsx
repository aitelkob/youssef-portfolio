import { Section } from '@/components/Section';

export default function AboutPage() {
  const timeline = [
    {
      year: '2024',
      title: 'Senior ML Engineer at Sygma.AI',
      description: 'Leading computer vision projects and building production-ready AI systems for automotive damage assessment.',
      highlight: '90%+ accuracy in damage detection'
    },
    {
      year: '2023',
      title: 'ML Engineer at ICOZ',
      description: 'Developed real-time object tracking systems for industrial quality control with edge optimization.',
      highlight: 'Sub-50ms latency achieved'
    },
    {
      year: '2022',
      title: 'AI Engineer at ONCF',
      description: 'Built multilingual chatbots supporting Arabic, French, and English with knowledge graph integration.',
      highlight: '40% reduction in call center load'
    },
    {
      year: '2021',
      title: 'Started ML Journey',
      description: 'Began specializing in machine learning with focus on computer vision and NLP applications.',
      highlight: 'First production deployment'
    }
  ];

  const achievements = [
    { metric: '5+', label: 'Years Experience' },
    { metric: '15+', label: 'Projects Deployed' },
    { metric: '90%+', label: 'Average Accuracy' },
    { metric: '3', label: 'Languages Supported' }
  ];

  return (
    <div className="min-h-screen">
      <Section 
        title="About Me" 
        subtitle="Building the future of AI, one project at a time"
      >
        <div className="max-w-6xl mx-auto space-y-20">
          {/* Introduction - Split Layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h3 className="text-title text-primary">My Story</h3>
              <p className="text-body text-secondary">
                I&apos;m a Machine Learning & AI Engineer with a passion for building intelligent systems that solve real-world problems. 
                My journey began with a fascination for how machines can learn and make decisions, leading me to specialize in 
                computer vision, natural language processing, and edge AI solutions.
              </p>
              <p className="text-body text-secondary">
                I&apos;ve worked on diverse projects ranging from automated vehicle damage detection to multilingual chatbots, 
                always focusing on creating solutions that deliver measurable business impact. My approach combines 
                technical excellence with practical problem-solving to build AI systems that truly work in production.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="card text-center hover-lift">
                  <div className="text-title text-accent font-bold mb-2">
                    {achievement.metric}
                  </div>
                  <p className="text-caption text-tertiary">{achievement.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-title text-primary mb-12 text-center">Professional Journey</h3>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                      {item.year}
                    </div>
                  </div>
                  <div className="flex-1 card-minimal group-hover:bg-secondary transition-all duration-300">
                    <h4 className="text-subtitle text-primary mb-2">{item.title}</h4>
                    <p className="text-body text-secondary mb-3">{item.description}</p>
                    <div className="inline-flex items-center px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                      {item.highlight}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div className="card text-center">
            <h3 className="text-title text-primary mb-6">My Philosophy</h3>
            <p className="text-body text-secondary max-w-4xl mx-auto">
              &ldquo;I believe AI should augment human capabilities, not replace them. Every project I work on is driven by the goal 
              of creating technology that makes people&apos;s lives better, more efficient, and more meaningful. The best AI solutions 
              are those that work seamlessly in the background, solving problems people didn&apos;t even know they had.&rdquo;
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
