// All text and links of the site. Edit here to update it.

export const CATEGORIES = ['LLM agents and RAG', 'Computer vision', 'Language and search'] as const
export type Category = (typeof CATEGORIES)[number]

export interface Project {
  id: string
  title: string
  /** Main project with a large picture (true) or research project (false). */
  featured: boolean
  category: Category
  /** A few words under the title of the project page. */
  kind: string
  description: string
  /** Put the measured result between ** to highlight it. */
  result: string
  problem: string
  approach: string
  steps: string[]
  technologies: string[]
  learned: string
  github: string
  chart?: 'scan' | 'leak' | 'federated' | 'length'
  figure?: { src: string; field: 'sea' | 'sunset'; width: number; height: number; alt: string; caption: string }
  note?: string
}

export interface SmallProject {
  title: string
  category: Category
  technologies: string[]
  description: string
  github: string
}

export const personal = {
  name: 'Hardik Chauhan',
  headline: 'I build AI, then find out if it really works.',
  intro: 'Final-year Computer Science student (AI & ML) at UPES Dehradun, graduating in 2027.',
  roles: 'Open to AI/ML engineer and software engineer roles.',
  location: 'Dehradun, Ambala or Chandigarh',
  email: 'hardikrana2105@gmail.com',
  portrait: '/assets/portrait.jpg',
  resume: '/assets/Hardik_Chauhan_Resume.pdf',
}

export const social = [
  { label: 'GitHub', href: 'https://github.com/hardikchauhan21' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hardik-chauhan21/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/hxrdikchauhan/' },
]

export const projects: Project[] = [
  {
    id: 'prior-auth',
    title: 'Prior Authorization Agent',
    featured: true,
    category: 'LLM agents and RAG',
    kind: 'LLM agent that proves every claim',
    description:
      'Before some scans and medicines, an insurer asks for proof that the patient meets its rules. The agent searches the clinical notes for that proof, code checks every quote, and a person decides.',
    problem:
      'Someone has to read the whole chart and check each insurance rule by hand. A language model can read the chart quickly, but it can also invent a quote, misread a date or miss a later correction. A wrong approval is the costly mistake here.',
    approach:
      'The model has only two tools: search the notes, and record a finding with an exact quote. Code rejects quotes that are not in the notes and does the date math itself. Two more model checks ask whether the quote is about this patient and whether a later note contradicts it. The service can recommend an approval, ask for missing papers or send the case to full review. It can never deny care.',
    steps: ['Request', 'Agent searches notes', 'Code checks quotes', 'Later notes checked', 'Person decides', 'Audit log'],
    technologies: ['Python', 'FastAPI', 'Pydantic', 'SQLite', 'Tool Calling', 'Docker'],
    result: '**33 of 40** hard cases right, against 24 for the same model with one prompt. Unsafe approvals fell from 7 to 3 of 25.',
    learned:
      'The checks around the model mattered more than its size. With a single prompt, a 4B and a 20B model got the same number of cases right. On the 4B model, one new check against later notes cut unsafe approvals from 8 to 2.',
    github: 'https://github.com/hardikchauhan21/prior-auth-agent',
    figure: {
      src: '/assets/prior-auth.png',
      field: 'sea',
      width: 832,
      height: 618,
      alt: 'The review page. The agent quotes a sentence for each insurance rule, and the same sentences are highlighted in the clinical notes.',
      caption: 'The review page. Each quote is highlighted in the note it came from.',
    },
    note: 'All patients and policies are made up. 40 cases is a small test.',
  },
  {
    id: 'medcite',
    title: 'MedCite',
    featured: true,
    category: 'LLM agents and RAG',
    kind: 'Answers with checked sources',
    description:
      'Ask a health question in plain words. MedCite answers from 16,407 sections of NIH and CDC pages and US drug labels, links each sentence to its page, and refuses when no page supports an answer.',
    problem:
      'Language models answer health questions with confidence even when they are wrong, and the citations they write are not always real. For health, saying "I do not know" is better than a wrong answer.',
    approach:
      'Search combines keywords, meaning and the names of conditions and medicines. A small local model writes a short answer. Then code checks each sentence against the pages, fixes wrong citations and removes sentences that no page supports. If nothing is left, the answer becomes a refusal.',
    steps: ['Question', 'Hybrid search', 'Close enough?', 'Local LLM', 'Check each sentence', 'Answer or refuse'],
    technologies: ['Python', 'FastAPI', 'React', 'SQLite', 'ONNX', 'Ollama', 'Docker'],
    result: '**3 wrong answers** on 100 unseen questions. 21 were correct, 19 partly correct, and it refused the other 57.',
    learned:
      'Refusing has a price. On 100 unseen questions it gave 21 correct, 19 partly correct and 3 wrong answers, and refused 57. Two attempts to make it refuse less were rejected, because they added wrong answers.',
    github: 'https://github.com/hardikchauhan21/medcite',
    figure: {
      src: '/assets/medcite.png',
      field: 'sunset',
      width: 740,
      height: 574,
      alt: 'MedCite answers a question about multiple system atrophy in two sentences, each with a link to its source.',
      caption: 'A long message, shortened to one question and answered with its source.',
    },
    note: 'The 100 answers were graded by an AI. Not medical advice.',
  },
  {
    id: 'neuroscan',
    title: 'NeuroScan AI',
    featured: true,
    category: 'Computer vision',
    kind: 'Full-stack scan reader',
    description:
      'A web app that screens brain MRI and breast ultrasound for tumors. My first model scored 98%, but it still said "tumor" when the tumor was painted out. So I retrained it, and tested it on hospitals it had never seen.',
    problem:
      'A high score can hide a shortcut. The first model was right on 98.0% of 1,157 test scans. With the tumors covered, it still said "tumor" on 94% of the brain scans, so it was using some other clue in the dataset.',
    approach:
      'I retrained the model on pairs: the scan with its tumor, and the same scan with the tumor covered and labelled normal. Then I tested it on hospitals it had never seen, and added scans from other hospitals to the training. A second network draws the outline of the tumor. If the two disagree, the scan is marked for review.',
    steps: ['Scan', 'Is this a scan?', 'EfficientNet-B0', 'Outline network', 'Grad-CAM', 'Result or review'],
    technologies: ['PyTorch', 'EfficientNet-B0', 'Grad-CAM', 'FastAPI', 'React', 'Docker'],
    result:
      'With the tumor covered, it now says "tumor" on **11%** of brain scans instead of 94%. Accuracy is 96.3% on brain and 92.4% on breast scans.',
    learned:
      'Accuracy on the same dataset says little about a new hospital. On contrast MRI from new hospitals the model still finds only 59% of tumors, up from 20%, and the README says so.',
    github: 'https://github.com/hardikchauhan21/Neuro-Scan-Ai-',
    chart: 'scan',
    note: 'Research demo, not a medical device.',
  },
  {
    id: 'fed-derma',
    title: 'Fed-Derma',
    featured: false,
    category: 'Computer vision',
    kind: 'Training without sharing images',
    description:
      'Six hospital collections train one skin model without sharing images. I found a leak in the usual benchmark, made a clean split and measured the methods again.',
    problem:
      'In federated learning, hospitals train one model together and keep their images. The usual skin benchmark for this, Fed-ISIC2019, splits photos at random, but one lesion often has several photos. The test then rewards remembering.',
    approach:
      'I made a split in which a lesion is only ever on one side, and compared the methods again over 5 seeds. I also built the real thing: a FastAPI server and six separate hospital programs that send only masked model updates.',
    steps: ['Own images', 'Frozen DINOv2', 'Small classifier', 'Masked update', 'Server adds up', 'Shared model'],
    technologies: ['PyTorch', 'DINOv2', 'Secure Aggregation', 'Differential Privacy', 'FastAPI'],
    result:
      '**66%** of the test images show a lesion that is also in training. On my clean split, the same method drops from 64.1% to 50.9%.',
    learned:
      'Each hospital has its own mix of diagnoses, and adjusting for that added about 10 points. Switching from FedAvg to FedProx added nothing here.',
    github: 'https://github.com/hardikchauhan21/fed-derma',
    chart: 'leak',
    note: 'Research demo, not a medical device.',
  },
  {
    id: 'fl-dermabench',
    title: 'FL-DermaBench',
    featured: false,
    category: 'Computer vision',
    kind: 'Federated learning benchmark',
    description: 'A benchmark of federated against central training on four simulated hospitals. Built in a team of four.',
    problem:
      'Hospitals differ in their patients and in how fast their computers are. We wanted to know how much a shared model loses because of that, compared with training on all images in one place.',
    approach:
      'We trained a ResNet-18 on DermaMNIST in 39 runs: similar and very different hospitals, with 0%, 40% or 80% of them finishing only part of their training. The main results are averages over 3 seeds.',
    steps: ['4 hospitals', 'Local training', 'FedAvg or FedProx', 'Shared model', 'Compare with central'],
    technologies: ['PyTorch', 'ResNet-18', 'FedAvg', 'FedProx'],
    result: 'FedProx reached **0.919 AUC** and FedAvg 0.862 when hospitals were very different and 80% of them were slow.',
    learned:
      'A good average can hide a bad result. With very different hospitals the accuracy looked fine, but the model found only 12% to 21% of melanomas.',
    github: 'https://github.com/hardikchauhan21/FL-DermaBench',
    chart: 'federated',
    note: 'Team: Pranav Mahajan, Hardik Chauhan, Sumukh Chaturvedi, Ankush Gaur.',
  },
  {
    id: 'summaries',
    title: 'Clinical Summarization',
    featured: false,
    category: 'Language and search',
    kind: 'Three local LLMs, one fair test',
    description:
      'Three small local LLMs wrote hospital course summaries for 500 cases. The usual ranking turned out to be mostly about length.',
    problem:
      'Summaries are usually compared by word overlap with what the doctor wrote, called ROUGE. Longer summaries overlap more, so the score can reward length instead of quality.',
    approach:
      'Llama 3.2 3B, Gemma 3 4B and MedGemma 4B got the same 500 cases and the same prompt. I compared them again at equal length, and checked automatically whether each sentence is supported by the note. A small app shows a draft with its evidence.',
    steps: ['Clinical note', 'Three local LLMs', 'ROUGE', 'Same length again', 'Check each sentence'],
    technologies: ['Python', 'Ollama', 'MedGemma', 'ROUGE', 'BERTScore', 'FastAPI'],
    result: 'Llama led MedGemma by 5.8 ROUGE-1 points as written, and was **1.1 points behind** at the same length.',
    learned:
      'There is no single winner. Llama covers more of what the doctor wrote and follows instructions better, while more of what MedGemma says can be traced to the note.',
    github: 'https://github.com/hardikchauhan21/bhc-summarization',
    chart: 'length',
    note: 'Sentence support was measured by an automatic check, not by doctors.',
  },
]

export const moreProjects: SmallProject[] = [
  {
    title: 'FactLens',
    category: 'Language and search',
    technologies: ['Python', 'RoBERTa', 'PubMed'],
    description: 'Checks a health claim against studies on PubMed and shows the evidence.',
    github: 'https://github.com/hardikchauhan21/Factlens',
  },
  {
    title: 'AI Image Detector',
    category: 'Computer vision',
    technologies: ['Python', 'PyTorch'],
    description: 'Estimates whether a full-size picture is AI-generated. ROC-AUC rose from 0.48, which is guessing, to 0.80 on 1,082 pictures.',
    github: 'https://github.com/hardikchauhan21/deepfake-detector',
  },
  {
    title: 'Fake News Detector',
    category: 'Language and search',
    technologies: ['PyTorch', 'ONNX', 'FastAPI', 'scikit-learn'],
    description: 'Finds the right fact check among 37,264. It came first for 88% of 209 test tweets, against 73% for keyword search.',
    github: 'https://github.com/hardikchauhan21/fake-news-detector',
  },
  {
    title: 'DocQA-RAG',
    category: 'LLM agents and RAG',
    technologies: ['FAISS', 'BM25', 'FastAPI', 'Ollama'],
    description: 'Answers questions about your own PDFs, with page citations.',
    github: 'https://github.com/hardikchauhan21/DocQA-RAG',
  },
]

export interface Job {
  role: string
  company: string
  period: string
  points: string[]
}

export const experience: Job[] = [
  {
    role: 'Artificial Intelligence Intern',
    company: 'Pheme Software',
    period: 'June to July 2026',
    points: [
      'Internship in an IBM program run by Pheme Software.',
      'Built NeuroScan AI from the training data to the web page: PyTorch, FastAPI and React.',
      'Merged two public datasets into 6,780 scans and trained an EfficientNet-B0, which was right on 98.0% of 1,157 test scans.',
      'After the internship, found that this model often ignored the tumor, and retrained it.',
    ],
  },
  {
    role: 'Machine Learning Intern',
    company: 'Quibble AI',
    period: 'June to July 2025',
    points: ['Practised deep learning, large language models, RAG and generative AI in hands-on exercises.'],
  },
  {
    role: 'Social Intern',
    company: 'IRADA',
    period: 'June to July 2024',
    points: ['Made videos and graphics for awareness campaigns, and helped with documentation and basic IT.'],
  },
]

export const activities: Job[] = [
  {
    role: 'Team Lead',
    company: 'Smart India Hackathon',
    period: '2025',
    points: ['Led the team and split the work.'],
  },
  {
    role: 'EDGE Buddy',
    company: 'UPES',
    period: '',
    points: ['Link between batchmates, faculty and Career Services.'],
  },
]

export const education = {
  degree: 'B.Tech (Hons.) Computer Science and Engineering, specialization in AI & ML',
  university: 'University of Petroleum and Energy Studies (UPES), Dehradun',
  period: 'August 2023 to May 2027',
}

export const certifications = [
  { title: 'Advanced Learning Algorithms', issuer: 'Stanford Online', date: 'February 2026' },
  { title: 'Supervised Machine Learning: Regression and Classification', issuer: 'Stanford Online', date: 'August 2025' },
  { title: 'Introduction to Generative AI: Art of the Possible', issuer: 'AWS', date: 'July 2026' },
  { title: 'AWS Foundations: Machine Learning Basics', issuer: 'AWS', date: 'August 2025' },
  { title: 'Elements of AI', issuer: 'University of Helsinki', date: 'August 2025' },
]

export const skills = [
  { title: 'Languages', items: 'Python, SQL, Java' },
  { title: 'Machine learning', items: 'PyTorch, scikit-learn, Transformers, NumPy, pandas, computer vision, NLP, federated learning' },
  { title: 'LLMs', items: 'Agents, tool calling, RAG, hybrid search, fine-tuning, Ollama' },
  { title: 'Testing models', items: 'Leakage checks, shortcut tests, confidence intervals, Grad-CAM, ROUGE, nDCG' },
  { title: 'Software', items: 'FastAPI, REST APIs, Pydantic, SQLite, React, ONNX, Docker, Git, GitHub Actions' },
  {
    title: 'Computer science',
    items: 'Object-oriented programming, databases, operating systems, networks. 74 problems solved on LeetCode',
  },
]
