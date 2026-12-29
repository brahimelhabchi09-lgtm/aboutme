# Student Mental Health Risk Prediction — public demo

One-file Streamlit demo for the Mindlight Isle project. It loads the saved
pipeline `models/best_pipeline.joblib` directly, so it needs no API, no
database and no training data. The model file is the original one from the
project repository (Logistic Regression, test accuracy 75.50%, macro F1 0.7541).

> Educational demo only. The data is synthetic. Predictions are not diagnoses.

## Run locally

```bash
cd demo/mental-health
python -m venv .venv
.venv/Scripts/activate        # Windows, or: source .venv/bin/activate
pip install -r requirements.txt
streamlit run app.py
```

Open http://localhost:8501.

## Host it on Streamlit Community Cloud (free)

1. Put this folder in a public GitHub repository. The portfolio folder is not a
   git repository, so this needs a new or existing repo, for example a fork of
   `Pr-diction-du-risque-de-sant-mentale-chez-les-tudiants` with a `demo/` folder.
2. Go to https://share.streamlit.io, sign in with GitHub, choose **Create app**.
3. Repository: the repo from step 1. Branch: `main`.
   Main file path: `demo/mental-health/app.py` (or `app.py` if this folder is
   the repo root).
4. Python version: 3.12 (Advanced settings).
5. Deploy, then copy the public URL (ends in `.streamlit.app`).

## Host it on Hugging Face Spaces (free, alternative)

1. Create a Space at https://huggingface.co/new-space with SDK **Streamlit**.
2. Upload the files of this folder to the Space (`app.py`, `requirements.txt`,
   `runtime.txt`, `models/`, `.streamlit/`).
3. Copy the Space URL (ends in `.hf.space`).

## After hosting

Set `demo` on the Mindlight Isle project in `lib/data.ts` to the public URL.
The Islands section then shows a live demo button automatically.
