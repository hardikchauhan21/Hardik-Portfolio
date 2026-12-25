// ─────────────────────────────────────────────────────────────
// Centralized portfolio data — edit here to update the site.
// ─────────────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  intro: string
  bio: string
  location: string[]
  availability: string
  targetRoles: string[]
  email: string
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
  impact?: { title: string; note: string; stats: { value: string; label: string }[] }
  highlights: { title: string; items: string[] }
  technologies: string[]
  outcome: string
  disclaimer?: string
  featured: boolean
}

export type VisualKind = 'cases' | 'answers' | 'scan' | 'leak' | 'federated' | 'length'

export interface Project {
  id: string
  title: string
  subtitle: string
  /** Large card (true) or small card in the research row (false). */
  featured: boolean
  category: string
  badge: string
  description: string
  problem: string
  approach: string
  architecture: string[]
  technologies: string[]
  keyResults: { value: string; label: string }[]
  features: string[]
  learned: string
  github: string
  visual: VisualKind
  disclaimer?: string
  scopeNote?: string
}

export interface SmallProject {
  title: string
  description: string
  github: string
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
  intro:
    'Final-year Computer Science student (AI & ML) at UPES Dehradun. I build AI systems for healthcare, from the model to the web app, and I test whether their good scores are real.',
  bio: 'I am a final-year B.Tech student in Computer Science, specializing in AI and machine learning. I build complete systems: PyTorch models for medical images, LLM agents and search for healthcare, and the FastAPI services and web pages around them. What I care about most is testing. My first tumor model scored 98%, but it still said "tumor" on 94% of brain scans after I had painted the tumor out. Since then, every project gets tests that try to prove its score wrong.',
  location: ['Dehradun', 'Ambala', 'Chandigarh'],
  availability: 'Open to Work',
  targetRoles: ['AI/ML Engineer', 'Machine Learning Engineer', 'AI Engineer', 'Software Engineer'],
  email: 'hardikrana2105@gmail.com',
  portrait: '/assets/portrait.jpg',
  resume: '/assets/Hardik_Chauhan_Resume.pdf',
}

export const social: SocialLinks = {
  github: 'https://github.com/hardikchauhan21',
  linkedin: 'https://www.linkedin.com/in/hardik-chauhan21/',
  leetcode: 'https://leetcode.com/u/hxrdikchauhan/',
  email: 'mailto:hardikrana2105@gmail.com',
}

export const focusAreas = [
  { title: 'Machine Learning', description: 'Training models and comparing them with fair tests, confidence intervals and data kept out of tuning.' },
  { title: 'Deep Learning', description: 'PyTorch networks for classification and outlining, and federated training across hospitals.' },
  { title: 'Computer Vision', description: 'Brain MRI, breast ultrasound and skin images, with heatmaps that show where the model looked.' },
  { title: 'Generative AI', description: 'Small open language models that run on an ordinary computer, so private text stays there.' },
  { title: 'LLM Agents & RAG', description: 'Agents with tool calling, hybrid search, and code that checks every quote and citation.' },
  { title: 'Software Engineering', description: 'FastAPI services, React pages, Docker, automated tests and GitHub Actions.' },
]

export const coreStack = ['Python', 'PyTorch', 'Computer Vision', 'LLM Agents', 'RAG', 'Grad-CAM', 'FastAPI', 'Docker', 'SQL']

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    note: 'Python is my primary language for AI/ML work.',
    skills: ['Python', 'SQL', 'Java'],
  },
  {
    title: 'Machine Learning & AI',
    skills: ['Deep Learning', 'Computer Vision', 'NLP', 'Image Segmentation', 'Federated Learning', 'Explainable AI'],
  },
  {
    title: 'AI/ML Frameworks & Libraries',
    skills: ['PyTorch', 'Scikit-learn', 'Transformers', 'NumPy', 'pandas', 'ONNX', 'FAISS'],
  },
  {
    title: 'Generative AI',
    skills: ['LLM Agents', 'RAG', 'Tool Calling', 'Fine-tuning', 'Ollama', 'Hybrid Search'],
  },
  {
    title: 'Evaluation',
    skills: ['Leakage Checks', 'Shortcut Tests', 'Confidence Intervals', 'ROUGE', 'nDCG', 'Grad-CAM'],
  },
  { title: 'Backend & Frontend', skills: ['FastAPI', 'REST APIs', 'Pydantic', 'SQLite', 'React'] },
  { title: 'Developer Tools', skills: ['Git', 'GitHub', 'GitHub Actions', 'Docker'] },
  {
    title: 'Computer Science Fundamentals',
    skills: ['Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Engineering'],
  },
]

export const experience: Experience[] = [
  {
    id: 'ibm',
    role: 'Artificial Intelligence Intern',
    company: 'IBM',
    period: 'June 2026 – July 2026',
    description:
      'I built NeuroScan AI, a web app that screens brain MRI and breast ultrasound images for tumors. It covers the whole path from the training data to the page a user sees.',
    impact: {
      title: 'NeuroScan AI',
      note: 'After the internship I covered the tumors and tested again. The first model still said "tumor" on 94% of brain scans, so I retrained it.',
      stats: [
        { value: '98.0%', label: 'First model, 1,157 test scans' },
        { value: '94% → 11%', label: 'Says "tumor" with it covered' },
      ],
    },
    highlights: {
      title: 'Key Contributions',
      items: [
        'Merged two public datasets (BRISC 2025 and BUSI) into 6,780 scans.',
        'Trained an EfficientNet-B0 in PyTorch to tell tumor from normal.',
        'Added Grad-CAM heatmaps that show where the model looked.',
        'Built the backend with FastAPI and the web app with React.',
      ],
    },
    technologies: ['PyTorch', 'EfficientNet-B0', 'Computer Vision', 'FastAPI', 'React', 'Grad-CAM'],
    outcome:
      'A working app that takes a scan and returns a prediction and a heatmap. I kept improving it afterwards, and the results are in the NeuroScan AI project above.',
    disclaimer: 'Research demo, not a medical device.',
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
    id: 'prior-auth',
    title: 'Prior Authorization Agent',
    subtitle: 'An LLM agent that must prove what it says',
    featured: true,
    category: 'Healthcare AI · LLM Agent',
    badge: '33 of 40 cases right',
    description:
      'Before some scans and medicines, an insurer asks for proof that the patient meets its rules. The agent searches the clinical notes for that proof, code checks every quote, and a person decides.',
    problem:
      'Someone has to read the whole chart and check each insurance rule by hand. A language model can read the chart quickly, but it can also invent a quote, misread a date or miss a later correction. A wrong approval is the costly mistake here.',
    approach:
      'The model has only two tools: search the notes, and record a finding with an exact quote. Code rejects quotes that are not in the notes and does the date math itself. Two more model checks ask whether the quote is about this patient and whether a later note contradicts it. The service can recommend an approval, ask for missing papers or send the case to full review. It can never deny care.',
    architecture: ['Request', 'Agent searches notes', 'Code checks quotes', 'Later notes checked', 'Person decides', 'Audit log'],
    technologies: ['Python', 'FastAPI', 'Pydantic', 'SQLite', 'Tool Calling', 'Docker'],
    keyResults: [
      { value: '33 / 40', label: 'Hard cases right (one prompt: 24)' },
      { value: '7 → 3', label: 'Unsafe approvals, of 25' },
    ],
    features: [
      'Every finding needs an exact quote',
      'Runs on an open model on a CPU',
      'Cannot deny care by itself',
      'Tamper-evident audit log',
      'Notes are treated as untrusted text',
    ],
    learned:
      'The checks around the model mattered more than its size. With a single prompt, a 4B and a 20B model got the same number of cases right. On the 4B model, one new check against later notes cut unsafe approvals from 8 to 2.',
    github: 'https://github.com/hardikchauhan21/prior-auth-agent',
    visual: 'cases',
    scopeNote: 'All patients and policies are made up. 40 cases is a small test.',
  },
  {
    id: 'medcite',
    title: 'MedCite',
    subtitle: 'Health answers with checked citations',
    featured: true,
    category: 'Healthcare AI · RAG',
    badge: '3 wrong in 100',
    description:
      'Ask a health question in plain words. MedCite answers from 16,407 sections of NIH and CDC pages and US drug labels, links each sentence to its page, and refuses when no page supports an answer.',
    problem:
      'Language models answer health questions with confidence even when they are wrong, and the citations they write are not always real. For health, saying "I do not know" is better than a wrong answer.',
    approach:
      'Search combines keywords, meaning and the names of conditions and medicines. A small local model writes a short answer. Then code checks each sentence against the pages, fixes wrong citations and removes sentences that no page supports. If nothing is left, the answer becomes a refusal.',
    architecture: ['Question', 'Hybrid search', 'Close enough?', 'Local LLM', 'Check each sentence', 'Answer or refuse'],
    technologies: ['Python', 'FastAPI', 'React', 'SQLite', 'ONNX', 'Ollama', 'Docker'],
    keyResults: [
      { value: '3 / 100', label: 'Wrong answers on unseen questions' },
      { value: '76%', label: 'Good answer in top 5 (keywords: 66%)' },
    ],
    features: [
      'A source link on every sentence',
      'Refuses when the pages have no answer',
      'Never gives a dose',
      'Runs fully on your own computer',
      'Catches sentences that say the opposite of the page',
    ],
    learned:
      'Refusing has a price. On 100 unseen questions it gave 21 correct, 19 partly correct and 3 wrong answers, and refused 57. Two attempts to make it refuse less were rejected, because they added wrong answers.',
    github: 'https://github.com/hardikchauhan21/medcite',
    visual: 'answers',
    scopeNote: 'The 100 answers were graded by an AI. Not medical advice.',
  },
  {
    id: 'neuroscan',
    title: 'NeuroScan AI',
    subtitle: 'Tumor screening that looks at the tumor',
    featured: true,
    category: 'Medical Imaging · Deep Learning',
    badge: 'Shortcut: 94% → 11%',
    description:
      'A web app that screens brain MRI and breast ultrasound for tumors. My first model scored 98%, but it still said "tumor" when the tumor was painted out. So I retrained it, and tested it on hospitals it had never seen.',
    problem:
      'A high score can hide a shortcut. The first model was right on 98.0% of 1,157 test scans. With the tumors covered, it still said "tumor" on 94% of the brain scans, so it was using some other clue in the dataset.',
    approach:
      'I retrained the model on pairs: the scan with its tumor, and the same scan with the tumor covered and labelled normal. Then I tested it on hospitals it had never seen, and added scans from other hospitals to the training. A second network draws the outline of the tumor. If the two disagree, the scan is marked for review.',
    architecture: ['Scan', 'Is this a scan?', 'EfficientNet-B0', 'Outline network', 'Grad-CAM', 'Result or review'],
    technologies: ['PyTorch', 'EfficientNet-B0', 'Grad-CAM', 'FastAPI', 'React', 'Docker'],
    keyResults: [
      { value: '96.3%', label: 'Brain accuracy (breast: 92.4%)' },
      { value: '34% → 88%', label: 'Tumors found at new hospitals, FLAIR' },
    ],
    features: [
      'Outline and heatmap for each result',
      'Marks unsure scans for review',
      'Refuses pictures that are not scans',
      'Tested on hospitals kept out of training',
      'Reads PNG, JPG and NIfTI files',
    ],
    learned:
      'Accuracy on the same dataset says little about a new hospital. On contrast MRI from new hospitals the model still finds only 59% of tumors, up from 20%, and the README says so.',
    github: 'https://github.com/hardikchauhan21/Neuro-Scan-Ai-',
    visual: 'scan',
    disclaimer: 'Research demo, not a medical device.',
  },
  {
    id: 'fed-derma',
    title: 'fed-derma',
    subtitle: 'One skin model, six hospital collections',
    featured: false,
    category: 'Research · Federated Learning',
    badge: '66% leak',
    description:
      'I found that 66% of the test images in a common benchmark show a lesion that is also in training. I made a clean split and measured the methods again.',
    problem:
      'In federated learning, hospitals train one model together and keep their images. The usual skin benchmark for this, Fed-ISIC2019, splits photos at random, but one lesion often has several photos. The test then rewards remembering.',
    approach:
      'I made a split in which a lesion is only ever on one side, and compared the methods again over 5 seeds. I also built the real thing: a FastAPI server and six separate hospital programs that send only masked model updates.',
    architecture: ['Own images', 'Frozen DINOv2', 'Small classifier', 'Masked update', 'Server adds up', 'Shared model'],
    technologies: ['PyTorch', 'DINOv2', 'Secure Aggregation', 'Differential Privacy', 'FastAPI'],
    keyResults: [
      { value: '52.8%', label: 'Balanced accuracy (alone: 30.0%)' },
      { value: '53.7%', label: 'With all images in one place' },
    ],
    features: [
      'Leak-free split by lesion',
      'The server sees only the sum of updates',
      'Privacy guarantee per lesion, with its cost measured',
      'Tested on one left-out hospital at a time',
    ],
    learned:
      'Each hospital has its own mix of diagnoses, and adjusting for that added about 10 points. Switching from FedAvg to FedProx added nothing here.',
    github: 'https://github.com/hardikchauhan21/fed-derma',
    visual: 'leak',
    disclaimer: 'Research demo, not a medical device.',
  },
  {
    id: 'fl-dermabench',
    title: 'FL-DermaBench',
    subtitle: 'Federated against central training',
    featured: false,
    category: 'Research · Team of four',
    badge: '0.919 AUC',
    description:
      'A benchmark with four simulated hospitals. When hospitals were very different and 80% of them were slow, FedProx held up and FedAvg did not.',
    problem:
      'Hospitals differ in their patients and in how fast their computers are. We wanted to know how much a shared model loses because of that, compared with training on all images in one place.',
    approach:
      'We trained a ResNet-18 on DermaMNIST in 39 runs: similar and very different hospitals, with 0%, 40% or 80% of them finishing only part of their training. The main results are averages over 3 seeds.',
    architecture: ['4 hospitals', 'Local training', 'FedAvg or FedProx', 'Shared model', 'Compare with central'],
    technologies: ['PyTorch', 'ResNet-18', 'FedAvg', 'FedProx'],
    keyResults: [
      { value: '0.919', label: 'FedProx AUC (FedAvg: 0.862)' },
      { value: '17 / 18', label: 'Paired runs where FedProx had the higher AUC' },
    ],
    features: [
      'Similar and very different hospitals',
      '0%, 40% and 80% slow hospitals',
      'Reproduced the published central benchmark',
      'Notebook trains everything from scratch',
    ],
    learned:
      'A good average can hide a bad result. With very different hospitals the accuracy looked fine, but the model found only 12% to 21% of melanomas.',
    github: 'https://github.com/hardikchauhan21/FL-DermaBench',
    visual: 'federated',
    scopeNote: 'Team: Pranav Mahajan, Hardik Chauhan, Sumukh Chaturvedi, Ankush Gaur.',
  },
  {
    id: 'summaries',
    title: 'Clinical Summarization',
    subtitle: 'Which small LLM writes the best summary?',
    featured: false,
    category: 'Research · LLM Evaluation',
    badge: '+5.8 → −1.1',
    description:
      'Three small local LLMs wrote hospital course summaries for 500 cases. The usual ROUGE ranking turned out to be mostly about length.',
    problem:
      'Summaries are usually compared by word overlap with what the doctor wrote, called ROUGE. Longer summaries overlap more, so the score can reward length instead of quality.',
    approach:
      'Llama 3.2 3B, Gemma 3 4B and MedGemma 4B got the same 500 cases and the same prompt. I compared them again at equal length, and checked automatically whether each sentence is supported by the note. A small app shows a draft with its evidence.',
    architecture: ['Clinical note', 'Three local LLMs', 'ROUGE', 'Same length again', 'Check each sentence'],
    technologies: ['Python', 'Ollama', 'MedGemma', 'ROUGE', 'BERTScore', 'FastAPI'],
    keyResults: [
      { value: '62.7%', label: 'MedGemma sentences supported (Llama: 52.0%)' },
      { value: '−1.1', label: 'Llama ROUGE-1 lead at equal length (was +5.8)' },
    ],
    features: [
      '500 cases from MIMIC-IV-Ext-BHC',
      'Everything runs locally',
      'Paired bootstrap intervals',
      'App links each sentence to its evidence',
    ],
    learned:
      'There is no single winner. Llama covers more of what the doctor wrote and follows instructions better, while more of what MedGemma says can be traced to the note.',
    github: 'https://github.com/hardikchauhan21/bhc-summarization',
    visual: 'length',
    scopeNote: 'Sentence support was measured by an automatic check, not by doctors.',
  },
]

export const moreProjects: SmallProject[] = [
  {
    title: 'FactLens',
    description: 'Checks a health claim against studies on PubMed and shows the evidence.',
    github: 'https://github.com/hardikchauhan21/Factlens',
  },
  {
    title: 'AI Image Detector',
    description: 'Estimates whether a picture is AI-generated, tested on newer generators.',
    github: 'https://github.com/hardikchauhan21/deepfake-detector',
  },
  {
    title: 'Fake News Detector',
    description: 'Finds published fact checks and scores the wording of a headline.',
    github: 'https://github.com/hardikchauhan21/fake-news-detector',
  },
  {
    title: 'DocQA-RAG',
    description: 'Answers questions about your own PDFs, with page citations.',
    github: 'https://github.com/hardikchauhan21/DocQA-RAG',
  },
]

export const education = {
  university: 'UPES Dehradun',
  degree: 'B.Tech (Hons.) Computer Science and Engineering, specialization in AI & ML',
  graduation: 'Class of 2027',
  semester: 'Final year',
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
