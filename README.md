# ProfitLoop — seller profit dashboard (demo)

ProfitLoop is an AI profit agent for small online sellers in Southeast Asia. This repo is a **front-end demo with sample data** for a fictional shop. It is not a live product.

What the demo shows:

- **Real profit per product**, after admin and service fees, ads, shipping subsidy and returns.
- **Customer voice, priced**: complaints from reviews, return reasons and chats, grouped by issue, with the profit each one costs per month.
- **A constraint-aware action plan**: fixes ranked to fit the seller's budget and hours this week. Change the budget or hours and the plan re-optimizes (exact search over all combinations of fixes).
- **An assistant panel** that answers questions from the shop's data. In this version the answers are simulated in the browser, so no API key is needed.

## Run locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy

- **Netlify:** drag this folder onto app.netlify.com/drop, or connect the GitHub repo (publish directory: `.`).
- **AWS Amplify Hosting:** connect the GitHub repo in the Amplify console; no build command is needed for a static site.

## Files

| File | What it does |
|---|---|
| `index.html` | Layout: sidebar, KPIs, chart, product table, issues, action plan, chat panel |
| `styles.css` | Visual design |
| `data.js` | Sample shop, products, complaints and fee assumptions |
| `app.js` | Profit engine, constraint optimizer, rendering and the simulated assistant |

## Roadmap to AWS

The demo is built so the same front end can move to AWS when real sellers use it:

```
Browser (Amplify Hosting)
   │  upload marketplace exports / ask questions
   ▼
API Gateway ──► Lambda (profit engine + optimizer)
                   │            │
                   ▼            ▼
                S3 (exports)   Amazon Bedrock
                DynamoDB       (Claude Haiku for labeling complaints,
                (shops, results) Claude Sonnet for weekly plans)
```

1. Set up an AWS account, the AWS CLI (`aws configure`) and an **AWS Budgets** alert before deploying anything.
2. Host the front end on **Amplify Hosting**.
3. Move the profit engine and optimizer from `app.js` into a **Lambda** function behind **API Gateway**.
4. Replace the simulated assistant with **Amazon Bedrock**. API keys and model access stay on the server, never in the browser.
5. Store uploaded exports in **S3** and results in **DynamoDB**.

## Notes

- All numbers are illustrative and shown in USD for a global audience. Fee percentages are simplified assumptions, not any marketplace's official rate card.
- Shop name and products are fictional.
