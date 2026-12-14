// Edit the JSON array below or run npm run admin.
const projectRows = [
  {
    "key": "ledger",
    "title": "Banking Ledger",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose"
    ],
    "desc": "A banking API that records both sides of a transfer and checks stored balances against the ledger.",
    "repo": "bankingLedger",
    "category": "Backend engineering",
    "flow": "Express API → authenticated request → transfer service → MongoDB ledger",
    "note": "I store amounts as integer paise. A ₹125.50 transfer creates a debit of 12,550 paise on one account and an equal credit on the other. Account lookups also check the authenticated owner.\n\nIf a client retries a transfer with the same idempotency key, the API avoids recording it twice. Reconciliation subtracts debits from credits and flags any difference from the stored balance.\n\nIntegration tests cover matching ledger entries, duplicate requests, non-positive amounts and deliberately mismatched balances.",
    "model": "vault",
    "enabled": false,
    "url": ""
  },
  {
    "key": "brand",
    "title": "Brand Monitoring System",
    "tech": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Streamlit",
      "SQLAlchemy"
    ],
    "desc": "A dashboard for comparing what people say about competing brands on Reddit, from recurring topics to changes in sentiment.",
    "repo": "BrandMonitoring",
    "category": "Data & analytics",
    "flow": "Reddit → Python analysis → FastAPI → PostgreSQL → Streamlit dashboard",
    "note": "The collection layer finds Reddit mentions using PRAW or a configured Apify provider. A language model extracts sentiment, topics and summaries so a reader can compare brands without opening every thread.\n\nI separated the dashboard from the database. Streamlit uses HTTPX to send mentions and analysis updates to FastAPI and fetch results for the comparison view.\n\nFastAPI authenticates requests with JWTs. SQLAlchemy maps the records to PostgreSQL, and Alembic tracks schema changes across deployments.",
    "model": "radar",
    "enabled": false,
    "url": ""
  }
];

const catalog=Object.fromEntries(projectRows.map(p=>[p.key,p]));
const notes=Object.fromEntries(projectRows.map(p=>[p.key,[p.category,p.flow,p.note]]));
window.portfolioDemos=Object.fromEntries(projectRows.map(p=>[p.key,{enabled:p.enabled,url:p.url}]));
