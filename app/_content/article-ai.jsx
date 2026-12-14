export default function AiArticle() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="article-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/index">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span>AI</span>
        </nav>
        <span className="eyebrow">AI · An honest explainer</span>
        <h1 className="page-title">A private AI assistant without the $20/month bill</h1>
        <p className="page-lede">“Run AI at home” can mean two very different things. One is a local agent using free hosted models. The other is a model running entirely on your hardware. Both are useful; only one is truly offline.</p>
        <div className="article-meta">
          <span className="pill">AI</span><span className="dot" />
          <span>Sep 30, 2026</span><span className="dot" />
          <span>7 min read</span><span className="dot" />
          <span>Home-LAB Engineering</span>
        </div>
      </div>
    </div>
  </section>
  <div className="container">
    <article className="article-body">
      <div className="key-takeaways">
        <h2>TL;DR</h2>
        <ul>
          <li>An agent with free hosted models runs on almost anything and costs $0 — but prompts leave your home.</li>
          <li>A fully local model starts at 16 GB of RAM, is slower, and never sends data anywhere.</li>
          <li>Hermes is the agent: it lives in Docker, can search your files, and automates server chores.</li>
          <li>Guardrails matter more than the model. Scope the API key, limit tools, and keep secrets out of prompts.</li>
        </ul>
      </div>
      <p>The marketing version of “local AI” usually means one of two things: a small model running on your laptop, or a cloud model wrapped in a local app. The distinction matters for your privacy, your electricity bill, and how well the assistant actually performs.</p>
      <p>At Home-LAB we ship both paths, and we're explicit about which one you're getting. Here's the honest version.</p>
      <h2>Path A — An agent with free hosted models</h2>
      <p>Hermes is a small agent that runs in a Docker container beside your files. It connects to OpenRouter, which offers a rotating catalogue of free open-source models. You get a chat window and a set of tools: search a folder, draft a document, summarise a PDF, check whether a container is healthy, or remind you to rotate a backup.</p>
      <p>This is the default for most households because it runs comfortably on 4 GB of RAM and costs nothing beyond the server you already have. The trade-off is straightforward: your prompts and the relevant context are sent to the model provider. The agent itself is local; the inference isn't.</p>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Property</th>
              <th scope="col">Hosted free models</th>
              <th scope="col">Fully local model</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hardware</strong></td>
              <td>2–4 GB RAM</td>
              <td>16 GB RAM minimum; 32 GB comfortable</td>
            </tr>
            <tr>
              <td><strong>Privacy</strong></td>
              <td>Prompts leave your network</td>
              <td>Nothing leaves the machine</td>
            </tr>
            <tr>
              <td><strong>Speed</strong></td>
              <td>Network + provider dependent</td>
              <td>2–6 tokens/sec on CPU; much faster on GPU</td>
            </tr>
            <tr>
              <td><strong>Cost</strong></td>
              <td>$0 on free tiers (limits apply)</td>
              <td>$0 per token, plus electricity</td>
            </tr>
            <tr>
              <td><strong>Best for</strong></td>
              <td>Drafting, summaries, server chores</td>
              <td>Sensitive documents, offline use, tinkering</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Path B — A model that actually lives at home</h2>
      <p>A 7-billion-parameter model quantized to 4 bits needs roughly 4–6 GB of memory to load, plus context. On a 16 GB machine it fits, but CPU inference is slow: expect a few tokens per second, not the instant stream you're used to. A modest GPU changes the experience dramatically.</p>
      <p>The upside is real: no API key, no provider, no prompt leaving the house. If you're summarising medical letters, contracts, or a business's client files, that matters. The downside is quality and speed. A small local model is useful, not magic. It will not match the largest hosted models on hard reasoning tasks.</p>
      <h2>A minimal Hermes container</h2>
      <p>The Home-LAB build pins the image and ships a config. The shape of the stack is simple: one service, one data volume, one environment file.</p>
      <div className="code-block">
        <pre><code>services:{"\n"}{"  "}hermes:{"\n"}{"    "}image: ghcr.io/your-org/hermes-agent:latest{"  "}# pinned in production{"\n"}{"    "}restart: unless-stopped{"\n"}{"    "}env_file: .env{"\n"}{"    "}ports:{"\n"}{"      "}- "8080:8080"{"\n"}{"    "}volumes:{"\n"}{"      "}- ./data:/app/data{"\n"}{"      "}- /home/YOUR_USER/homelab/documents:/docs:ro{"\n"}{"    "}mem_limit: 2g</code></pre>
      </div>
      <div className="code-block">
        <pre><code># .env — never commit this file{"\n"}OPENROUTER_API_KEY=sk-or-v1-your-key{"\n"}HERMES_MODEL=openrouter/free-model-id{"\n"}DOCS_PATH=/docs{"\n"}LOG_LEVEL=info</code></pre>
      </div>
      <div className="code-block">
        <pre><code>docker compose up -d{"\n"}docker compose logs -f hermes</code></pre>
      </div>
      <p>The read-only document mount is deliberate. The agent can search and summarise, but it cannot rewrite your archive. If you want it to draft files, give it a separate writable folder with nothing sensitive in it.</p>
      <h2>Guardrails that matter more than the model</h2>
      <ul>
        <li><strong>Use a scoped API key.</strong> Create a key just for this agent, set a spending limit if the provider allows it, and rotate it if you ever paste it into a chat.</li>
        <li><strong>Don't run the container as root.</strong> Use a non-root user and mount only the folders the agent needs.</li>
        <li><strong>Keep secrets out of prompts.</strong> The agent doesn't need your database password to summarise a PDF. If it does, use an environment variable, not a chat message.</li>
        <li><strong>Require approval for destructive actions.</strong> Reading files, checking status, and drafting text are safe. Deleting, restarting, or changing DNS should ask first.</li>
        <li><strong>Read the logs.</strong> A local agent with internet access is still an internet-connected service. Know what it sent and when.</li>
      </ul>
      <div className="callout warn">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 22 21H2L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M12 9v5M12 17.5v.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        <p><strong>“Free” is not a privacy policy.</strong> Free hosted models can change, rate-limit, or log requests. Don't send client data, credentials, or anything you'd mind reading in a support ticket. For sensitive work, use the local model or keep it offline.</p>
      </div>
      <h2>Which path should you choose?</h2>
      <ul>
        <li><strong>Choose hosted + Hermes</strong> if your machine has 4–8 GB of RAM, you want fast answers, and your prompts are low-risk: server chores, drafts, summaries of public documents.</li>
        <li><strong>Choose a local model</strong> if you have 16 GB or more, care about offline operation or confidential text, and can accept slower responses.</li>
        <li><strong>Run both</strong> if you have the headroom. Use the local model for sensitive files and the hosted agent for everything else. One dashboard, two clearly labelled tools.</li>
      </ul>
      <p>The point isn't to replace every AI subscription with a worse clone. It's to stop paying $20 a month for a chat box while your own machine sits idle, and to be deliberate about which prompts deserve to leave your house.</p>
      <div className="callout">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p><strong>We can demo both.</strong> On a free call we'll show Hermes with free models and a local model running on comparable hardware, then tell you which one your machine can actually handle. <a href="/book">Book a session</a>.</p>
      </div>
      <div className="article-author">
        <span className="author-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 10.2 12 4l8 6.2V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1v-8.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx={12} cy="10.8" r="1.6" fill="currentColor" /></svg>
        </span>
        <div>
          <strong>Home-LAB Engineering</strong>
          <span>We build and manage private clouds on hardware people already own.</span>
        </div>
      </div>
      <div className="article-footer">
        <div className="tags">
          <span>Hermes</span><span>OpenRouter</span><span>Local AI</span><span>Docker</span><span>Privacy</span>
        </div>
        <a className="btn-link" href="/compatibility">Check AI compatibility
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </article>
  </div>
  <section className="section-tight related">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Keep reading</span>
        <h2 className="section-title">Next in the knowledge base.</h2>
      </div>
      <div className="post-grid">
        <article className="post-card">
          <div className="post-visual pv-amber">
            <span className="pv-tag">Hardware</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={4} y={4} width={16} height={16} rx={2} stroke="currentColor" strokeWidth="1.3" /><path d="M9 9h6v6H9V9Z" stroke="currentColor" strokeWidth="1.3" /><path d="M4 9H2M4 15H2M20 9h2M20 15h2M9 4V2M15 4V2M9 22v-2M15 22v-2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Hardware</span><span className="dot" /><span>6 min read</span></div>
            <h3><a href="/hardware-buying-guide">What hardware do you actually need?</a></h3>
            <p>How much RAM, which CPU, and where money is wasted.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card">
          <div className="post-visual">
            <span className="pv-tag">Guides</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y={4} width={19} height={13} rx="2.2" stroke="currentColor" strokeWidth="1.2" /><path d="M1 20h22M8 17h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Guides</span><span className="dot" /><span>9 min read</span></div>
            <h3><a href="/upcycle-idle-laptop-media-vault">Upcycle an idle laptop into a media vault</a></h3>
            <p>The complete build, including the secure tunnel.</p>
            <span className="post-foot">Read guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</main>

  );
}
