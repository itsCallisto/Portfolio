// Rows: name, icon filename without .svg, category index, description, optional project key.
const categories=['All','Backend','Database','Frontend','Languages','Tools'];
const skills=[
 ['Node.js','nodedotjs',1,'I built the banking service in JavaScript, separating HTTP controllers from account and transaction logic.','ledger'],
 ['Express','express',1,'Express routes requests through authentication middleware before handing them to account controllers.','ledger'],
 ['FastAPI','fastapi',1,'The Streamlit dashboard gets its analysis results from a FastAPI backend.','brand'],
 ['JWT','jsonwebtokens',1,'I used signed tokens in HTTP-only cookies to identify the caller on protected routes.','ledger'],
 ['MongoDB','mongodb',2,'I modeled users, accounts and ledger entries as separate documents. Account lookups include the owner’s ID.','ledger'],
 ['Mongoose','mongoose',2,'I used schema validation to store monetary amounts as whole paise.','ledger'],
 ['PostgreSQL','postgresql',2,'PostgreSQL stores the data behind my brand monitoring dashboard.','brand'],
 ['SQLAlchemy','sqlalchemy',2,'I used SQLAlchemy with PostgreSQL and managed schema changes with Alembic.','brand'],
 ['Streamlit','streamlit',3,'I built a dashboard for comparing sentiment, topics and summaries across brands.','brand'],
 ['React','react',3,'I use components and state to build interactive interfaces.'],
 ['Tailwind','tailwindcss',3,'I use utility classes for responsive layouts and styling.'],
 ['Vite','vite',3,'I use Vite for local frontend development and production builds.'],
 ['JavaScript','javascript',4,'I wrote the routes, controllers and services for Banking Ledger in JavaScript.','ledger'],
 ['Python','python',4,'My Python pipeline processes Reddit mentions and uses a language model to extract sentiment, topics and summaries.','brand'],
 ['Git','git',5,'I use version control to track changes across my projects.'],
 ['GitHub','github',5,'I publish my project source code on GitHub.'],
 ['Postman','postman',5,'I use Postman to inspect API requests and responses.']
];
const studying=[
 ['Docker Compose','docker',5,'I’m exploring multi-container setups after containerizing Brand Monitoring.','brand'],
 ['MongoDB transactions','mongodb',2,'I’m studying how multiple related writes can succeed or roll back together.'],
 ['Jest & Supertest','jest',5,'I’m learning to test API behavior across middleware, routes and database operations.']
];
