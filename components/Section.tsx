import { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`py-20 lg:py-32 relative ${className}`}>
      {title && (
        <div className="container mb-16">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-headline text-primary mb-6">
              {title}
            </h2>
            {subtitle && (
              <p className="text-subtitle text-secondary">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
      <div className="container">
        {children}
      </div>
    </section>
  );
}
