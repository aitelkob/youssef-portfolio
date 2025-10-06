import { Section } from '@/components/Section';

export default function BlogIndex() {
  const upcomingPosts = [
    {
      title: 'Designing a Car-Damage Pipeline: From Data to Deployment',
      excerpt: 'A deep dive into building production-ready computer vision systems with PyTorch, including data augmentation, model optimization, and deployment strategies.',
      category: 'Computer Vision',
      readTime: '12 min read',
      status: 'Coming Soon'
    },
    {
      title: 'LLM-Powered Rail Chatbot: Multilingual Intents + Slot Filling',
      excerpt: 'How we built a multilingual chatbot for ONCF using mBERT, knowledge graphs, and advanced NLP techniques to handle Arabic, French, and English queries.',
      category: 'NLP',
      readTime: '15 min read',
      status: 'Coming Soon'
    },
    {
      title: 'YOLO + Kalman for Industrial Tracking at the Edge',
      excerpt: 'Edge optimization techniques for real-time object tracking using YOLO and Kalman filters, achieving sub-50ms latency on industrial hardware.',
      category: 'Edge AI',
      readTime: '10 min read',
      status: 'Coming Soon'
    },
    {
      title: 'Building Scalable ML Pipelines with MLOps',
      excerpt: 'Best practices for ML model deployment, monitoring, and maintenance in production environments using modern MLOps tools and techniques.',
      category: 'MLOps',
      readTime: '18 min read',
      status: 'Coming Soon'
    }
  ];

  return (
    <div className="min-h-screen">
      <Section 
        title="Blog & Insights" 
        subtitle="Thoughts on AI, machine learning, and building production-ready systems"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {upcomingPosts.map((post, index) => (
              <div key={index} className="card hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                  <span className="text-caption text-tertiary">{post.readTime}</span>
                </div>
                
                <h3 className="text-subtitle text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-body text-secondary mb-6">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-secondary text-tertiary rounded-full text-sm font-medium">
                    {post.status}
                  </span>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="card max-w-2xl mx-auto">
              <h3 className="text-title text-primary mb-4">Stay Updated</h3>
              <p className="text-body text-secondary mb-6">
                I&apos;m working on exciting articles about AI, machine learning, and my experiences building production systems. 
                Follow me on social media or subscribe to get notified when new posts are published.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://linkedin.com/in/youssefaitelkob" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Follow on LinkedIn
                </a>
                <a 
                  href="https://github.com/youssefaitelkob" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Check GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
