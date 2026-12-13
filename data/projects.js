// Keep ledger and brand as the first two keys. Add new projects at the end.
const catalog = {
  "ledger": {
    "title": "Banking Ledger",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose"
    ],
    "desc": "Banking backend for accounts, transactions, and ledger entries. Account lookups are scoped to the authenticated owner, and monetary amounts are stored in integer paise.",
    "repo": "bankingLedger"
  },
  "brand": {
    "title": "Brand Monitoring System",
    "tech": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Streamlit",
      "SQLAlchemy"
    ],
    "desc": "Collects Reddit mentions, extracts sentiment and topics with a language-model pipeline, and presents competitor comparisons in Streamlit.",
    "repo": "BrandMonitoring"
  }
};

// Each project needs a category, flow and technical note.
const notes = {
  "ledger": [
    "Backend engineering",
    "Express routes → authentication middleware → account service → MongoDB",
    "The account service looks up each customer account by both its number and the authenticated owner. The schema stores amounts in whole paise so the application can use integer arithmetic."
  ],
  "brand": [
    "Data & analytics",
    "Reddit mentions → language analysis → PostgreSQL → FastAPI → Streamlit",
    "The Python pipeline extracts topics, sentiment, and summaries. The dashboard uses an HTTP client to retrieve results from FastAPI so the presentation layer can evolve independently."
  ]
};

// Demo permissions. Disabled unless explicitly enabled.
// A project gets a Live demo link only with enabled: true and an HTTPS demo URL.
// Example for a future project:
//   myProject: { enabled: true, url: "https://your-deployed-project.example/" }
// Use the project's internal key. Current keys: ledger, brand.
window.portfolioDemos = {
  ledger: { enabled: false, url: "" },
  brand: { enabled: false, url: "" }
};

