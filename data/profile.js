// Edit the text between tags. Keep the surrounding backticks.
const profileMarkup = `
  <article class="tile biography">
    <h1>Hey, I’m Ashutosh.</h1>
    <p>I’m a computer science student in Kerala. I build backend APIs with Node.js and use Python to turn data into something people can explore.</p>
    <details>
      <summary><span class="short-label">Read my full bio</span><span class="long-label">Show short bio</span></summary>
      <p>I like working on the decisions behind a simple screen. In Banking Ledger, that meant deciding how to store money and how to make sure an account belongs to the person requesting it.</p>
      <p>For Brand Monitoring, I built a pipeline that finds patterns in Reddit conversations. I connected it to a dashboard where people can compare what’s being said about different brands.</p>
    </details>
    <div class="bio-links"><a href="assets/resume.pdf" target="_blank" rel="noopener">Résumé (PDF) ↗</a><a href="https://github.com/itsCallisto">GitHub ↗</a><a href="https://linkedin.com/in/ashutosh-singh-0a012a315">LinkedIn ↗</a></div>
  </article>
  <article class="tile character-sheet">
    <h2>Character profile</h2>
    <dl>
      <dt>Player</dt><dd>Ashutosh Singh</dd>
      <dt>Handle</dt><dd>itsCallisto</dd>
      <dt>Class</dt><dd>Backend developer</dd>
      <dt>Base</dt><dd>Kerala, India</dd>
      <dt>Degree</dt><dd>B.Tech in Computer Science and Engineering</dd>
    </dl>
  </article>
  <article class="tile">
    <h2>Currently</h2>
    <dl>
      <dt>Building</dt><dd>Banking Ledger</dd>
      <dt>Exploring</dt><dd>MongoDB transactions</dd>
      <dt>Learning</dt><dd>Docker and API testing with Jest and Supertest</dd>
      <dt>Seeking</dt><dd>Internships and graduate roles in backend, full-stack, or software engineering</dd>
    </dl>
  </article>
  <article class="tile">
    <h2>My journey</h2>
    <div class="journey">
      <details><summary><time>2023</time> Started my degree</summary><p>I joined the College of Engineering Attingal after completing Class XII Science at Parama Bhattara Kendriya Vidyalayam with 84%.</p></details>
      <details><summary><time>2023–24</time> NASA Space Apps</summary><p>I was named a Global Nominee in both 2023 and 2024. I also placed third in the Trivandrum district competition.</p></details>
      <details><summary><time>Now</time> Backend projects</summary><p>I’ve worked with two different database models, using MongoDB for Banking Ledger and PostgreSQL for Brand Monitoring.</p><a href="#projects">Explore projects →</a></details>
      <details><summary><time>2027</time> Expected graduation</summary><p>I expect to complete my B.Tech in Computer Science and Engineering at the College of Engineering Attingal.</p></details>
    </div>
  </article>
`;
