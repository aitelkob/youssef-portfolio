import Link from 'next/link';
import type { Project } from '@/lib/projects';

export function ProjectCard({ p }: { p: Project }) {
  const getIcon = (title: string) => {
    const iconMap: { [key: string]: string } = {
      'Car Damage Detection': '🚗',
      'Object Tracking': '🎯',
      'Multilingual Chatbot': '💬',
      'StarVision': '⭐',
      'DocInsight': '📄'
    };
    
    for (const [key, icon] of Object.entries(iconMap)) {
      if (title.includes(key)) return icon;
    }
    return '🤖';
  };

  return (
    <Link href={`/projects/${p.slug}`} className="group">
      <div className="card-minimal hover-lift">
        {/* Project Image Placeholder */}
        <div className="aspect-video bg-secondary rounded-lg mb-6 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-4xl opacity-20">
            {getIcon(p.title)}
          </div>
        </div>
        
        {/* Project Info */}
        <div className="space-y-4">
          <div>
            <h3 className="text-title text-primary group-hover:text-accent transition-colors duration-300 mb-2">
              {p.title}
            </h3>
          </div>
          
          <p className="text-body text-secondary">
            {p.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {p.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag} 
                className="px-3 py-1 bg-secondary text-tertiary rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
            {p.tags.length > 3 && (
              <span className="px-3 py-1 bg-secondary text-tertiary rounded-full text-sm font-medium">
                +{p.tags.length - 3} more
              </span>
            )}
          </div>
          
          {p.metrics && (
            <div className="flex justify-between pt-4 border-t border-gray-200">
              {p.metrics.map((m, index) => (
                <div key={index} className="text-center">
                  <div className="text-subtitle text-primary font-semibold">{m.value}</div>
                  <div className="text-caption text-tertiary capitalize">{m.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}