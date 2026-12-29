"""Student Mental Health Risk Prediction — public demo.

Standalone Streamlit app. It loads the saved scikit-learn pipeline
(models/best_pipeline.joblib) directly, so the demo runs as one service
with no separate API. The pipeline includes the preprocessing steps.
"""

from pathlib import Path

import joblib
import pandas as pd
import streamlit as st

MODEL_PATH = Path(__file__).parent / "models" / "best_pipeline.joblib"

DISCLAIMER = (
    "Educational demo only. The data is synthetic and class scores are not "
    "calibrated medical probabilities. A prediction is not a diagnosis or a "
    "screening result, and must never be used to judge, select or discipline a student."
)

RESULT_STYLE = {
    "Low": ("#1f7a4d", "Low risk"),
    "Medium": ("#a86b00", "Medium risk"),
    "High": ("#a52a2a", "High risk"),
}


@st.cache_resource
def load_model(path: str = str(MODEL_PATH)):
    return joblib.load(path)


def predict(model, values: dict) -> str:
    """Run one survey row through the saved pipeline."""
    row = pd.DataFrame([values], columns=model.feature_names_in_)
    return str(model.predict(row)[0])


def main() -> None:
    st.set_page_config(
        page_title="Student Mental Health Risk Prediction",
        page_icon="🧭",
        layout="centered",
    )

    model = load_model()

    st.title("Student Mental Health Risk Prediction")
    st.caption(
        "Enter survey answers and press Predict. The model compares three "
        "classes: Low, Medium and High."
    )
    st.warning(DISCLAIMER, icon="⚠️")

    with st.form("survey"):
        about, daily, wellbeing = st.columns(3)

        with about:
            st.markdown("**About you**")
            age = st.number_input("Age", 17, 30, 21)
            year = st.number_input("Year of study", 1, 5, 3)
            gender = st.selectbox("Gender", ["Female", "Male", "Non-binary"])
            gpa = st.number_input("GPA", 0.0, 4.0, 3.0, step=0.1)

        with daily:
            st.markdown("**Daily life**")
            sleep = st.number_input("Sleep (hours per night)", 0.0, 24.0, 7.0, step=0.5)
            study = st.number_input("Study (hours per week)", 0.0, 168.0, 20.0, step=1.0)
            social = st.number_input("Social media (hours per day)", 0.0, 24.0, 4.0, step=0.5)
            screen = st.number_input("Screen time (hours per day)", 0.0, 24.0, 7.0, step=0.5)
            attendance = st.number_input("Attendance (%)", 0.0, 100.0, 90.0, step=1.0)

        with wellbeing:
            st.markdown("**Wellbeing**")
            financial = st.number_input("Financial stress (1 to 10)", 1.0, 10.0, 5.0, step=0.5)
            family = st.number_input("Family support (1 to 10)", 1.0, 10.0, 7.0, step=0.5)
            activity = st.selectbox("Physical activity", ["Low", "Moderate", "High"])
            job = st.selectbox("Part-time job", ["No", "Yes"])
            diet = st.selectbox("Diet quality", ["Poor", "Average", "Good"])
            history = st.selectbox("Previous mental health history", ["No", "Yes"])

        submitted = st.form_submit_button("Predict", type="primary", use_container_width=True)

    if submitted:
        values = {
            "Age": age,
            "Year_of_Study": year,
            "Sleep_Hours": sleep,
            "Study_Hours_Per_Week": study,
            "GPA": gpa,
            "Social_Media_Hours": social,
            "Screen_Time_Hours": screen,
            "Financial_Stress": financial,
            "Family_Support": family,
            "Attendance_Rate": attendance,
            "Gender": gender,
            "Physical_Activity": activity,
            "Part_Time_Job": job,
            "Diet_Quality": diet,
            "Previous_Mental_Health_History": history,
        }
        label = predict(model, values)
        color, text = RESULT_STYLE.get(label, ("#1f6f8b", label))
        st.markdown(
            f"<div style='margin-top:1rem;padding:1rem 1.25rem;border-radius:0.6rem;"
            f"border:1px solid {color};background:{color}1a'>"
            f"<div style='font-size:0.8rem;letter-spacing:0.12em;text-transform:uppercase;opacity:0.8'>"
            f"Predicted class</div>"
            f"<div style='font-size:1.9rem;font-weight:700;color:{color}'>{text}</div>"
            f"</div>",
            unsafe_allow_html=True,
        )
        st.caption(
            "Model: Logistic Regression, trained on 1,600 synthetic survey rows. "
            "Test set accuracy 75.50%, macro F1 0.7541."
        )

    st.divider()
    st.caption(
        "Code and full analysis: "
        "[GitHub repository](https://github.com/brahimelhabchi09-lgtm/Pr-diction-du-risque-de-sant-mentale-chez-les-tudiants)"
    )


if __name__ == "__main__":
    main()
