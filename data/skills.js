// Edit the JSON array below or run npm run admin.
const skillRows = [
  {
    "name": "Node.js",
    "icon": "nodedotjs",
    "category": 1,
    "description": "I built the banking service in JavaScript, separating HTTP controllers from account and transaction logic.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "Express",
    "icon": "express",
    "category": 1,
    "description": "Express routes requests through authentication middleware before handing them to account controllers.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "FastAPI",
    "icon": "fastapi",
    "category": 1,
    "description": "The Streamlit dashboard gets its analysis results from a FastAPI backend.",
    "project": "brand",
    "learning": false
  },
  {
    "name": "JWT",
    "icon": "jsonwebtokens",
    "category": 1,
    "description": "I used signed tokens in HTTP-only cookies to identify the caller on protected routes.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "MongoDB",
    "icon": "mongodb",
    "category": 2,
    "description": "I modeled users, accounts and ledger entries as separate documents. Account lookups include the owner’s ID.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "Mongoose",
    "icon": "mongoose",
    "category": 2,
    "description": "I used schema validation to store monetary amounts as whole paise.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "PostgreSQL",
    "icon": "postgresql",
    "category": 2,
    "description": "PostgreSQL stores the data behind my brand monitoring dashboard.",
    "project": "brand",
    "learning": false
  },
  {
    "name": "SQLAlchemy",
    "icon": "sqlalchemy",
    "category": 2,
    "description": "I used SQLAlchemy with PostgreSQL and managed schema changes with Alembic.",
    "project": "brand",
    "learning": false
  },
  {
    "name": "Streamlit",
    "icon": "streamlit",
    "category": 3,
    "description": "I built a dashboard for comparing sentiment, topics and summaries across brands.",
    "project": "brand",
    "learning": false
  },
  {
    "name": "React",
    "icon": "react",
    "category": 3,
    "description": "I use components and state to build interactive interfaces.",
    "project": "",
    "learning": false
  },
  {
    "name": "Tailwind",
    "icon": "tailwindcss",
    "category": 3,
    "description": "I use utility classes for responsive layouts and styling.",
    "project": "",
    "learning": false
  },
  {
    "name": "Vite",
    "icon": "vite",
    "category": 3,
    "description": "I use Vite for local frontend development and production builds.",
    "project": "",
    "learning": false
  },
  {
    "name": "JavaScript",
    "icon": "javascript",
    "category": 4,
    "description": "I wrote the routes, controllers and services for Banking Ledger in JavaScript.",
    "project": "ledger",
    "learning": false
  },
  {
    "name": "Python",
    "icon": "python",
    "category": 4,
    "description": "My Python pipeline processes Reddit mentions and uses a language model to extract sentiment, topics and summaries.",
    "project": "brand",
    "learning": false
  },
  {
    "name": "Git",
    "icon": "git",
    "category": 5,
    "description": "I use version control to track changes across my projects.",
    "project": "",
    "learning": false
  },
  {
    "name": "GitHub",
    "icon": "github",
    "category": 5,
    "description": "I publish my project source code on GitHub.",
    "project": "",
    "learning": false
  },
  {
    "name": "Postman",
    "icon": "postman",
    "category": 5,
    "description": "I use Postman to inspect API requests and responses.",
    "project": "",
    "learning": false
  },
  {
    "name": "Docker Compose",
    "icon": "docker",
    "category": 5,
    "description": "I’m exploring multi-container setups after containerizing Brand Monitoring.",
    "project": "brand",
    "learning": true
  },
  {
    "name": "MongoDB transactions",
    "icon": "mongodb",
    "category": 2,
    "description": "I’m studying how multiple related writes can succeed or roll back together.",
    "project": "",
    "learning": true
  },
  {
    "name": "Jest & Supertest",
    "icon": "jest",
    "category": 5,
    "description": "I’m learning to test API behavior across middleware, routes and database operations.",
    "project": "",
    "learning": true
  }
];

const categories=["All","Backend","Database","Frontend","Languages","Tools"];
const skillTuple=s=>[s.name,s.icon,s.category,s.description,s.project];
const skills=skillRows.filter(s=>!s.learning).map(skillTuple);
const studying=skillRows.filter(s=>s.learning).map(skillTuple);
