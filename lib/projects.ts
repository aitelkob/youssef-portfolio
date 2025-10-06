export type Project = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: 'sygma-car-damage',
    title: 'Car‑Damage Identification — Sygma.AI',
    excerpt: 'Hybrid CNN+Transformer with segmentation, Grad‑CAM overlays, Streamlit reviewer, FastAPI integration.',
    tags: ['Computer Vision', 'PyTorch', 'FastAPI', 'Streamlit', 'AWS'],
    metrics: [
      { label: 'Accuracy', value: '>90%' },
      { label: 'Manual time', value: '−80%' },
    ],
  },
  {
    slug: 'icoz-object-tracking',
    title: 'Real‑time Moving‑Object Detection — ICOZ',
    excerpt: 'YOLO detection + Kalman tracking optimized with TensorRT on edge devices.',
    tags: ['Edge AI', 'OpenCV', 'YOLO', 'TensorRT'],
    metrics: [{ label: 'Precision', value: '+15%' }],
  },
  {
    slug: 'oncf-chatbot',
    title: 'Multilingual Rail Chatbot — ONCF',
    excerpt: 'mBERT intents & slots; knowledge‑graph integration; FastAPI microservice.',
    tags: ['NLP', 'mBERT', 'KG', 'FastAPI'],
    metrics: [{ label: 'Call load', value: '−40%' }],
  },
  {
    slug: 'starvision',
    title: 'StarVision — Raspberry Pi Astro-Tracking',
    excerpt: 'Automated star-tracking system for astrophotography using OpenCV and PID control.',
    tags: ['Computer Vision', 'OpenCV', 'Raspberry Pi', 'Flask'],
    metrics: [{ label: 'Tracking accuracy', value: '95%' }],
  },
  {
    slug: 'docinsight',
    title: 'DocInsight — Contract Clause Extraction',
    excerpt: 'BERT-based NER for legal document analysis with Streamlit interface.',
    tags: ['NLP', 'BERT', 'Legal AI', 'Streamlit'],
    metrics: [{ label: 'Classification accuracy', value: '85%+' }],
  },
];