import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { Section } from '@/components/Section';

export default function ProjectsIndex() {
  return (
    <div className="min-h-screen">
      <Section 
        title="All Projects" 
        subtitle="AI solutions that drive real-world impact"
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </Section>
    </div>
  );
}
