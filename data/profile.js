// Edit the text between tags. Keep the surrounding backticks.
const profileMarkup = `
  <article class="tile biography">
    <h1>Hey, I’m Ashutosh.</h1>
    <p><strong>Software Developer</strong></p>
    <p>I’m a Computer Science undergraduate based in Kerala, India. I enjoy solving complex problems, building meaningful software and understanding how systems work together. My interests span software engineering, system design and applied AI.</p>
    <p><span aria-hidden="true" style="color:#347435">■</span> Open to software engineering internships and graduate roles.</p>
    <p><span aria-hidden="true">🏆</span> <strong>2× NASA Space Apps Global Nominee</strong></p>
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
      <dt>Handle</dt><dd>@itsCallisto</dd>
      <dt>Class</dt><dd>Software Developer</dd>
      <dt>Base</dt><dd>Kerala, India</dd>
      <dt>Degree</dt><dd>B.Tech in Computer Science and Engineering</dd>
      <dt>College</dt><dd>College of Engineering Attingal</dd>
      <dt>Graduation</dt><dd>2027 (expected)</dd>
    </dl>
    <div class="profile-gear">
      <h3>Specializations</h3>
      <div class="profile-tags" role="group" aria-label="Specializations"></div>
      <div id="specialty-info" aria-live="polite" hidden></div>
      <div class="equipped">
        <h3>Equipped technologies</h3>
        <div class="gear-slots" role="group" aria-label="Equipped technologies"></div>
        <div class="gear-info" aria-live="polite"></div>
      </div>
    </div>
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

// Character profile. Project IDs match data/projects.js.
const specialties = [
  ['Software Engineering', 'I build APIs and interfaces together, then test how they handle failures such as a repeated transfer or a failed login.', ['ledger','brand']],
  ['System Design', 'I designed the ledger so a transfer updates both accounts together. Reconciliation checks the balances against the recorded entries.', ['ledger']],
  ['Applied AI', 'I use language models to classify Reddit posts by sentiment, topic and urgency, then compare patterns across brands.', ['brand']]
];
const equippedIcons = ['javascript','nodedotjs','mongodb','python','postgresql','git'];
