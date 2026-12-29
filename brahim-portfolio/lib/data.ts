// Only real information. Every value below comes from the existing portfolio
// repository (aboutme/brahim-portfolio) or the public GitHub profile.

export const captain = {
  name: "Brahim El Habchi",
  firstName: "Brahim",
  lastName: "El Habchi",
  role: "Full Stack Developer",
  specialty: "AI & Machine Learning Enthusiast",
  location: "Morocco",
  education: "YouCode",
  email: "brahimelhabchi09@gmail.com",
  github: "https://github.com/brahimelhabchi09-lgtm",
  githubHandle: "@brahimelhabchi09-lgtm",
  // No LinkedIn URL exists in the repository yet. Add it here and every
  // LinkedIn link on the site will appear automatically.
  linkedin: "",
  site: "https://brahimelhabchi.vercel.app",
  focus: "Full Stack, AI & ML",
} as const;

export const bio =
  "I'm Brahim, a full stack developer from Morocco, trained at YouCode. I build web applications with React and Laravel, and I explore AI and machine learning with Python.";

export const stack: Record<string, string[]> = {
  Frontend: ["React", "Vue.js", "Nuxt.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  Backend: ["PHP", "Laravel", "Python", "REST APIs"],
  Database: ["PostgreSQL", "MySQL"],
  "AI & Data": [
    "Machine Learning",
    "Deep Learning",
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
  ],
  DevOps: ["Docker", "Git", "GitHub", "Linux", "Azure"],
};

export type PowerIconKey =
  | "python"
  | "laravel"
  | "vue"
  | "react"
  | "pytorch"
  | "tensorflow"
  | "docker"
  | "ml";

export type Power = {
  id: string;
  /** Fruit name (original, written for this portfolio). */
  fruit: string;
  /** The role the skill plays for Brahim. */
  epithet: string;
  /** Flavour only: Paramecia, Zoan or Logia. */
  type: "Paramecia" | "Zoan" | "Logia";
  skill: string;
  color: string;
  icon: PowerIconKey;
  short: string;
  description: string;
  abilities: string[];
  model: string;
};

export const powers: Power[] = [
  {
    id: "python",
    fruit: "Script Script Fruit",
    epithet: "Intelligence Fruit",
    type: "Paramecia",
    skill: "Python",
    color: "#ffd43b",
    icon: "python",
    short: "Turns raw data into working systems.",
    description:
      "Python is the fruit Brahim bites first on every data voyage. He cleans datasets with Pandas, trains and tunes models with scikit-learn, and serves predictions through FastAPI and Streamlit. Airflow keeps the pipeline running every day.",
    abilities: [
      "Pandas data preparation",
      "scikit-learn model training",
      "FastAPI prediction endpoint",
      "Streamlit survey form",
      "Daily Airflow pipeline",
    ],
    model: "Pandas · scikit-learn · FastAPI · Streamlit · Airflow",
  },
  {
    id: "laravel",
    fruit: "Forge Forge Fruit",
    epithet: "Backend Mastery",
    type: "Zoan",
    skill: "Laravel",
    color: "#ff4b3a",
    icon: "laravel",
    short: "Forges servers, APIs and solid foundations.",
    description:
      "Laravel is his forge for web applications. He builds web apps with PHP and Laravel, connects them through REST APIs, and stores data in PostgreSQL or MySQL behind React interfaces.",
    abilities: [
      "PHP & Laravel web applications",
      "REST API design",
      "PostgreSQL & MySQL",
      "React front ends",
    ],
    model: "PHP · Laravel · REST APIs · PostgreSQL · MySQL",
  },
  {
    id: "vue",
    fruit: "Prism Prism Fruit",
    epithet: "Interface Mastery",
    type: "Paramecia",
    skill: "Vue.js",
    color: "#42b883",
    icon: "vue",
    short: "Splits a screen into living, reactive pieces.",
    description:
      "Vue.js lets him shape reactive interfaces from small parts. He also works with Nuxt.js for larger Vue projects and uses Tailwind CSS to style them.",
    abilities: [
      "Vue.js components",
      "Nuxt.js applications",
      "Reactive state",
      "Tailwind CSS layouts",
    ],
    model: "Vue.js · Nuxt.js · Tailwind CSS",
  },
  {
    id: "react",
    fruit: "Spark Spark Fruit",
    epithet: "Component Mastery",
    type: "Paramecia",
    skill: "React",
    color: "#61dafb",
    icon: "react",
    short: "Sparks an interface into reusable components.",
    description:
      "React is his tool for building interactive web applications. He pairs it with TypeScript and Tailwind CSS to turn an idea into a fast, reusable interface.",
    abilities: [
      "React components",
      "TypeScript",
      "Reusable UI",
      "Tailwind CSS",
    ],
    model: "React · TypeScript · Tailwind CSS",
  },
  {
    id: "pytorch",
    fruit: "Torch Torch Fruit",
    epithet: "Deep Learning Power",
    type: "Logia",
    skill: "PyTorch",
    color: "#ff6a3d",
    icon: "pytorch",
    short: "Carries the flame of deep learning.",
    description:
      "PyTorch is one of the deep learning frameworks in his AI stack. He uses it for neural networks, tensors and training experiments alongside TensorFlow.",
    abilities: [
      "Neural networks",
      "Tensors & autograd",
      "Training loops",
      "Deep learning experiments",
    ],
    model: "PyTorch · Deep Learning",
  },
  {
    id: "tensorflow",
    fruit: "Neuron Neuron Fruit",
    epithet: "Neural Intelligence",
    type: "Logia",
    skill: "TensorFlow",
    color: "#ff9a1f",
    icon: "tensorflow",
    short: "Wakes a thousand neurons with one import.",
    description:
      "With TensorFlow and Keras he built an MRI brain scan classification project (glioma, meningioma, pituitary, no tumor) and documented its full data preparation pipeline.",
    abilities: [
      "TensorFlow / Keras",
      "Medical image classification",
      "Stratified train / val / test splits",
      "Batch pipeline with Docker Compose",
    ],
    model: "TensorFlow · Keras · Docker Compose",
  },
  {
    id: "docker",
    fruit: "Box Box Fruit",
    epithet: "Deployment Ability",
    type: "Paramecia",
    skill: "Docker",
    color: "#38a3ff",
    icon: "docker",
    short: "Packs a whole ship into a portable box.",
    description:
      "Docker ships his work as repeatable containers. He used Docker Compose in both the Student Mental Health Risk Prediction project and the Brain Tumor Diagnosis pipeline. His wider stack also includes Linux and Azure.",
    abilities: [
      "Docker Compose",
      "Reproducible pipelines",
      "Containerised services",
      "Linux & Azure",
    ],
    model: "Docker · Docker Compose · Linux · Azure",
  },
  {
    id: "machine-learning",
    fruit: "Oracle Oracle Fruit",
    epithet: "Prediction Haki",
    type: "Logia",
    skill: "Machine Learning",
    color: "#b388ff",
    icon: "ml",
    short: "Sees the pattern before the tide turns.",
    description:
      "Machine learning is his Observation Haki. In his Student Mental Health Risk Prediction project he compared Logistic Regression, Random Forest and Histogram Gradient Boosting with 5-fold cross-validation, tuned the top two, and recorded 75.50% test accuracy, 0.7541 macro F1 and 0.9139 ROC-AUC.",
    abilities: [
      "Model comparison",
      "5-fold cross-validation",
      "GridSearchCV tuning",
      "Classification metrics",
      "Exploratory data analysis",
    ],
    model: "scikit-learn · NumPy · Pandas · Deep Learning",
  },
];

export type IslandProject = {
  n: string;
  slug: string;
  island: string;
  title: string;
  tag: string;
  summary: string;
  tech: string[];
  features: string[];
  results?: string[];
  note?: string;
  url: string;
  /** No live demo is published for any of these repositories. */
  demo?: string;
  art: string;
  accent: string;
  /** Real screenshot or chart from the project, shown in the island log sheet. */
  visual?: {
    src: string;
    alt: string;
    caption: string;
  };
};

export const projects: IslandProject[] = [
  {
    n: "01",
    slug: "mindlight-isle",
    island: "Mindlight Isle",
    title: "Student Mental Health Risk Prediction",
    tag: "Machine Learning",
    url: "https://github.com/brahimelhabchi09-lgtm/Pr-diction-du-risque-de-sant-mentale-chez-les-tudiants",
    summary:
      "A student ML project: explore a dataset, prepare features, compare three models, tune the best two, then serve predictions with FastAPI and Streamlit. Airflow runs the same steps daily.",
    tech: ["Python", "Pandas", "scikit-learn", "FastAPI", "Streamlit", "Airflow", "Docker", "Jupyter"],
    features: [
      "Compares Logistic Regression, Random Forest and Histogram Gradient Boosting with 5-fold CV",
      "Tunes the top two with GridSearchCV",
      "FastAPI prediction endpoint and a Streamlit survey form",
      "Daily Airflow pipeline: prepare, preprocess, train, evaluate",
      "Docker Compose setup",
    ],
    results: ["Test accuracy 75.50%", "Macro F1 0.7541", "ROC-AUC (OVR) 0.9139"],
    note: "Educational use only. The dataset is synthetic and predictions are not diagnoses.",
    art: "/islands/mindlight-isle.webp",
    accent: "#ffcf5c",
    visual: {
      src: "/projects/mindlight-prediction.webp",
      alt: "Screenshot of the project's Streamlit example prediction page: survey inputs above a bar chart of Low, Medium and High risk scores, with Low predicted.",
      caption: "Streamlit app screenshot from the repository: one example student record scored Low, with the three class scores below it.",
    },
  },
  {
    n: "02",
    slug: "cerebra-peak",
    island: "Cerebra Peak",
    title: "Brain Tumor Diagnosis",
    tag: "AI / Diagnostic research",
    url: "https://github.com/brahimelhabchi09-lgtm/Diagnostic-des-tumeurs",
    summary:
      "MRI brain scan classification (glioma, meningioma, pituitary, no tumor) with TensorFlow/Keras. The README documents the data preparation pipeline.",
    tech: ["Python 3.11", "TensorFlow / Keras", "Docker Compose", "uv", "unittest"],
    features: [
      "Loads and validates images, and logs corrupted files to a CSV report",
      "Explores class balance with count plots and sample grids",
      "Stratified 70% / 15% / 15% train, validation and test split (random_state 42)",
      "Keeps all images of the same patient in one split when patient IDs exist",
      "Runs as a batch pipeline in Docker Compose, with unit tests",
    ],
    note: "No model results are listed in the README yet.",
    art: "/islands/cerebra-peak.webp",
    accent: "#d29cf5",
    visual: {
      src: "/projects/cerebra-class-balance.webp",
      alt: "Bar chart of MRI images per class: glioma 1,621, meningioma 1,645, no tumor 2,000, pituitary 1,757.",
      caption: "Class balance chart from the project's reports folder: 7,023 images across the four classes.",
    },
  },
  {
    n: "03",
    slug: "visionshore",
    island: "Visionshore",
    title: "BrainScan AI",
    tag: "AI / Computer vision",
    url: "https://github.com/brahimelhabchi09-lgtm/BrainScan_AI",
    summary:
      "A research prototype that sorts brain MRI scans into four classes (glioma, meningioma, pituitary tumor, no tumor). It audits the image folders, trains a custom CNN and MobileNetV2, then serves predictions in Streamlit.",
    tech: ["Python 3.11", "TensorFlow 2.16 / Keras", "MobileNetV2", "NumPy", "Streamlit", "Docker Compose", "pytest"],
    features: [
      "Works on 7,023 readable JPEGs in four folders; class names come from the folder names",
      "Audit script uses SHA-256 and perceptual hashes to find exact and near duplicates",
      "Keeps the official Te images in test and removes 948 duplicate Tr copies from training to prevent leakage",
      "Trains a baseline CNN and MobileNetV2, frozen or fine-tuned, and selects the model on validation only",
      "Reports accuracy, precision, recall, F1, specificity, ROC-AUC and a confusion matrix",
      "CLI prediction, a Streamlit app, pytest tests and a Docker Compose setup",
    ],
    results: ["Test accuracy 79.7%", "Macro F1 78.1%", "ROC-AUC (OVR) 95.1%"],
    note: "Research prototype only, not a medical device. It must not guide diagnosis or treatment. No patient IDs exist, so patient independence is not guaranteed.",
    art: "/islands/visionshore.webp",
    accent: "#38e0ff",
    visual: {
      src: "/projects/visionshore-confusion-matrix.webp",
      alt: "Test-set confusion matrix for glioma, meningioma, no tumor and pituitary: 205, 166, 376 and 298 correct predictions out of 300, 306, 405 and 300 scans.",
      caption: "Test-set confusion matrix from the project's reports folder: the selected MobileNetV2 model reaches 79.7% accuracy.",
    },
  },
  {
    n: "04",
    slug: "tidechart-atoll",
    island: "Tidechart Atoll",
    title: "Customer Churn Analysis",
    tag: "Data science / ML",
    url: "https://github.com/brahimelhabchi09-lgtm/Analyse-Segmentation-et-Pr-diction-du-Churn-Client",
    summary:
      "A customer segmentation and churn prediction project packaged as a Docker stack: a Streamlit app, an MLflow tracking server and a PostgreSQL database that stores the MLflow data.",
    tech: ["Python", "Streamlit", "MLflow", "PostgreSQL", "Docker Compose"],
    features: [
      "Streamlit app served at port 8501",
      "MLflow tracking server at port 5000 with a PostgreSQL backend store",
      "Docker Compose starts the app, MLflow and the database together",
      "Reads data/raw/telecom_churn.csv, with churn as the target column",
    ],
    note: "The README describes the Docker infrastructure only. No model results are listed yet.",
    art: "/islands/tidechart-atoll.webp",
    accent: "#ffb020",
    visual: {
      src: "/projects/tidechart-churn-rate.webp",
      alt: "Bar chart of churn rate by contract type: month-to-month 42.7%, one year 11.3%, two year 2.8%, with the overall churn rate of 26.5% marked.",
      caption: "Churn rate by contract type, computed from the project dataset (telecom_churn.csv, 7,043 customers).",
    },
  },
];

export type VoyageChapter = {
  n: string;
  kind: string;
  title: string;
  body: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
};

// Only verified education and work facts. No company or job title is invented.
export const voyage: VoyageChapter[] = [
  {
    n: "01",
    kind: "Education",
    title: "YouCode",
    body: "Brahim trained at YouCode, a peer-learning school for developers in Morocco. That is where the voyage began.",
    tags: ["YouCode", "Morocco", "Peer learning"],
  },
  {
    n: "02",
    kind: "Full Stack Craft",
    title: "React & Laravel",
    body: "He builds web applications with React on the front end and Laravel on the back end, with PostgreSQL and MySQL holding the cargo.",
    tags: ["React", "Laravel", "REST APIs", "PostgreSQL", "MySQL"],
  },
  {
    n: "03",
    kind: "AI & Machine Learning",
    title: "The AI Sea",
    body: "He explores AI and machine learning with Python, from data preparation with Pandas to models in scikit-learn, TensorFlow and PyTorch.",
    tags: ["Python", "Pandas", "scikit-learn", "TensorFlow", "PyTorch"],
  },
  {
    n: "04",
    kind: "Open Source",
    title: "The Log Book",
    body: "Projects are shared in public on GitHub, from student mental health risk prediction to MRI brain tumor diagnosis. Docker, Git and Linux keep the ship in order.",
    tags: ["GitHub", "Docker", "Git", "Linux", "Azure"],
    link: captain.github,
    linkLabel: "Visit GitHub",
  },
  {
    n: "05",
    kind: "Next Adventure",
    title: "Your Island",
    body: "The log is still open. Bring a project, a role or an idea, and let's build something intelligent together.",
    tags: ["Full Stack", "AI & ML", "Open to talk"],
    link: `mailto:${captain.email}`,
    linkLabel: "Send a message",
  },
];
