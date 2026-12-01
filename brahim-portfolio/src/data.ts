// Only real information. Anything not verified stays marked as such.
export const me = {
  name: 'Brahim El Habchi', location: 'Morocco', education: 'YouCode',
  email: 'brahimelhabchi09@gmail.com',      // recipient for contact form messages
  github: 'https://github.com/brahimelhabchi09-lgtm',
  linkedin: '',   // add your LinkedIn URL
}

export const stack: Record<string, string[]> = {
  Frontend: ['React', 'Vue.js', 'Nuxt.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
  Backend: ['PHP', 'Laravel', 'Python', 'REST APIs'],
  Database: ['PostgreSQL', 'MySQL'],
  'AI & Data': ['Machine Learning', 'Deep Learning', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
  DevOps: ['Docker', 'Git', 'GitHub', 'Linux', 'Azure'],
}

export interface Repo { n: string; title: string; tag: string; summary: string; tech: string[]; features: string[]; results?: string[]; note?: string; verified: boolean; url: string }
export const repos: Repo[] = [
  {
    n: '01', title: 'Student Mental Health Risk Prediction', tag: 'Machine Learning', verified: true,
    url: 'https://github.com/brahimelhabchi09-lgtm/Pr-diction-du-risque-de-sant-mentale-chez-les-tudiants',
    summary: 'A student ML project: explore a dataset, prepare features, compare three models, tune the best two, then serve predictions with FastAPI and Streamlit. Airflow runs the same steps daily.',
    tech: ['Python', 'Pandas', 'scikit-learn', 'FastAPI', 'Streamlit', 'Airflow', 'Docker', 'Jupyter'],
    features: ['Compares Logistic Regression, Random Forest and Histogram Gradient Boosting with 5-fold CV', 'Tunes the top two with GridSearchCV', 'FastAPI prediction endpoint and a Streamlit survey form', 'Daily Airflow pipeline: prepare, preprocess, train, evaluate', 'Docker Compose setup'],
    results: ['Test accuracy 75.50%', 'Macro F1 0.7541', 'ROC-AUC (OVR) 0.9139'],
    note: 'Educational use only. The dataset is synthetic and predictions are not diagnoses.',
  },
  {
    n: '02', title: 'Brain Tumor Diagnosis', tag: 'AI / Diagnostic research', verified: true,
    url: 'https://github.com/brahimelhabchi09-lgtm/Diagnostic-des-tumeurs',
    summary: 'MRI brain scan classification (glioma, meningioma, pituitary, no tumor) with TensorFlow/Keras. The README documents the data preparation pipeline.',
    tech: ['Python 3.11', 'TensorFlow / Keras', 'Docker Compose', 'uv', 'unittest'],
    features: ['Loads and validates images, and logs corrupted files to a CSV report', 'Explores class balance with count plots and sample grids', 'Stratified 70% / 15% / 15% train, validation and test split (random_state 42)', 'Keeps all images of the same patient in one split when patient IDs exist', 'Runs as a batch pipeline in Docker Compose, with unit tests'],
    note: 'No model results are listed in the README yet.',
  },
  { n: '03', title: 'BrainScan AI', tag: 'AI / Computer vision', verified: false, url: 'https://github.com/brahimelhabchi09-lgtm/BrainScan_AI', summary: 'BrainScan AI Project.', tech: [], features: [] },
  { n: '04', title: 'Customer Churn Analysis', tag: 'Data science / ML', verified: false, url: 'https://github.com/brahimelhabchi09-lgtm/Analyse-Segmentation-et-Pr-diction-du-Churn-Client', summary: 'Customer churn analysis, segmentation and prediction.', tech: [], features: [] },
]
