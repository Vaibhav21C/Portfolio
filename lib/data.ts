/**
 * Single source of truth for portfolio content.
 *
 * Everything here comes from the original portfolio source (page.tsx).
 * Nothing was added from GitHub or LinkedIn because neither was reachable
 * during the redesign. Fields marked "optional" render only when filled in.
 */

export const SITE = {
  name: 'Vaibhav Chourey',
  shortName: 'V. Chourey',
  url: 'https://vaibhav-chourey.netlify.app',
  title: 'Vaibhav Chourey — AI & ML Engineer',
  description:
    'AI & ML undergraduate at MITS Gwalior building end-to-end intelligent systems: NLP, computer vision, risk modelling and anomaly detection. Open to AI/ML internships.',
  email: 'choureyvaibhav143@gmail.com',
  github: 'https://github.com/Vaibhav21C',
  linkedin: 'https://www.linkedin.com/in/vaibhav-chourey',
  location: 'Gwalior, India',
  /** Put a resume at /public/resume.pdf and set this to '/resume.pdf' to show a Resume button. */
  resume: null as string | null,
};

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const RECOGNITION = [
  {
    title: 'AMD Slingshot',
    result: 'Central India runner-up',
    note: 'Hardware + AI challenge, delivered under a tight deadline.',
    year: '',
  },
  {
    title: 'Pune Agri Hackathon 2026',
    result: 'Finalist',
    note: 'Selected as finalist for AgroMind OS.',
    year: '2026',
  },
  {
    title: 'AI for Bharat',
    result: 'Top 200 nationally',
    note: '',
    year: '',
  },
  {
    title: 'India–Israel Hackathon 2025',
    result: 'National finalist',
    note: 'Selected to represent India at the international round in Tel Aviv.',
    year: '2025',
  },
];

export type PlateId = 'nlp' | 'risk' | 'agro' | 'vision';

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  problem: string;
  approach: string;
  features: string[];
  highlights: string[];
  stack: string[];
  /** Simplified stages, derived from the project description. */
  workflow: string[];
  plate: PlateId;
  badge?: string;
  /** optional: public GitHub repo for this project */
  repo?: string;
  /** optional: live demo */
  demo?: string;
  /** optional: path to a generated/hand-made image in /public that replaces the SVG plate */
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'agromind-os',
    title: 'AgroMind OS',
    kicker: 'Agriculture · Anomaly detection',
    badge: 'Pune Agri Hackathon 2026 — Finalist',
    summary:
      'A predictive intelligence system for landless farmers. It fuses soil, weather and crop signals, then flags anomalies as actionable alerts.',
    problem:
      'Landless farmers need early, usable warning about crop risk, not raw environmental data.',
    approach:
      'A data-fusion layer normalises environmental metrics (soil, weather, crop signals) into one view. Anomaly-detection models run over that fused view to assess crop risk and raise alerts.',
    features: [
      'Data fusion across soil, weather and crop signals',
      'Anomaly-detection models for crop risk assessment',
      'Actionable alerts instead of raw dashboards',
    ],
    highlights: [
      'Selected as a finalist at Pune Agri Hackathon 2026',
      'Designed the fusion layer as a separate stage so detection models consume one consistent input',
    ],
    stack: ['Python', 'Anomaly detection', 'Data fusion', 'OpenCV'],
    workflow: ['Soil · weather · crop signals', 'Data fusion layer', 'Anomaly detection', 'Crop risk assessment', 'Actionable alerts'],
    plate: 'agro',
  },
  {
    slug: 'lifelink',
    title: 'LifeLink',
    kicker: 'Computer vision · Emergency response',
    summary:
      'Real-time road-accident detection with automated emergency alerts, backed by an API that feeds a live response dashboard.',
    problem:
      'Response time after a road accident depends on how quickly someone notices and reports it.',
    approach:
      'A computer-vision pipeline detects accidents in visual input and triggers alerts automatically. A backend processes the visual data and integrates with frontend dashboards for rapid response.',
    features: [
      'Real-time accident detection with YOLOv8',
      'Automated emergency alert triggering',
      'Backend that processes visual data and serves dashboards',
    ],
    highlights: [
      'Treats detection as one stage of a response system, not a standalone model',
      'FastAPI + Supabase backend connecting the vision pipeline to the dashboard',
    ],
    stack: ['YOLOv8', 'Python', 'FastAPI', 'Supabase'],
    workflow: ['Visual input', 'YOLOv8 detection', 'Accident event', 'Automated alert', 'Response dashboard'],
    plate: 'vision',
  },
  {
    slug: 'hybrid-nlp',
    title: 'Hybrid NLP Text Classification',
    kicker: 'NLP · Hybrid pipeline',
    summary:
      'FastText embeddings combined with ML probability-threshold logic for a more reliable text classifier than the FastText baseline.',
    problem:
      'A baseline FastText classifier was not reliable enough on its own.',
    approach:
      'FastText embeddings feed an ML layer that applies probability-threshold logic. Improvements came from iterative experimentation and feature-level tuning.',
    features: [
      'FastText embeddings as the base representation',
      'Probability-threshold logic layered on top',
      'Iterative experiments with feature-level tuning',
    ],
    highlights: [
      '15% higher classification accuracy than the baseline FastText model (author-reported)',
      'Also explored DistilBERT for the same task family',
    ],
    stack: ['FastText', 'DistilBERT', 'Scikit-Learn', 'Python'],
    workflow: ['Text input', 'FastText embeddings', 'ML classifier + probability thresholds', 'Prediction'],
    plate: 'nlp',
  },
  {
    slug: 'startup-risk',
    title: 'Startup Risk Scoring Platform',
    kicker: 'Risk modelling · Prediction',
    summary:
      'A multi-signal risk engine that turns four operational dimensions of a startup into one 0–100 score, plus a churn model that predicts when customers will leave.',
    problem:
      'Startup health is spread across several operational signals, with no single number to watch.',
    approach:
      'The engine monitors four operational dimensions and combines them into a Startup Risk Score (SRS). A separate churn model predicts not only whether customers leave, but when.',
    features: [
      'Startup Risk Score from 0 to 100 across four dimensions',
      'Churn model that predicts timing, not just likelihood',
      'API and storage layer for serving scores',
    ],
    highlights: [
      'Timing-aware churn prediction rather than a binary label',
      'FastAPI + Supabase serving layer around the Scikit-Learn models',
    ],
    stack: ['Scikit-Learn', 'Pandas', 'FastAPI', 'Supabase'],
    workflow: ['Four operational signals', 'Multi-signal risk engine', 'Startup Risk Score (0–100)', 'Churn timing model'],
    plate: 'risk',
  },
];

export type SkillGroup = { label: string; items: string[] };

export const CAPABILITIES: SkillGroup[] = [
  { label: 'Languages', items: ['Python', 'C++', 'SQL'] },
  {
    label: 'Machine learning',
    items: ['Supervised learning', 'Unsupervised learning', 'Deep learning', 'Feature engineering', 'Hyperparameter tuning', 'Model evaluation'],
  },
  { label: 'NLP', items: ['FastText', 'DistilBERT', 'Text classification', 'Intent detection'] },
  { label: 'Computer vision', items: ['OpenCV', 'YOLOv8'] },
  { label: 'Recommendation', items: ['Content-based filtering', 'Similarity scoring'] },
  { label: 'Libraries', items: ['Scikit-Learn', 'Keras', 'Pandas', 'NumPy'] },
  { label: 'Backend & data', items: ['FastAPI', 'Flask', 'Supabase', 'MySQL', 'Data preprocessing'] },
  { label: 'Tooling', items: ['Git', 'GitHub'] },
];

/** Learning, not claimed as shipped work. */
export const EXPLORING: string[] = [
  'Large language models & generative AI',
  'Retrieval-augmented generation (RAG)',
  'LangChain & LangGraph',
  'Agentic AI systems',
];

export const TIMELINE = [
  {
    when: 'Jan 2025 — Present',
    role: 'Graphic Designer (volunteer)',
    org: 'Google Developer Groups, MITS-DU',
    body: 'Designs visual assets for workshops, hackathons and community events, working with engineers to turn AI/ML concepts into clear visuals.',
  },
  {
    when: '2024 — Present',
    role: 'ML project builder',
    org: 'Hackathons & academic projects',
    body: 'Builds end-to-end ML systems across NLP, computer vision, risk scoring and agriculture intelligence.',
  },
  {
    when: '2024 — 2028 (expected)',
    role: 'B.Tech, Artificial Intelligence',
    org: 'Madhav Institute of Technology & Science, Gwalior · CGPA 8.75',
    body: 'Expected graduation June 2028.',
  },
];
