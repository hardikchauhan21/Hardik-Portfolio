// ─────────────────────────────────────────────────────────────
// Centralized portfolio data — edit here to update the site.
// ─────────────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  bio: string
  location: string[]
  availability: string
  targetRoles: string[]
  email: string
  phone: string
  portrait: string
  resume: string
}

export interface SocialLinks {
  github: string
  linkedin: string
  leetcode: string
  email: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  description: string
  highlights: { title: string; items: string[] }
  technologies: string[]
  outcome: string
  disclaimer?: string
  featured: boolean
}

export interface Project {
  id: string
  title: string
  subtitle: string
  category: string
  description: string
  problem: string
  approach: string
  architecture: string[]
  technologies: string[]
  keyResults: { value: string; label: string }[]
  features: string[]
  learned: string
  github: string
  visual: 'medical' | 'forensics'
  disclaimer?: string
  scopeNote?: string
}

export interface SkillCategory {
  title: string
  note?: string
  skills: string[]
}

export interface Certification {
  title: string
  issuer: string
  date: string
  description: string
}

export interface LeadershipItem {
  title: string
  role: string
  details?: string[]
  note?: string
}

export const personal: PersonalInfo = {
  name: 'Hardik Chauhan',
  title: 'AI/ML Engineer',
  tagline: 'Bridging the gap between data and intelligence.',
  bio: 'As a Computer Science student dedicated to the field of AI/ML, I thrive on solving complex problems through data-driven approaches. I am constantly learning, experimenting with new frameworks, and developing smart systems that can learn and adapt. Explore my projects below to see how I apply modern machine learning techniques to real-world challenges.',
  location: ['Dehradun', 'Ambala', 'Chandigarh'],
  availability: 'Open to Work',
  targetRoles: ['AI/ML Engineer', 'Machine Learning Engineer', 'AI Engineer', 'Software Engineer'],
  email: 'hardikrana2105@gmail.com',
  phone: '+91 90343 83307',
  portrait: '/assets/portrait.png',
  resume: '/assets/Hardik_Chauhan_Resume.pdf',
}

export const social: SocialLinks = {
  github: 'https://github.com/hardikchauhan21',
  linkedin: 'https://www.linkedin.com/in/hardik-chauhan21/',
  leetcode: 'https://leetcode.com/u/hxrdikchauhan/',
  email: 'mailto:hardikrana2105@gmail.com',
}

export const heroStats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 98, suffix: '%', label: 'Test Accuracy — NeuroScan AI' },
  { value: 86, suffix: '%', label: 'Accuracy — Deepfake Detection' },
  { value: 0.89, suffix: ' GFLOPs', label: 'Computational Cost', decimals: 2 },
  { value: 74, suffix: '', label: 'LeetCode Problems Solved' },
]

export const focusAreas = [
  { title: 'Machine Learning', description: 'Building data-driven models and applying machine learning techniques to practical problems.' },
  { title: 'Deep Learning', description: 'Working with neural networks and modern deep learning architectures.' },
  { title: 'Computer Vision', description: 'Developing systems that analyze and understand visual information.' },
  { title: 'Generative AI', description: 'Exploring modern generative models and AI-powered applications.' },
  { title: 'LLMs & RAG', description: 'Working with large language models, retrieval-augmented generation, and AI application architectures.' },
  { title: 'Intelligent Systems', description: 'Combining machine learning models, APIs, and software engineering into usable applications.' },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    note: 'Python is my primary language for AI/ML work.',
    skills: ['Python', 'Java', 'SQL'],
  },
  {
    title: 'Machine Learning & AI',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI', 'Model Evaluation', 'NLP', 'Object Detection', 'Image Segmentation'],
  },
  {
    title: 'AI/ML Frameworks & Libraries',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Transformers'],
  },
  {
    title: 'Generative AI',
    skills: ['LLMs', 'OpenAI API', 'Gemini API', 'RAG', 'LangChain', 'LangGraph', 'Vector Databases', 'Fine-tuning', 'LoRA'],
  },
  { title: 'Backend', skills: ['FastAPI', 'REST APIs'] },
  { title: 'Frontend', skills: ['React'] },
  { title: 'Databases', skills: ['SQL', 'DBMS'] },
  { title: 'Developer Tools & Infrastructure', skills: ['Git', 'GitHub', 'Docker', 'MLflow'] },
  { title: 'Cloud', skills: ['AWS', 'Azure'] },
  {
    title: 'Computer Science Fundamentals',
    skills: ['Object-Oriented Programming', 'Operating Systems', 'Computer Networks', 'Software Engineering'],
  },
]

export const experience: Experience[] = [
  {
    id: 'ibm',
    role: 'Artificial Intelligence Intern',
    company: 'IBM',
    period: 'June 2026 – July 2026',
    description:
      'During my AI internship at IBM, I worked on NeuroScan AI, a deep learning-based tumor detection system designed to analyze medical images. The project focused on applying computer vision and deep learning techniques to Brain MRI and Breast Ultrasound images for tumor classification.',
    highlights: {
      title: 'Key Contributions',
      items: [
        'Developed an end-to-end deep learning system for medical image-based tumor detection.',
        'Implemented EfficientNet-B0 for Normal vs. Tumor classification.',
        'Achieved 98% test accuracy on the classification task.',
        'Integrated Grad-CAM to provide explainability for model predictions.',
        'Developed the application backend using FastAPI.',
        'Built the user-facing web application using React.',
        'Worked with PyTorch as the primary deep learning framework.',
      ],
    },
    technologies: ['PyTorch', 'EfficientNet-B0', 'Computer Vision', 'Deep Learning', 'FastAPI', 'React', 'Grad-CAM'],
    outcome:
      'The internship resulted in a functional AI-based medical image analysis application combining deep learning, explainable AI, backend APIs, and a web interface.',
    disclaimer: 'AI research/project demonstration — not a medical diagnostic tool.',
    featured: true,
  },
  {
    id: 'quibble',
    role: 'Machine Learning Intern',
    company: 'Quibble AI',
    period: 'June 2025 – July 2025',
    description:
      'During my Machine Learning internship at Quibble AI, I explored a broad range of Artificial Intelligence and Machine Learning concepts through structured learning and practical activities.',
    highlights: {
      title: 'Areas of Work',
      items: [
        'Studied fundamental and advanced concepts in Deep Learning.',
        'Explored Large Language Models and their applications.',
        'Learned about Retrieval-Augmented Generation.',
        'Explored concepts related to Generative AI.',
        'Applied concepts through practical activities as part of the internship.',
      ],
    },
    technologies: ['Machine Learning', 'Deep Learning', 'LLMs', 'RAG', 'Generative AI'],
    outcome:
      'The internship strengthened my understanding of modern AI/ML technologies and provided practical exposure to deep learning, LLMs, RAG, and generative AI.',
    featured: true,
  },
  {
    id: 'irada',
    role: 'Social Intern',
    company: 'IRADA',
    period: 'June 2024 – July 2024',
    description:
      'During my Social Internship at IRADA, I contributed to awareness campaigns and digital content creation while supporting organizational documentation and basic IT activities.',
    highlights: {
      title: 'Key Contributions',
      items: [
        'Created video and digital content for awareness campaigns.',
        'Designed visual creatives using Canva.',
        'Assisted with content management.',
        'Supported documentation activities.',
        'Assisted with basic IT tasks.',
      ],
    },
    technologies: ['Canva', 'Digital Content Creation', 'Video Content', 'Content Management', 'Documentation', 'Basic IT Support'],
    outcome: '',
    featured: false,
  },
]

export const projects: Project[] = [
  {
    id: 'neuroscan',
    title: 'NeuroScan AI',
    subtitle: 'Medical Tumor Detection & Explainability System',
    category: 'Deep Learning · Computer Vision · Explainable AI · Medical AI',
    description:
      'Developed an end-to-end deep learning system for tumor detection using Brain MRI and Breast Ultrasound images.',
    problem:
      'Medical image classification models are often opaque — a prediction alone gives clinicians and users no insight into why the model reached its conclusion. The challenge was to build an image classification system that not only performed accurately, but also made its reasoning visible.',
    approach:
      'I trained an EfficientNet-B0 classifier on Brain MRI and Breast Ultrasound datasets for Normal vs. Tumor classification, then integrated Grad-CAM to visualize the image regions influencing each prediction. The model was served through a FastAPI backend with a React frontend, creating a complete end-to-end application.',
    architecture: ['Medical Image', 'Preprocessing', 'EfficientNet-B0', 'Prediction', 'Grad-CAM', 'Visual Explanation'],
    technologies: ['PyTorch', 'EfficientNet-B0', 'FastAPI', 'React', 'Grad-CAM'],
    keyResults: [{ value: '98%', label: 'Test Accuracy' }],
    features: [
      'Normal vs. Tumor image classification',
      'Brain MRI and Breast Ultrasound image analysis',
      'EfficientNet-B0 image classification',
      'Grad-CAM explainability',
      'Visualizing regions influencing model predictions',
      'FastAPI backend',
      'React frontend',
      'End-to-end web application',
    ],
    learned:
      'This project taught me how to take a deep learning model beyond a notebook — from data pipelines and training, to explainability, to serving predictions through a real API and user interface.',
    github: 'https://github.com/hardikchauhan21',
    visual: 'medical',
    disclaimer: 'AI research/project demonstration — not a medical diagnostic tool.',
  },
  {
    id: 'deepfake',
    title: 'Deepfake Detection Using Binary Neural Networks',
    subtitle: 'Efficient Detection of GAN- and Diffusion-Generated Images',
    category: 'Computer Vision · Deep Learning · Generative AI · Binary Neural Networks',
    description:
      'Built an efficient deepfake detection system using the BNext-S Binary Neural Network architecture to identify GAN- and diffusion-generated images.',
    problem:
      'Deepfake detection models are often computationally heavy, making them impractical to deploy. The challenge was to detect AI-generated images while keeping the architecture efficient enough for real-world use.',
    approach:
      'I combined multiple feature views of each image — raw RGB pixels, FFT frequency-domain features, LBP texture descriptors, and Sobel gradient features — and fed them through the BNext-S Binary Neural Network for classification of GAN- and diffusion-generated images.',
    architecture: ['Input Image', 'RGB + FFT + LBP + Sobel', 'BNext-S Binary Neural Network', 'Classification', 'Real / AI-Generated'],
    technologies: ['PyTorch', 'BNext-S', 'Binary Neural Networks', 'FFT', 'LBP', 'Sobel'],
    keyResults: [
      { value: '86%', label: 'Accuracy (up to)' },
      { value: '0.89', label: 'GFLOPs' },
    ],
    features: [
      'Deepfake detection using Binary Neural Networks',
      'GAN-generated image detection',
      'Diffusion-generated image detection',
      'RGB features',
      'FFT frequency-domain features',
      'LBP texture features',
      'Sobel gradient features',
      'Computationally efficient architecture',
    ],
    learned:
      'This project deepened my understanding of frequency-domain and texture analysis, and showed how architectural choices (binarized networks) directly trade off accuracy against computational cost.',
    github: 'https://github.com/hardikchauhan21',
    visual: 'forensics',
    scopeNote: 'Results are dataset-specific; the system does not claim universal deepfake detection or perfect generalization.',
  },
]

export const education = {
  university: 'UPES Dehradun',
  degree: 'B.Tech — Computer Science & Engineering (AI/ML)',
  graduation: 'Class of 2027',
  semester: '7th Semester',
  period: 'Aug 2023 – May 2027',
  // Editable fields for future content — leave empty rather than inventing.
  coursework: [] as string[],
  achievements: [] as string[],
  activities: [] as string[],
}

export const certifications: Certification[] = [
  {
    title: 'Advanced Learning Algorithms',
    issuer: 'Stanford Online',
    date: 'February 2026',
    description: 'Certification focused on advanced machine learning and learning algorithms.',
  },
  {
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'Stanford Online',
    date: 'August 2025',
    description: 'Covered supervised learning concepts involving regression and classification.',
  },
  {
    title: 'Introduction to Generative AI – Art of the Possible',
    issuer: 'Amazon Web Services (AWS)',
    date: 'July 2026',
    description: 'Gained foundational exposure to Generative AI and its potential applications.',
  },
  {
    title: 'Elements of AI',
    issuer: 'University of Helsinki',
    date: 'August 2025',
    description: 'Developed foundational knowledge of Artificial Intelligence concepts and applications.',
  },
  {
    title: 'AWS Foundations: Machine Learning Basics',
    issuer: 'Amazon Web Services (AWS)',
    date: 'August 2025',
    description: 'Built foundational knowledge of Machine Learning concepts and core ML principles.',
  },
]

export const leadership: LeadershipItem[] = [
  {
    title: 'Smart India Hackathon 2025',
    role: 'Team Lead',
    note: 'Led and coordinated a team during the hackathon, managing collaboration and task distribution.',
  },
  {
    title: 'EDGE Buddy — UPES',
    role: 'EDGE Buddy',
    details: [
      'Coordinated with batchmates',
      'Coordinated with faculty',
      'Worked with Career Services',
      'Supported academic/career-related activities',
    ],
  },
]

export const coding = {
  leetcodeProblems: 74,
  leetcode: 'https://leetcode.com/u/hxrdikchauhan/',
}

export const openToWorkTags = ['AI/ML Engineer', 'Machine Learning', 'Software Engineering', 'Computer Vision', 'Generative AI']
