# CareerLaunch — Graduate Copilot

A responsive resume-to-job advisor for students and early-career applicants. It uses Gemini to return structured feedback, with an evidence-based scoring rubric and prompt version graduate-v1.

## Run locally

Requires Node.js 20 or newer. From this folder run `npm test`, then set the GEMINI_API_KEY environment variable in your terminal and run `npm start`. Open http://localhost:3000. The optional GEMINI_MODEL variable defaults to gemini-2.5-flash. Obtain your own key from https://aistudio.google.com/ .

## Deploy

Create a GitHub repository containing the contents of this folder. Import it into Vercel as an Other project, with the public directory as the static output. Add GEMINI_API_KEY in the project environment variables and deploy. The api/analyze.mjs function handles Gemini requests. Set the function duration in Vercel if your plan requires it. Test the deployed URL with a sample and verify an actual Gemini response before submitting.

## Evaluation

The five built-in examples are fictional practice cases. Preview sample shows prewritten illustrative feedback, not live model output. Analyze with Gemini sends the selected text to Google. The automated tests use a simulated provider response. Live evaluation requires a configured key.

For each case, record the actual score, whether missing keywords are supported by the job and resume, and whether suggestions are actionable. Compare against these expectations:

| Case | Expected observation |
| --- | --- |
| Data analyst | Strong Python and SQL evidence |
| Frontend | React and testing not demonstrated |
| ML | Limited evidence beyond introductory Python |
| Business analyst | Transferable Excel and communication skills |
| UX research | Interviews supported, usability testing not shown |

Capture screenshots of actual results after running Gemini. If feedback invents experience or misses evidence, revise the prompt version and rerun the cases.

## Submission notes

Prompt style: graduate career advisor with role, task, JSON format, rules and a worked example. CareerLaunch compares a resume with a job description and suggests practical improvements.

AI assistance: ChatGPT helped build the interface, integration, prompt and automated tests.

Scores are approximate guidance and do not represent an employer's ATS score.
