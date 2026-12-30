# Exiplus

A Higher Maths revision website for Scottish pupils, built around where the marks have come up in five years of SQA papers.

**Live site: [exiplus.co.uk](https://exiplus.co.uk)**

![Exiplus](og.png)

## What it does

- **Practice in 18 topics.** Exam-style questions with new numbers each time, checked as you type and marked line by line.
- **A daily plan.** It compares what each topic is worth in the exam with how you're doing on it, then suggests what to work on next.
- **An AI tutor.** It explains the line you're stuck on and can mark a photo of your working. It uses Claude, made by Anthropic.
- **Mock papers, timed tests and a predicted grade.**
- **Study guides**, a formula sheet and a breakdown of what comes up in the exam.
- **Classes for teachers.**
- **Works as an app.** It can be installed on a phone.

## How it's built

| Part | Used for |
| --- | --- |
| HTML, CSS and JavaScript | The whole front end, with no framework |
| Supabase | Accounts and saved progress |
| Cloudflare Pages | Hosting, with security headers set in `_headers` |
| Cloudflare Workers | A separate service that sends tutor questions to Claude, so the API key never reaches the browser |
| Stripe | Payments |

The tutor service isn't in this repository. The Supabase key in `index.html` is a publishable key, which is designed to be used in the browser.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | The main app |
| `topics/` | A study guide for each topic |
| `what-comes-up/` | Exam analysis, with a printable sheet for teachers |
| `formula-sheet/`, `prelim-revision-plan/` | Other revision pages |
| `assets/` | Shared styles and scripts |
| `sw.js`, `manifest.webmanifest`, `offline.html` | The installable app |

## Run it on your computer

The pages use absolute paths, so open them through a local server:

    npx serve .

## Copyright

This code is public so that people can read it. It isn't open source, so please ask before reusing it. The fonts and the Supabase library keep their own licences (see `fonts/NOTICE.txt`).

Exiplus is independent and isn't affiliated with Qualifications Scotland (SQA).
