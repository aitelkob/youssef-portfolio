import { Section } from '@/components/Section';

export default function ExpertisePage() {
  const expertiseAreas = [
    {
      title: 'Computer Vision',
      description: 'Advanced image recognition, object detection, and visual analysis solutions using state-of-the-art deep learning models.',
      icon: '👁️',
      technologies: ['PyTorch', 'OpenCV', 'YOLO', 'TensorRT', 'Albumentations']
    },
    {
      title: 'Natural Language Processing',
      description: 'Text analysis, multilingual chatbots, and language understanding systems with transformer architectures.',
      icon: '🧠',
      technologies: ['Transformers', 'mBERT', 'Hugging Face', 'spaCy', 'NLTK']
    },
    {
      title: 'Edge AI & Optimization',
      description: 'Optimized models for mobile and IoT devices with real-time inference capabilities.',
      icon: '⚡',
      technologies: ['TensorRT', 'ONNX', 'Quantization', 'Pruning', 'MobileNet']
    },
    {
      title: 'MLOps & Deployment',
      description: 'End-to-end pipeline automation, model versioning, and production deployment strategies.',
      icon: '🚀',
      technologies: ['Docker', 'Kubernetes', 'MLflow', 'DVC', 'FastAPI']
    },
    {
      title: 'Data Engineering',
      description: 'Scalable data pipelines, ETL processes, and infrastructure management for ML workflows.',
      icon: '📊',
      technologies: ['Apache Spark', 'Airflow', 'Kafka', 'PostgreSQL', 'Redis']
    },
    {
      title: 'Cloud & Infrastructure',
      description: 'AWS, Azure, and GCP solutions for scalable machine learning infrastructure and deployment.',
      icon: '☁️',
      technologies: ['AWS', 'Azure', 'GCP', 'Terraform', 'Ansible']
    }
  ];

  return (
    <div className="min-h-screen">
      <Section 
        title="Technical Expertise" 
        subtitle="Comprehensive skills across the entire machine learning and AI development lifecycle"
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {expertiseAreas.map((area, index) => (
            <div key={index} className="card hover-lift">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center text-3xl mr-4 group-hover:scale-110 transition-transform duration-300">
                  {area.icon}
                </div>
                <h3 className="text-subtitle text-primary">
                  {area.title}
                </h3>
              </div>
              
              <p className="text-body text-secondary mb-6">
                {area.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {area.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="px-3 py-1 bg-secondary text-tertiary rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
