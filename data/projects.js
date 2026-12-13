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
    "desc": "Banking backend for accounts, transactions, and ledger entries. Account lookups are scoped to the authenticated owner, and monetary amounts are stored in integer paise.",
    "repo": "bankingLedger",
    "category": "Backend engineering",
    "flow": "Express routes → authentication middleware → account service → MongoDB",
    "note": "The account service looks up each customer account by both its number and the authenticated owner. The schema stores amounts in whole paise so the application can use integer arithmetic.",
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
    "desc": "Collects Reddit mentions, extracts sentiment and topics with a language-model pipeline, and presents competitor comparisons in Streamlit.",
    "repo": "BrandMonitoring",
    "category": "Data & analytics",
    "flow": "Reddit mentions → language analysis → PostgreSQL → FastAPI → Streamlit",
    "note": "The Python pipeline extracts topics, sentiment, and summaries. The dashboard uses an HTTP client to retrieve results from FastAPI so the presentation layer can evolve independently.",
    "model": "radar",
    "enabled": false,
    "url": ""
  }
];

const catalog=Object.fromEntries(projectRows.map(p=>[p.key,p]));
const notes=Object.fromEntries(projectRows.map(p=>[p.key,[p.category,p.flow,p.note]]));
window.portfolioDemos=Object.fromEntries(projectRows.map(p=>[p.key,{enabled:p.enabled,url:p.url}]));
