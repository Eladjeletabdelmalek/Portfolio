export type ProjectCategory =
  | "All"
  | "AI & Medical Imaging"
  | "NLP / Voice"
  | "Computer Vision"
  | "Full-Stack / Data";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  featured?: boolean;
  badge?: string;
  summary: string;
  problem: string;
  pipeline: ProjectPipelineStep[];
  techStack: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  repoUrl?: string;
  accent: "cyan" | "indigo";
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  type: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface FocusArea {
  title: string;
  tag: string;
  detail: string;
}

export interface CompetitionItem {
  title: string;
  result: string;
  date: string;
  detail: string;
  metric?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
  credentialBadge: string;
  verifyUrl?: string;
  accent: "cyan" | "indigo";
}

export interface TechGroup {
  name: string;
  items: string[];
}

export const PROFILE = {
  name: "Abdelmalek Eladjelet",
  monogram: "AE",
  shortBrand: "E. Abdelmalek",
  location: "Blida, Algeria",
  timezone: "Africa/Algiers",
  utcLabel: "UTC+1",
  coordinates: "36.4700° N, 2.8300° E",
  availability: "Open to Opportunities / Graduate Research",
  roles: [
    "AI & ML Engineer",
    "Multimodal LLM Researcher",
    "Full-Stack Developer",
  ],
  tagline: "Python and PyTorch for modeling, FastAPI and Flutter for shipping it.",
  bio: "5th-year Data Science & AI engineering student at Saad Dahleb University (Blida 1) with a 3rd-place ENSIA Datathon finish and 4th-place Databounty finish. I completed an AI internship at Djezzy architecting a multilingual voice IVR system, led a 30+ student AI department at ITC Club, and compete simultaneously across Kaggle ML tracks.",
  email: "eladjeletabdelmalek09@gmail.com",
  phone: "+213 778077853",
  phoneHref: "tel:+213778077853",
  education: {
    degree: "Engineering in Data Science & AI",
    university: "Saad Dahleb University (Blida 1)",
    location: "Blida, Algeria",
    year: "5th Year · Expected 2027",
    graduationYear: 2027,
  },
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "TCF B2 · 455" },
    { name: "English", level: "Intermediate / Technical" },
  ],
  links: {
    github: "https://github.com/Eladjeletabdelmalek",
    kaggle: "https://www.kaggle.com/abdelmalekeladjelet",
    datacamp: "https://www.datacamp.com/portfolio/eladjeletabdelmalek",
    linkedin: "https://www.linkedin.com/in/abdelmalek-eladjelet-755515205/",
  },
};

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "certifications", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export const CORE_FOCUS_AREAS: FocusArea[] = [
  {
    title: "Multimodal VLMs",
    tag: "Medical Imaging",
    detail: "Fine-tuning 3B–4B vision-language models with LoRA for structured clinical reporting.",
  },
  {
    title: "Voice AI & RAG",
    tag: "Real-Time Audio",
    detail: "Low-latency WebSocket VAD, multilingual ASR/TTS, and grounded vector retrieval.",
  },
  {
    title: "Computer Vision",
    tag: "Detection & CNNs",
    detail: "Solar flare localization, live facial expression classification, and pretrained timm backbones.",
  },
  {
    title: "Production ML",
    tag: "Full-Stack",
    detail: "Shipping PyTorch models behind FastAPI backends, Docker containers, and Flutter apps.",
  },
];

export const COMPETITIONS: CompetitionItem[] = [
  {
    title: "ENSIA Datathon",
    result: "3rd Place Overall",
    date: "06/2026",
    detail: "1st place on the special omics challenge on Kaggle.",
    metric: "97% accuracy",
  },
  {
    title: "Databounty Datathon",
    result: "4th Place Overall",
    date: "04/2025",
    detail: "3rd place on the OS anomaly detection system track.",
    metric: "93% accuracy",
  },
  {
    title: "ITC Club Blida",
    result: "Former AI Leader",
    date: "2024–2025",
    detail: "Mentored 30+ students in deep learning & ran ML challenges.",
  },
  {
    title: "Strapplife Ideathon",
    result: "Assistive AI Build",
    date: "10/2025",
    detail: "Designed an assistive tool for visually impaired users.",
  },
  {
    title: "ITC Hackwave (2nd Ed)",
    result: "Customer Support AI",
    date: "09/2024",
    detail: "Shipped a rapid intelligent customer support solution.",
  },
  {
    title: "lablab.ai & Kaggle",
    result: "Active Competitor",
    date: "Ongoing",
    detail: "Simultaneous Kaggle tracks & LLM hackathons · Bronze Medal.",
  },
];

export const LOCAL_AI_LAB = {
  title: "Local AI & Training Lab",
  subtitle: "Private iteration, quantized fine-tuning, and reproducible pipelines.",
  specs: [
    { label: "GPU Compute", value: "NVIDIA RTX 4060", meta: "CUDA · 8GB VRAM" },
    { label: "Inference Engine", value: "Ollama", meta: "Local LLM serving" },
    { label: "Fine-Tuning", value: "Unsloth 4-bit", meta: "QLoRA / LoRA adapters" },
    { label: "Runtime", value: "WSL2 / Docker", meta: "Isolated GPU containers" },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Medical Imaging",
  "NLP / Voice",
  "Computer Vision",
  "Full-Stack / Data",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "radiology-report-gen",
    title: "Automated Radiology Medical Report Generation",
    subtitle: "Final-Year Project · Multi-Agent Vision-Language Pipeline",
    category: "AI & Medical Imaging",
    featured: true,
    badge: "Flagship FYP",
    tags: ["Multimodal LLM", "LoRA", "Medical AI", "NiceGUI"],
    summary:
      "Multi-agent pipeline generating structured FINDINGS: & IMPRESSION: radiology reports across chest X-rays, cardiac imaging, brain tumors, and bone fractures.",
    problem:
      "Manual radiology reporting is bottlenecked by high scan volumes and inconsistent formatting across modalities (chest X-rays, cardiac MRI/CT, brain tumors, and bone fractures). Small generic VLMs hallucinate findings or fail strict clinical section compliance.",
    pipeline: [
      {
        step: "01",
        title: "Modality Triage & Preprocessing",
        detail: "Ingests chest X-rays, cardiac imaging, brain tumor scans, and bone fractures into normalized vision inputs.",
      },
      {
        step: "02",
        title: "Multi-Agent VLM Inference",
        detail: "Compares LoRA fine-tuned Qwen3.5-4B, MedGemma-1.5-4B-it, and Ministral-3-3B-Instruct-2512 via Unsloth 4-bit quantization.",
      },
      {
        step: "03",
        title: "Structured Report Enforcement",
        detail: "Regex validation guarantees strict FINDINGS: and IMPRESSION: clinical schema compliance before display.",
      },
      {
        step: "04",
        title: "Evaluation & Clinician UI",
        detail: "Benchmarked on 200 samples with BERTScore, ROUGE-L, METEOR, and latency telemetry inside a NiceGUI workspace.",
      },
    ],
    techStack: [
      "PyTorch",
      "Unsloth LoRA",
      "Qwen3.5-4B",
      "MedGemma-1.5-4B-it",
      "Ministral-3-3B-Instruct-2512",
      "BERTScore / ROUGE-L / METEOR",
      "NiceGUI",
      "WSL2 / Docker",
    ],
    metrics: [
      { label: "Eval Cohort", value: "200 samples" },
      { label: "Modalities", value: "4 clinical types" },
      { label: "Models Tuned", value: "3 VLMs (LoRA)" },
      { label: "Compliance", value: "Regex-enforced" },
    ],
    highlights: [
      "Fine-tuned three 3B–4B instruction/medical vision-language models on a single RTX 4060 using 4-bit Unsloth LoRA.",
      "Standardized side-by-side benchmarking across semantic quality (BERTScore, METEOR), lexical overlap (ROUGE-L), latency, and schema compliance.",
      "Built an interactive NiceGUI application for uploading scans, inspecting generated reports, and comparing model outputs.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "cyan",
  },
  {
    id: "voice-ivr-djezzy",
    title: "Intelligent Multilingual Voice IVR System",
    subtitle: "Djezzy Internship · Real-Time Streaming Voice Assistant",
    category: "NLP / Voice",
    featured: true,
    badge: "Industry Internship",
    tags: ["FastAPI WebSockets", "RAG", "ASR / TTS", "Darija"],
    summary:
      "Low-latency multilingual voice assistant supporting Arabic, Algerian Darija, French, and English with streaming VAD, ASR, RAG, and neural TTS.",
    problem:
      "Traditional telecom IVR trees force callers through rigid DTMF menus and fail on Algerian Darija code-switching across Arabic and French. Djezzy needed an AI-driven voice prototype handling natural spoken queries accurately and fast.",
    pipeline: [
      {
        step: "01",
        title: "Real-Time Audio Streaming & VAD",
        detail: "FastAPI WebSockets stream bidirectional audio gated by Silero VAD to cut silence and detect turn boundaries.",
      },
      {
        step: "02",
        title: "Multilingual ASR Transcription",
        detail: "Vosk and Faster-Whisper transcribe Arabic, Darija, French, and English speech with low latency.",
      },
      {
        step: "03",
        title: "Knowledge-Grounded RAG",
        detail: "LangChain + ChromaDB retrieve domain-specific telecom answers to curb hallucinations.",
      },
      {
        step: "04",
        title: "Multi-Engine Neural TTS",
        detail: "Synthesizes natural voice replies using Qwen3-TTS, Kokoro-82M, or Edge-TTS back over the socket.",
      },
    ],
    techStack: [
      "FastAPI",
      "WebSockets",
      "Silero VAD",
      "Vosk",
      "Faster-Whisper",
      "LangChain",
      "ChromaDB",
      "Qwen3-TTS",
      "Kokoro-82M",
      "Edge-TTS",
    ],
    metrics: [
      { label: "Languages", value: "AR / DZ / FR / EN" },
      { label: "Transport", value: "Live WebSockets" },
      { label: "TTS Engines", value: "3 backends" },
      { label: "Delivery", value: "On schedule" },
    ],
    highlights: [
      "Integrated Algerian Darija linguistic nuances across speech recognition and response generation for improved accessibility.",
      "Swappable TTS/ASR architecture supporting both offline/local inference (Kokoro-82M, Vosk, Faster-Whisper) and cloud fallback (Edge-TTS).",
      "Delivered the end-to-end working prototype during the 03/2026 – 05/2026 internship.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "indigo",
  },
  {
    id: "nasa-sdo-solar",
    title: "NASA SDO Solar Imagery & Flare Detection",
    subtitle: "Astrophysics CV · Multi-Wavelength Classification & Localization",
    category: "Computer Vision",
    featured: true,
    badge: ">99% Val Acc",
    tags: ["NASA SDO/AIA", "HMI", "OpenCV", "Deep Learning"],
    summary:
      "Multi-wavelength SDO/AIA & HMI dataset curation, automated color-band classifier exceeding 99% validation accuracy, and contour-based flare bounding boxes.",
    problem:
      "Solar Dynamics Observatory feeds span distinct ultraviolet AIA bands and HMI magnetograms that require precise channel identification before localized active-region and solar flare detection can run reliably.",
    pipeline: [
      {
        step: "01",
        title: "SDO/AIA & HMI Dataset Curation",
        detail: "Structured multi-wavelength solar imagery across AIA color-bands and HMI magnetic maps with clean train/val splits.",
      },
      {
        step: "02",
        title: "Color-Band Classification",
        detail: "Deep CNN classifier discriminates solar wavelength channels with >99% validation accuracy.",
      },
      {
        step: "03",
        title: "OpenCV Flare Localization",
        detail: "Adaptive thresholding and contour extraction isolate high-intensity solar flare regions into bounding boxes.",
      },
      {
        step: "04",
        title: "Verification & Overlay",
        detail: "Visualizes detected active regions with coordinates for downstream space-weather analysis.",
      },
    ],
    techStack: ["Python", "PyTorch", "OpenCV", "NumPy", "Matplotlib", "NASA SDO API"],
    metrics: [
      { label: "Val Accuracy", value: ">99%" },
      { label: "Sensors", value: "AIA & HMI" },
      { label: "Detection", value: "Contour BBox" },
      { label: "Pipeline", value: "End-to-end CV" },
    ],
    highlights: [
      "Curated a balanced multi-wavelength dataset from NASA SDO/AIA & HMI imagery.",
      "Exceeded 99% validation accuracy on spectral color-band classification.",
      "Built a fast, deterministic OpenCV contour extractor for solar flare bounding-box localization.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "cyan",
  },
  {
    id: "synthetic-data-gan",
    title: "Tabular Synthetic Data Generation (GAN & CNN)",
    subtitle: "Privacy-Preserving ML · Downstream Classifier Benchmarking",
    category: "Full-Stack / Data",
    badge: "Privacy ML",
    tags: ["PyTorch", "GAN", "CNN", "Privacy ML"],
    summary:
      "Privacy-preserving synthetic hotel booking data generator using GAN and CNN architectures with rigorous downstream classifier benchmarking.",
    problem:
      "Real-world hotel booking datasets contain sensitive customer signals that restrict open sharing and model experimentation, while naive resampling leaks edge cases.",
    pipeline: [
      {
        step: "01",
        title: "Tabular Encoding & Scaling",
        detail: "Preprocessed mixed categorical and continuous booking records using scikit-learn pipelines.",
      },
      {
        step: "02",
        title: "GAN & CNN Generators",
        detail: "Trained adversarial deep networks in PyTorch to synthesize realistic, privacy-preserving booking tables.",
      },
      {
        step: "03",
        title: "Distribution Fidelity Checks",
        detail: "Compared synthetic vs. real statistical distributions and feature correlations.",
      },
      {
        step: "04",
        title: "Downstream Utility Benchmark",
        detail: "Evaluated classifiers trained on synthetic data against real-data holdout sets.",
      },
    ],
    techStack: ["Python", "PyTorch", "CNN", "GAN", "scikit-learn", "Pandas", "Matplotlib"],
    metrics: [
      { label: "Evaluation", value: "Top-Rated" },
      { label: "Architectures", value: "GAN & CNN" },
      { label: "Domain", value: "Hotel Bookings" },
      { label: "Goal", value: "Privacy-safe ML" },
    ],
    highlights: [
      "Recognized for technical rigor, privacy preservation, and downstream benchmark depth.",
      "Benchmarked downstream ML utility to verify synthetic records preserve predictive structure.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "cyan",
  },
  {
    id: "mobile-analytics-suite",
    title: "Cross-Platform Mobile & Analytics Suite",
    subtitle: "Flutter · Real-Time CV · Recommenders · Enterprise BI",
    category: "Full-Stack / Data",
    tags: ["Flutter", "Dart", "OpenCV", "Power BI", "Tableau"],
    summary:
      "Flutter doctor appointment app localized in 4 languages (FR/AR/EN/Amazigh), TMDB movie recommender, and BI dashboards in IBM Cognos, Tableau, and Power BI.",
    problem:
      "Translating ML insights into usable products requires shipping across mobile interfaces, interactive web apps, and executive BI dashboards tailored to multilingual users.",
    pipeline: [
      {
        step: "01",
        title: "Flutter Mobile Frontend",
        detail: "Built a team patient appointment app in Flutter/Dart using Provider state management and 4-language l10n (French, Arabic, English, Amazigh).",
      },
      {
        step: "02",
        title: "Content-Based Recommender",
        detail: "Nearest Neighbors model on movie metadata paired with live TMDB API posters inside Streamlit.",
      },
      {
        step: "03",
        title: "BI & Analytics Dashboards",
        detail: "Designed KPI storytelling views across IBM Cognos, Tableau, and Power BI.",
      },
      {
        step: "04",
        title: "Real-Time CV Integration",
        detail: "Connected OpenCV live-capture pipelines including the 94%-accuracy facial expression detector.",
      },
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Provider",
      "l10n (4 langs)",
      "Streamlit",
      "TMDB API",
      "IBM Cognos",
      "Tableau",
      "Power BI",
    ],
    metrics: [
      { label: "Localization", value: "FR/AR/EN/TZ" },
      { label: "BI Platforms", value: "3 tools" },
      { label: "Recommender", value: "KNN + TMDB" },
      { label: "Mobile Stack", value: "Flutter/Dart" },
    ],
    highlights: [
      "Full multilingual Flutter localization including Amazigh script alongside Arabic, French, and English.",
      "End-to-end delivery spanning mobile apps, Streamlit ML demos, and enterprise BI tools.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "indigo",
  },
  {
    id: "facial-expression-cv",
    title: "Real-Time Facial Expression Detector",
    subtitle: "Computer Vision · Live Video Emotion Classification",
    category: "Computer Vision",
    badge: "94% Accuracy",
    tags: ["PyTorch", "Keras", "timm", "OpenCV"],
    summary:
      "Real-time emotion classifier running on live camera streams using PyTorch/Keras CNNs, pretrained timm backbones, and OpenCV capture.",
    problem:
      "Classifying subtle facial expressions in real time demands compact, accurate visual backbones capable of low-latency inference frame-by-frame.",
    pipeline: [
      {
        step: "01",
        title: "Live Frame Capture & Face Crop",
        detail: "OpenCV captures video frames and isolates face ROIs continuously.",
      },
      {
        step: "02",
        title: "Transfer Learning Backbones",
        detail: "Fine-tuned pretrained timm CNN backbones in PyTorch alongside TensorFlow/Keras baselines.",
      },
      {
        step: "03",
        title: "Real-Time Overlay",
        detail: "Renders live expression predictions and confidence scores at interactive frame rates.",
      },
    ],
    techStack: ["Python", "PyTorch", "TensorFlow / Keras", "timm", "OpenCV"],
    metrics: [
      { label: "Accuracy", value: "94%" },
      { label: "Mode", value: "Live Video" },
      { label: "Backbones", value: "timm CNNs" },
    ],
    highlights: [
      "Achieved 94% facial expression classification accuracy across benchmarked CNN backbones.",
      "Optimized frame preprocessing for responsive real-time webcam inference.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "cyan",
  },
  {
    id: "sentiment-hate-speech-nlp",
    title: "Sentiment Analysis & Hate Speech NLP Suite",
    subtitle: "NLP & Kaggle · Bronze Medal Generalized Dataset",
    category: "NLP / Voice",
    badge: "Kaggle Bronze",
    tags: ["NLP", "XGBoost", "FastAPI", "NLTK"],
    summary:
      "Dual NLP system: Kaggle Bronze Medal sentiment analysis dataset & Keras/XGBoost models (90–91% acc) plus FastAPI hate speech detector (89% acc).",
    problem:
      "Online reviews and social posts suffer from noisy phrasing and severe domain shift, causing single-source classifiers to generalize poorly across platforms.",
    pipeline: [
      {
        step: "01",
        title: "Dataset Curation & Cleaning",
        detail: "Merged and cleaned social media and movie review corpora with NLTK; released a larger generalized dataset on Kaggle.",
      },
      {
        step: "02",
        title: "Model Comparison",
        detail: "Benchmarked TensorFlow/Keras deep models against Random Forest, XGBoost, Naive Bayes, and SVM.",
      },
      {
        step: "03",
        title: "FastAPI Serving",
        detail: "Exposed hate speech, offensive, and neutral classification through a clean REST endpoint.",
      },
    ],
    techStack: ["Python", "TensorFlow / Keras", "XGBoost", "scikit-learn", "NLTK", "FastAPI"],
    metrics: [
      { label: "Sentiment Acc", value: "90–91%" },
      { label: "Hate Speech Acc", value: "89%" },
      { label: "Recognition", value: "Kaggle Bronze" },
    ],
    highlights: [
      "Published generalized sentiment training dataset earned a Kaggle Bronze Medal.",
      "Served hate speech moderation models via FastAPI with 89% classification accuracy.",
    ],
    repoUrl: "https://www.kaggle.com/abdelmalekeladjelet",
    accent: "indigo",
  },
  {
    id: "snake-rl-agent",
    title: "Autonomous Snake RL Agent",
    subtitle: "Reinforcement Learning · Q-Learning vs. SARSA",
    category: "Computer Vision",
    badge: "82% Q-Learning",
    tags: ["RL", "Gymnasium", "Q-Learning", "Pygame"],
    summary:
      "Custom Gymnasium Snake environment where autonomous agents learn optimal policies comparing off-policy Q-Learning against on-policy SARSA.",
    problem:
      "Designing reward shaping and compact state representations that enable stable tabular RL convergence without deep networks.",
    pipeline: [
      {
        step: "01",
        title: "Environment Design",
        detail: "Implemented a Gymnasium-compatible grid environment with Pygame visual rendering.",
      },
      {
        step: "02",
        title: "Policy Training",
        detail: "Trained and compared tabular Q-Learning and SARSA agents with epsilon-greedy exploration.",
      },
      {
        step: "03",
        title: "Benchmarking",
        detail: "Evaluated convergence stability and peak gameplay scores across episodes.",
      },
    ],
    techStack: ["Python", "Gymnasium", "Pygame", "Q-Learning", "SARSA", "NumPy"],
    metrics: [
      { label: "Performance", value: "82% Q-Learn" },
      { label: "Algorithms", value: "Q-Learn / SARSA" },
      { label: "Engine", value: "Gymnasium" },
    ],
    highlights: [
      "Q-Learning reached 82% benchmark performance, outperforming on-policy SARSA on reward efficiency.",
    ],
    repoUrl: "https://github.com/Eladjeletabdelmalek",
    accent: "cyan",
  },
];

export const ADDITIONAL_PROJECTS = [
  "Customer Churn Prediction",
  "Customer Service Chatbot",
  "Diabetes Analysis Dashboard",
  "Hotel Booking EDA",
  "Car Rental App",
  "Doctor Appointment App",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "djezzy",
    period: "03/2026 – 05/2026",
    role: "AI / ML Intern — Intelligent Voice IVR",
    company: "Djezzy",
    type: "Internship",
    location: "Algeria",
    summary:
      "Designed and shipped an AI-driven multilingual Interactive Voice Response (IVR) system using real-time STT, RAG, and TTS architectures.",
    highlights: [
      "Engineered streaming voice pipelines with FastAPI WebSockets, Silero VAD, Vosk/Faster-Whisper ASR, LangChain + ChromaDB RAG, and Qwen3-TTS / Kokoro-82M / Edge-TTS.",
      "Integrated Algerian Darija and Arabic linguistic nuances alongside French and English for improved caller accessibility.",
      "Delivered the complete end-to-end prototype on schedule.",
    ],
    stack: ["FastAPI", "WebSockets", "Faster-Whisper", "ChromaDB", "LangChain", "TTS / STT"],
  },
  {
    id: "itc-club",
    period: "2022 – Present",
    role: "AI Department Leader (2024–25) & Member",
    company: "ITC Club Blida",
    type: "Leadership",
    location: "Blida, Algeria",
    summary:
      "Directed the AI department at ITC Club, mentoring 30+ engineering students through structured deep learning courses and applied ML builds.",
    highlights: [
      "Led weekly hands-on workshops spanning PyTorch, neural architectures, computer vision, and model evaluation.",
      "Organized club-wide machine learning challenges and supported hackathon teams including ITC Hackwave (2nd Edition).",
      "Fostered peer code reviews and Kaggle competition participation among members.",
    ],
    stack: ["PyTorch", "Deep Learning", "Mentorship", "Hackathons", "Kaggle"],
  },
  {
    id: "cambridge-brainex",
    period: "2024 – Present",
    role: "Technical Member & Mobile Developer",
    company: "Cambridge Brainex",
    type: "Engineering",
    location: "Blida / International",
    summary:
      "Contributed to the development and optimization of machine learning pipelines and mobile product engineering.",
    highlights: [
      "Optimized end-to-end ML workflow components for reliability and deployment readiness.",
      "Represented the team at international tech events including the African Startup Conference.",
    ],
    stack: ["Python", "ML Pipelines", "Flutter", "Dart", "API Integration"],
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    name: "AI & ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "Unsloth LoRA",
      "LangChain",
      "ChromaDB",
      "Faster-Whisper",
      "Silero VAD",
      "Hugging Face",
      "OpenCV",
      "scikit-learn",
      "XGBoost",
      "timm",
      "Gymnasium",
      "RAG Pipelines",
      "Qwen / MedGemma",
    ],
  },
  {
    name: "Languages & Backend",
    items: [
      "Python",
      "FastAPI",
      "WebSockets",
      "Flutter",
      "Dart",
      "SQL",
      "Java",
      "C",
      "TypeScript",
      "Next.js",
      "Streamlit",
      "NiceGUI",
      "NLTK",
      "REST APIs",
    ],
  },
  {
    name: "Data, Cloud & Tools",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "Ollama",
      "Docker",
      "WSL2",
      "CUDA / RTX 4060",
      "Git / GitHub",
      "IBM Cognos",
      "Tableau",
      "Power BI",
      "Kaggle",
      "Linux",
      "Pygame",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford Online (Andrew Ng)",
    date: "10/2024",
    detail:
      "Foundational Coursera specialization covering linear/logistic regression, gradient descent, regularization, and ML workflow design.",
    credentialBadge: "Coursera Verified",
    verifyUrl: "https://coursera.org/verify/MO2SOULSOMIK",
    accent: "cyan",
  },
  {
    title: "Data Literacy Fundamentals",
    issuer: "DataCamp",
    date: "10/2025",
    detail:
      "Data-driven decision making, statistical literacy, analytical communication, and evaluating data quality across business contexts.",
    credentialBadge: "DataCamp Cert",
    verifyUrl: "https://www.datacamp.com/portfolio/eladjeletabdelmalek",
    accent: "indigo",
  },
  {
    title: "Python (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "09/2024",
    detail:
      "Timed algorithmic assessment verifying core Python data structures, OOP, string handling, and problem-solving fluency.",
    credentialBadge: "Skill Verified",
    accent: "cyan",
  },
  {
    title: "TCF Tout Public — French Proficiency",
    issuer: "France Éducation international",
    date: "Certified",
    detail:
      "Official French language proficiency certification scoring 455 (B2 level).",
    credentialBadge: "B2 · Score 455",
    accent: "indigo",
  },
];

export const KAGGLE_CERTIFICATIONS = [
  "Intro to Machine Learning",
  "Intermediate Machine Learning",
  "Feature Engineering",
  "Data Cleaning",
  "Data Visualization",
  "ML Explainability",
  "Intro to Deep Learning",
  "Computer Vision",
];
