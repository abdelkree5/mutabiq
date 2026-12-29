# Checks

Same CV, three postings, run against the deployed endpoint on 29 Dec 2026.

**CV used** (a real one, trimmed): CS graduate 2025, one year of Python work, a RAG system over the
Egyptian constitution with BM25 and Gemini, a FastAPI service, Git and Docker from the graduation
project, Python/SQL/pandas/FastAPI/Git/HTML/CSS/JavaScript, English "good".

| posting | score | missing | verdict (model's own words, trimmed) |
|---|---|---|---|
| Data entry: Excel, typing speed, two years of data entry | **15** | 3 | «التوافق ضعيف جداً نظراً لأن الوظيفة تتطلب إدخال بيانات وخبرة سنتين بينما السيرة…» |
| Junior AI engineer: RAG, FastAPI, SQL, Docker, Kubernetes, very good English, 1–2 years | **70** | 4 (Kubernetes, writing tests, LLM as a general concept, very good English) | «توافق جيد مع وجود نقص في بعض المتطلبات المتقدمة…» |
| AI engineer: RAG, FastAPI, Python, SQL, Git, one year | **90** | 1 | «توافق عالٍ جداً مع وجود تغطية كاملة للمتطلبات الأساسية والتقنية…» |

What this shows: the score separates the three cases in the order a person would rank them, and the
missing list names the real gaps rather than padding. The middle case is the interesting one, because
it kept Kubernetes and "very good English" as missing while the CV only says English is good.

What it does not show: this is three cases, not a benchmark. The score is a model judgement, so a rerun
can move it a few points, and a paraphrase could still slip through as "evidence".
