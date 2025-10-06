import Hero from '@/components/Hero';
import { Section } from '@/components/Section';
import { ProjectCard } from '@/components/ProjectCard';
import { personJsonLd } from '@/lib/seo';
import { projects } from '@/lib/projects';
import Link from 'next/link';

export default function HomePage() {
  const jsonLd = personJsonLd();
  
  const featuredProjects = projects.slice(0, 3);
  
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      <Hero />
      
      {/* Featured Projects */}
      <Section 
        id="projects" 
        title="Featured Work" 
        subtitle="AI solutions that drive real-world impact"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} p={project} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/projects" className="btn btn-secondary btn-lg">
            View All Projects
          </Link>
        </div>
      </Section>

      {/* About Preview */}
      <Section 
        id="about" 
        title="About" 
        subtitle="Building the future of AI, one project at a time"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-body mb-8">
            I&apos;m a Machine Learning & AI Engineer with a passion for building intelligent systems that solve real-world problems. 
            My journey began with a fascination for how machines can learn and make decisions, leading me to specialize in 
            computer vision, natural language processing, and edge AI solutions.
          </p>
          <Link href="/about" className="btn btn-primary btn-lg">
            Learn More About Me
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-secondary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-title text-primary mb-6">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-body mb-8">
            Let&apos;s discuss how AI can transform your business challenges into innovative solutions that drive real impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary btn-lg">
              Start a Project
            </Link>
            <Link href="/projects" className="btn btn-secondary btn-lg">
              View My Work
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
