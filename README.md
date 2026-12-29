# مطابق (Mutabiq) — an honest CV-to-posting matcher

Paste a CV and a job posting, get a match score, the requirements you actually cover with the exact
line from your CV that proves it, what you are missing, and three CV bullets you can use as they are.

The rule the whole project is built around: **the model may not invent experience.** Every matched
requirement carries a literal quote from the CV, and anything the CV does not say is listed as missing.

**Live:** https://abdelkree5.github.io/mutabiq/

## How it works

```
CV + posting  ->  Gemini 2.5 Flash (JSON mode)  ->  {score, verdict, matched[], missing[], bullets[]}
                       ^
                       strict prompt: quote only from the CV, list the rest as missing
```

- The model extracts requirements from the posting as things a person must be able to do, not as
  keyword matches: "خبرة سنة إلى سنتين" and "إجادة Python" become separate requirements.
- For each requirement it must return an evidence string, and that string has to come from the CV.
- The score is the model's judgement of coverage, and the verdict line says what drives it.
- The bullets rewrite what the CV already says in the posting's language. They add no new claims.
- The page is static; the model call goes through a small Apps Script endpoint
  (`service/fit.gs`, `?fit=1&cv=...&job=...`) that holds the key server-side.

## Checks I ran

See `checks.md` for the full runs behind these scores.

| case | posting asks for | score |
|---|---|---|
| junior AI engineer, real overlap | RAG, FastAPI, SQL, Docker, Kubernetes, good English | 70 |
| same CV, data entry posting | Excel, typing speed, data entry experience | see checks.md |
| same CV, no-kubernetes AI posting | RAG, FastAPI, Python, SQL | see checks.md |

## Files

- `web/` — the page (static, Arabic RTL)
- `service/fit.gs` — the endpoint's fit handler, deployed as a second deployment of the sanad script
- `checks.md` — the runs behind the table

## Honest limits

- The score is a model judgement, not a measurement. Two runs on the same input can differ by a few points.
- Evidence quoting is enforced by the prompt, not by a verifier, so a bad run can still slip a paraphrase through.
- Arabic CVs with heavy formatting (tables, columns) lose structure when pasted as text.
