# Combining HealthInsureAI with the fraud-detection notebook

_Planning notes — not yet decided or implemented._

## Context

Two separate things exist right now:

1. **HealthInsureAI** (this repo) — the React + TypeScript + Vite app, deployed as a static
   site on GitHub Pages. It models **underwriting risk** (`riskCategory`: High/Low) and premium
   forecasting from patient vitals (BMI, HbA1c, blood pressure, smoker status, etc.). Its
   "AutoML Lab" page does **not** train real models — it sends a text summary of the dataset to
   the Gemini API and asks it to *narrate* a plausible comparison of 8 algorithms as generated
   text/JSON.
2. **A pasted Gradio/scikit-learn notebook** — a Python Colab-style script for **insurance fraud
   detection** (`Fraud_Reported`: 0/1) on claim-incident data (`Incident_Type`, `Claim_Amount`,
   `Police_Report`, `Witnesses`, etc.). It actually trains 6–7 real scikit-learn models with real
   `GridSearchCV` hyperparameter tuning, and renders a Gradio UI with matplotlib charts.

**They are unrelated builds** — different stack, different target variable, different data, and
(crucially) one does real ML training and the other doesn't.

## Can they be combined?

Yes, but not by dropping the Python script into this repo as-is — GitHub Pages is a static site
with no server, so it can't execute Python/scikit-learn. Three realistic paths:

| Option | What it means | Tradeoff |
|---|---|---|
| **1. Add a small backend** | Host the sklearn pipeline on a Python-capable service (Render, Railway, a Vercel Python function) and have AutoML Lab call it instead of asking Gemini to narrate results | Real trained-model accuracy numbers, at the cost of adding server infrastructure to what's currently a fully static app |
| **2. Reimplement client-side in TypeScript** | Port simplified versions of the algorithms (logistic regression, decision tree, KNN) to run in-browser, keeping the app 100% static | No new infra, but loses SVM/GridSearchCV-quality tuning and is real engineering work, not a port |
| **3. Keep them separate, cross-link** | Leave the Gradio app as its own tool (e.g. a Hugging Face Space or Colab link) and add a card/link from HealthInsureAI, the same way it already links out to the Healthcare Intelligence MY sister project | Zero engineering risk, but doesn't actually merge the two |

## Open question (needs a decision)

Fraud detection (claims/incidents) and underwriting risk (patient vitals) are different problems
with different data. "Combining" also means deciding:

- Does fraud detection become a **new page/feature** alongside the existing Risk Predictor (two
  separate tools, two separate datasets)?
- Or does it **replace how AutoML Lab currently works** — i.e. AutoML Lab keeps analyzing the
  existing health/risk dataset, but with real trained models instead of Gemini narration (option 1
  or 2 above), and fraud detection stays a separate concern entirely?

## Recommendation

Lean toward **Option 1 (small backend) if real trained-model numbers matter**, or **Option 3
(cross-link) if the goal is just to make both available without a big engineering lift**. Option 2
(client-side reimplementation) is the most "stays fully static" path but the highest effort for the
least modeling power.

## Next steps

- [ ] Decide: new fraud-detection page vs. replacing AutoML Lab's narration vs. just linking out
- [ ] If a backend is wanted: pick a host (Render / Railway / Vercel Python function) and scope
      what the API returns
- [ ] If client-side: pick which 2–3 algorithms are worth porting to TypeScript
- [ ] If cross-link only: decide where the Gradio app itself gets hosted long-term (it currently
      only runs via `demo.launch(share=True)`, which is a temporary link)
