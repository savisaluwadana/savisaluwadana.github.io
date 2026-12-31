import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { applySeoMetadata } from './apply-seo-metadata.mjs';
import { buildEntryPages } from './build-entry-pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = 'https://savisaluwadana.github.io';
const updated = '2026-11-12';
const schemaModified = `${updated}T00:00:00+05:30`;
const products = JSON.parse(await readFile(path.join(root, 'data/products.json'), 'utf8'));
const topicClusters = JSON.parse(await readFile(path.join(root, 'data/topic-links.json'), 'utf8'));
const person = JSON.parse(await readFile(path.join(root, 'data/profile.json'), 'utf8'));
const discovery = JSON.parse(await readFile(path.join(root, 'data/discovery.json'), 'utf8'));
const publicWork = JSON.parse(await readFile(path.join(root, 'data/public-work.json'), 'utf8'));
const insightPages = [
  {
    "path": "/insights/",
    "name": "Engineering insights",
    "description": "Engineering notes on platform design, agent infrastructure and software architecture.",
    "reviewed": "2026-11-28"
  },
  {
    "path": "/insights/mcp-permission-boundaries/",
    "name": "MCP Permission Boundaries: Keep Agent Tools Behind the Application API",
    "description": "How application services retain authorization when agents use tools.",
    "reviewed": "2026-11-24"
  },
  {
    "path": "/insights/durable-agentic-workflows/",
    "name": "Durable Agentic Workflows: State, Idempotency and Human Approval",
    "description": "State, retries, idempotency and approvals in long-running workflows.",
    "reviewed": "2026-11-24"
  },
  {
    "path": "/insights/go-modular-monolith-saas/",
    "name": "Go Modular Monolith Architecture for SaaS: Boundaries Before Microservices",
    "description": "Domain boundaries and transaction ownership in a Go application.",
    "reviewed": "2026-11-24"
  },
  {
    "path": "/insights/platform-engineering-paved-road/",
    "name": "Platform Engineering: Build a Paved Road Without Hiding the System",
    "description": "Tool-neutral platform delivery contracts, visibility and escape hatches.",
    "reviewed": "2026-11-24"
  },
  {
    "path": "/insights/postgres-multitenancy-boundaries/",
    "name": "PostgreSQL Multi-Tenancy: Define Authorization Boundaries Before Schema Tricks",
    "description": "Tenant context, repository contracts and database safeguards.",
    "reviewed": "2026-11-24"
  }
,
  {"path":"/insights/offline-first-sync/","name":"Offline-First Sync: Queues, Conflicts and Recovery","description":"Design offline-first mobile and desktop sync using durable queues, version checks, conflict handling and an authoritative backend.","reviewed":"2026-11-24"},
  {"path":"/insights/concurrent-booking/","name":"Concurrent Booking: Prevent Overselling with Transactions","description":"Prevent overselling in booking systems using atomic capacity checks, database transactions, uniqueness constraints and safe retries.","reviewed":"2026-11-24"},
  {"path":"/insights/ai-agent-harness-architecture/","name":"AI Agent Harness Architecture: Beyond the Model","description":"Design an AI agent harness with bounded execution, tool policy, durable state, sandboxing and explicit evaluation.","reviewed":"2026-11-28"},
  {"path":"/insights/bounded-agent-loop/","name":"The Bounded Agent Loop: Plan, Act, Observe, Stop","description":"Understand how to implement a bounded AI agent loop with tool validation, progress checks, retries, approvals and explicit termination.","reviewed":"2026-11-28"},
  {"path":"/insights/agent-evaluation-observability/","name":"Evaluating AI Agents: Outcomes, Traces and Safety","description":"Build repeatable AI agent evaluations using outcome assertions, tool traces, failure fixtures, cost budgets and safety checks.","reviewed":"2026-11-28"}
];
const entryPaths = ['/products/', ...discovery.pages.map(p => p.path), ...insightPages.map(p => p.path)];
const website = { '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}/`, name: 'Savi Saluwadana', inLanguage: 'en', publisher: { '@id': person['@id'] }, hasPart: entryPaths.map(p => ({ '@id': `${base}${p}#page` })) };
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const url = p => `${base}/products/${p.id}/`;
const list = { '@type': 'ItemList', '@id': `${base}/#products`, name: 'Products and engineering work by Savi Saluwadana', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: url(p) })) };
const schema = graph => `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replaceAll('<', '\\u003c')}\n  </script>`;
const write = async (name, content) => { await mkdir(path.dirname(path.join(root, name)), { recursive: true }); await writeFile(path.join(root, name), content); };
const replaceRegion = (html, name, content) => html.replace(new RegExp(`<!-- ${name}:START -->[\\s\\S]*?<!-- ${name}:END -->`), `<!-- ${name}:START -->\n${content}\n          <!-- ${name}:END -->`);
const tags = p => p.tags.map(tag => `<span>${esc(tag)}</span>`).join('');
const featured = [
  { id: 'advance-hris', stack: 'Go / Wails / SQLite', question: 'How do you sync an offline edit?', answer: 'Advance HRIS skips incoming employee records that still have a pending local edit. A sync can refresh other records while that edit waits for resolution.' },
  { id: 'freshpick', stack: 'Next.js / PostgreSQL', question: 'Who controls a business’s page?', answer: 'FreshPick can list a business before its owner joins. When the owner claims the page, their changes wait for a person to review them before the public listing moves.' },
  { id: 'property-os', stack: 'Go / PostgreSQL / MCP', question: 'Who authorizes an agent’s request?', answer: 'Property Management OS routes MCP tool calls through the same authenticated Go API as the web app. The API owns the permission check and the database write.' }
].map(study => ({ ...study, product: products.find(p => p.id === study.id) }));

const pageTitle = 'Savi Saluwadana | Software, Platform & Agentic AI Engineer';
const pageDescription = 'Software engineer in Sri Lanka working on platform engineering and agentic AI. Contributor to OpenRiti, OpenTelemetry and Platform Mesh.';
const homeUpdated = '2026-12-31';
const selectedList = {
  '@type': 'ItemList', '@id': base + '/#work', name: 'Selected work',
  itemListElement: featured.map(({ product, answer }, index) => ({
    '@type': 'ListItem', position: index + 1, name: product.name, url: url(product), description: answer
  }))
};
let home = await readFile(path.join(root, 'index.html'), 'utf8');
const industryGroups = JSON.parse(await readFile(path.join(root, 'data/discovery.json'), 'utf8')).groups;
home = home.replace(/<div class="directory-strip"[\s\S]*?<div class="directory-links">[\s\S]*?<\/div>\s*<\/div>/, `<div class="directory-strip" aria-label="Browse projects by industry">\n          <span class="directory-strip-label">Browse projects by industry:</span>\n          <div class="directory-links">\n            ${industryGroups.map(g => `<a href="/products/#${esc(g.id)}">${esc(g.title)} (${g.products.length})</a>`).join('\n            ')}\n          </div>\n        </div>`).replace(/All \d+ documented systems/g, `All ${products.length} documented systems`);
const cards = featured.map(({ product, question, answer }) => `
          <article class="study" id="${esc(product.id)}">
            <h3><a href="/products/${esc(product.id)}/">${esc(question)}</a></h3>
            <p>${esc(answer)}</p>
            <div class="sources"><a href="/products/${esc(product.id)}/">${esc(product.name)}</a>${product.href ? `<a href="${esc(product.href)}" aria-label="Source: ${esc(product.name)}">Source</a>` : ''}</div>
          </article>`).join('\n');
home = replaceRegion(home, 'PRODUCTS', cards);
home = replaceRegion(home, 'SCHEMA', schema([website, person, {
  '@type': 'ProfilePage', '@id': base + '/#profile', url: base + '/', name: pageTitle, description: pageDescription,
  mainEntity: { '@id': person['@id'] }, isPartOf: { '@id': website['@id'] }, hasPart: { '@id': selectedList['@id'] },
  dateModified: homeUpdated + 'T00:00:00+05:30', inLanguage: 'en'
}, selectedList]));
home = home.replace(/<title>.*?<\/title>/, `<title>${esc(pageTitle)}</title>`)
  .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + esc(pageTitle))
  .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + esc(pageDescription));
await write('index.html', home);

// Contact shares the same canonical identity as the generated portfolio pages.
let contact = await readFile(path.join(root, 'contact.html'), 'utf8');
contact = contact.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, json) => {
  const graph = JSON.parse(json)['@graph'];
  return schema(graph.map(node => node['@type'] === 'Person' ? person : node));
});
await write('contact.html', contact);
if (!contact.includes('type="application/atom+xml"')) {
  contact = contact.replace('<link rel="canonical"', '<link rel="alternate" type="application/atom+xml" href="/feed.xml" title="Savi Saluwadana — Engineering &amp; products">\n  <link rel="canonical"');
  await write('contact.html', contact);
}

// Render source-grounded diagrams as SVG at build time: no runtime diagram CDN.
function diagram(p) {
  const width = 760, nodeWidth = 210, nodeHeight = 88, rowGap = 154;
  const positions = new Map();
  p.rows.forEach((row, r) => row.forEach((node, c) => positions.set(node[0], { x: (width / row.length) * (c + .5) - nodeWidth / 2, y: 34 + r * rowGap, node })));
  const height = 100 + (p.rows.length - 1) * rowGap + nodeHeight;
  const lines = p.edges.map(([from, to]) => {
    const a = positions.get(from), b = positions.get(to);
    if (!a || !b) throw new Error(`Unknown component in ${p.id}: ${from} -> ${to}`);
    const x1 = a.x + nodeWidth / 2, x2 = b.x + nodeWidth / 2;
    const down = b.y > a.y;
    // Draw a callback on its own route instead of merging with a request bus.
    if (!down && b.y < a.y && p.edges.some(([start, end]) => start === to && end === from)) {
      const side = width - 12;
      return `<path d="M ${a.x + nodeWidth} ${a.y + nodeHeight / 2} H ${side} V ${b.y + nodeHeight / 2} H ${b.x + nodeWidth}"/>`;
    }
    if (a.y === b.y) {
      const below = a.y + nodeHeight + 24;
      return `<path d="M ${x1} ${a.y + nodeHeight} V ${below} H ${x2} V ${b.y + nodeHeight}"/>`;
    }
    // Skip-row connections go around the perimeter, rather than through nodes.
    if (Math.abs(b.y - a.y) > rowGap) {
      const side = x1 <= width / 2 ? 12 : width - 12;
      const startX = side === 12 ? a.x : a.x + nodeWidth;
      const endX = side === 12 ? b.x : b.x + nodeWidth;
      return `<path d="M ${startX} ${a.y + nodeHeight / 2} H ${side} V ${b.y + nodeHeight / 2} H ${endX}"/>`;
    }
    const y1 = a.y + (down ? nodeHeight : 0), y2 = b.y + (down ? 0 : nodeHeight), middle = (y1 + y2) / 2;
    return `<path d="M ${x1} ${y1} V ${middle} H ${x2} V ${y2}"/>`;
  }).join('');
  const nodes = [...positions.values()].map(({ x, y, node }) => `<g><rect x="${x}" y="${y}" width="${nodeWidth}" height="${nodeHeight}" rx="8" fill="var(--diagram-node-bg, #151d2a)" stroke="var(--diagram-border, #334155)" stroke-width="1.4"/><rect x="${x}" y="${y}" width="${nodeWidth}" height="3" rx="1.5" fill="var(--diagram-accent, #38bdf8)"/><text x="${x + nodeWidth / 2}" y="${y + 38}" text-anchor="middle" fill="var(--diagram-ink, #edf2f7)" font-size="16" font-weight="650">${esc(node[1])}</text><text x="${x + nodeWidth / 2}" y="${y + 62}" text-anchor="middle" fill="var(--diagram-muted, #94a3b8)" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5">${esc(node[2])}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="diagram-title diagram-description" font-family="Inter, ui-sans-serif, system-ui, sans-serif"><title id="diagram-title">${esc(p.name)} architecture</title><desc id="diagram-description">${esc(p.edges.map(([a, b]) => `${positions.get(a).node[1]} connects to ${positions.get(b).node[1]}`).join('. ') + '.')}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--diagram-accent, #38bdf8)"/></marker></defs><g stroke="var(--diagram-accent, #38bdf8)" stroke-width="1.8" fill="none" marker-end="url(#arrow)">${lines}</g>${nodes}</svg>`;
}

const fontLink = `<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>`;
const headAssets = `${fontLink}<script>try{const t=localStorage.getItem('theme');if(t?t==='light':matchMedia('(prefers-color-scheme: light)').matches)document.documentElement.dataset.theme='light';}catch{}</script>`;
// One header and footer for every page; the loop at the end of this file writes them into each document.
const navItems = [['/products/', 'Projects', ['/products/', '/projects/']], ['/insights/', 'Writing', ['/insights/']], ['/lab/', 'Lab', ['/lab/']], ['/open-source/', 'Open source', ['/open-source/']], ['/freelance/', 'Freelance', ['/freelance/']], ['/about/', 'About', ['/about/']], ['/contact.html', 'Contact', ['/contact.html']]];
const headerFor = route => `<header class="site-header" data-header><div class="shell nav-shell"><a class="wordmark" href="/">Savi Saluwadana</a><button class="menu-button" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="primary-nav" data-menu-button><span></span><span></span></button><nav class="nav-links" id="primary-nav" aria-label="Primary navigation" data-nav>${navItems.map(([href, label, prefixes]) => `<a href="${href}"${prefixes.some(prefix => route.startsWith(prefix)) ? ` aria-current="${route === href ? 'page' : 'true'}"` : ''}>${label}</a>`).join('')}<button type="button" class="theme-toggle" data-theme-toggle aria-label="Toggle color theme" aria-pressed="false"></button></nav></div></header>`;
const header = headerFor('');
const footer = `<footer class="site-footer"><div class="shell footer-layout"><div><strong>Savi Saluwadana</strong><p>Software engineer, Sri Lanka</p><p>© <span data-year>2026</span></p></div><nav class="footer-nav" aria-label="Footer"><a href="/">Home</a><a href="/products/">Projects</a><a href="/engineering/">Architecture</a><a href="/engineering/agentic-systems/">Agentic systems</a><a href="/insights/">Writing</a><a href="/lab/">Engineering lab</a><a href="/open-source/">Open source</a><a href="/freelance/">Freelance</a><a href="/about/">About</a><a href="/contact.html">Contact</a><a href="https://medium.com/@savisaluwadana" rel="me">Medium</a><a href="https://savisaluwadana.substack.com" rel="me">Substack</a><a href="https://daily.dev/savisaluwadana" rel="me">daily.dev</a><a href="https://github.com/savisaluwadana" rel="me">GitHub</a><a href="https://www.linkedin.com/in/savi-saluwadana-3911331b2/" rel="me">LinkedIn</a><a href="/feed.xml">Feed</a><a href="/llms.txt">llms.txt</a></nav></div></footer>`;
let markdown = `# Savi Saluwadana\n\n${person.description}\n\nWebsite: ${base}/\nGitHub: ${person.sameAs[0]}\nLinkedIn: ${person.sameAs[1]}\nContact: ${base}/contact.html\nEmail: savisaluwadana@gmail.com\n\n## Engineering focus\n\n${person.knowsAbout.map(s => `- ${s}`).join('\n')}\n\n## Products and engineering work\n\n`;
const markdownProducts = [];
for (const p of products) {
  const app = { '@type': 'SoftwareApplication', '@id': `${url(p)}#software`, name: p.name, url: url(p), description: p.description, applicationCategory: p.category, contributor: { '@id': person['@id'] }, mainEntityOfPage: { '@id': `${url(p)}#page` } };
  if (p.href) app.sameAs = [p.site, p.href].filter(Boolean);
  const graph = [website, person, app, { '@type': 'WebPage', '@id': `${url(p)}#page`, url: url(p), name: `${p.name} — Overview and Architecture`, description: p.description, about: { '@id': app['@id'] }, author: { '@id': person['@id'] }, isPartOf: { '@id': website['@id'] }, dateModified: `${p.reviewed}T00:00:00+05:30`, inLanguage: 'en', ...(p.source ? { citation: p.source } : {}) }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Savi Saluwadana', item: `${base}/` }, { '@type': 'ListItem', position: 2, name: 'Products', item: `${base}/products/` }, { '@type': 'ListItem', position: 3, name: p.name, item: url(p) }] }];
  const md = `# ${p.name}\n\nBy / portfolio contribution: Savi Saluwadana\nCanonical page: ${url(p)}\nReviewed: ${p.reviewed}\n\n${p.description}\n\n## Users and purpose\n\n${p.users}\n\n${p.scope}\n\n## Capabilities\n\n${p.features.map(s => `- ${s}`).join('\n')}\n\n## Workflow\n\n${p.workflow.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Architecture\n\n${p.architecture}\n\n${p.components.map(([a, b]) => `- ${a}: ${b}`).join('\n')}\n\n## Current scope\n\n${p.boundary}\n${p.run ? `\n## Run locally\n\n${p.run}\n\n## Design decision and trade-off\n\n${p.designDecision}\n\nTrade-off: ${p.tradeoff}\n\n## Unfinished\n\n${p.unfinished}\n\nLicence: ${p.licenseLabel}\n` : ''}${p.source ? `\nSource: ${p.source}\n` : '\nNo confirmed public repository is linked.\n'}`;
  markdownProducts.push(md);
  markdown += `- [${p.name}](${url(p)}): ${p.description}\n`;
  const related = products.filter(x => x.id !== p.id && x.tags.some(tag => p.tags.includes(tag))).slice(0, 3);
  const topicLinks = `${['property-os', 'pain-intelligence', 'ad-performance-agent'].includes(p.id) ? '<a href="/engineering/agentic-systems/">Agentic systems architecture</a>' : ''}${publicWork.repositories.some(repo => repo.id === p.id) ? '<a href="/open-source/">Public source index</a>' : ''}`;
  const html = `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark light"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
  <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">
  <meta name="author" content="Savi Saluwadana">
  <title>${esc(p.name)} — Overview &amp; Architecture | Savi Saluwadana</title>
  <meta name="description" content="${esc(p.description)}">
  <link rel="canonical" href="${url(p)}"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${headAssets}
  <link rel="stylesheet" href="/base-styles.css"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/product-details.css">
  <link rel="describedby" type="text/plain" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="${url(p)}index.md" title="${esc(p.name)} in Markdown">
  <link rel="alternate" type="application/atom+xml" href="/feed.xml" title="Savi Saluwadana — Engineering &amp; products">
  <meta property="og:type" content="website"><meta property="og:site_name" content="Savi Saluwadana">
  <meta property="og:title" content="${esc(p.name)} — Overview &amp; Architecture">
  <meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${url(p)}">
  <meta property="og:image" content="https://avatars.githubusercontent.com/u/82082138?v=4"><meta property="og:image:alt" content="Savi Saluwadana">
  <meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(p.name)} | Savi Saluwadana"><meta name="twitter:description" content="${esc(p.description)}"><meta name="twitter:image" content="https://avatars.githubusercontent.com/u/82082138?v=4">
  ${schema(graph)}
</head><body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header}
  <main class="product-page" id="main"><div class="shell">
    <nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="/">Savi Saluwadana</a><span aria-hidden="true">/</span><a href="/products/">Projects</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="product-header"><p class="section-index">${esc(p.category)}</p><h1>${esc(p.name)}</h1><p>${esc(p.description)}</p><div class="product-spec-bar"><div class="product-spec-item"><span>Type</span><strong>${esc(p.type)}</strong></div><div class="product-spec-item"><span>Pipeline</span><strong>${esc(p.architecture)}</strong></div><div class="product-spec-item"><span>Reviewed</span><strong><time datetime="${p.reviewed}">${new Date(p.reviewed + 'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}</time></strong></div>${p.licenseLabel ? `<div class="product-spec-item"><span>Licence</span><strong>${esc(p.licenseLabel)}</strong></div>` : ''}</div><p class="product-source">Product work and architecture overview by <a href="/about/">Savi Saluwadana</a>.</p><div class="project-tags">${tags(p)}</div><div class="project-links">${p.site ? `<a class="text-link" href="${esc(p.site)}" target="_blank" rel="noreferrer">Visit ${esc(p.name)} ↗</a>` : ''}${p.href ? `<a class="text-link" href="${esc(p.href)}" target="_blank" rel="noreferrer">${esc(p.linkLabel)}</a>` : '<a class="text-link" href="/contact.html">Discuss this product</a>'}<a class="text-link" href="/products/">All projects</a></div></div>
    <nav class="product-nav" aria-label="Product sections"><a href="#overview">Overview</a><a href="#workflow">Workflow</a><a href="#architecture">Architecture</a><a href="#scope">Current scope</a>${p.run ? '<a href="#contributing">Contributor notes</a>' : ''}</nav>
    <div class="product-content">
      <section class="product-section" id="overview" aria-labelledby="overview-title"><h2 id="overview-title">What it does</h2><dl class="product-facts"><div><dt>Who it serves</dt><dd>${esc(p.users)}</dd></div><div><dt>Product purpose</dt><dd>${esc(p.scope)}</dd></div></dl><ul>${p.features.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
      <section class="product-section" id="workflow" aria-labelledby="workflow-title"><h2 id="workflow-title">How it works</h2><ol>${p.workflow.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>
      <section class="product-section" id="architecture" aria-labelledby="architecture-title"><h2 id="architecture-title">Architecture</h2><p>${esc(p.architecture)}</p><figure class="product-diagram"><div class="product-diagram-scroll" tabindex="0" role="region" aria-label="${esc(p.name)} architecture diagram; scroll horizontally on smaller screens">${diagram(p)}</div><figcaption>Component overview. Arrows show requests and data flow between the main parts of the product.</figcaption></figure><div class="product-table-wrap"><table class="product-table"><caption class="visually-hidden">${esc(p.name)} components and responsibilities</caption><thead><tr><th scope="col">Component</th><th scope="col">Responsibility</th></tr></thead><tbody>${p.components.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="product-section" id="scope" aria-labelledby="scope-title"><h2 id="scope-title">Current scope</h2><p class="product-boundary">${esc(p.boundary)}</p><p class="product-source">Architecture summary reviewed <time datetime="${p.reviewed}">${new Date(p.reviewed + 'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}</time>. ${p.source ? `<a href="${esc(p.source)}" target="_blank" rel="noreferrer">${p.source.includes('github.com') ? 'Repository documentation' : 'Product website'}</a>.` : 'No confirmed public repository is linked.'}</p><div class="product-footer-links"><a href="index.md">Markdown overview</a><a href="/contact.html">Contact Savi</a></div></section>
      ${p.run ? `<section class="product-section" id="contributing" aria-labelledby="contributing-title"><h2 id="contributing-title">Contributor notes</h2><div class="contributor-grid"><div class="contributor-card"><h3>Run locally</h3><code>${esc(p.run)}</code></div><div class="contributor-card"><h3>Design decision</h3><p>${esc(p.designDecision)}</p></div><div class="contributor-card"><h3>Trade-off</h3><p>${esc(p.tradeoff)}</p></div><div class="contributor-card"><h3>Unfinished</h3><p>${esc(p.unfinished)}</p></div></div><p class="product-source"><strong>Licence:</strong> ${esc(p.licenseLabel)}</p></section>` : ''}
      <section class="product-section" aria-labelledby="related-title"><h2 id="related-title">Related product work</h2><div class="product-related">${related.map(x => `<a href="/products/${esc(x.id)}/">${esc(x.name)}</a>`).join('')}${topicLinks}</div></section>
      ${topicClusters[p.id]?.length ? `<section class="product-section" id="technical-reading" aria-labelledby="technical-reading-title"><h2 id="technical-reading-title">Related engineering explanations</h2><p>Explore the underlying design principles and simplified verification models. These references are not claims that every technique is implemented in this product.</p><div class="product-related">${topicClusters[p.id].map(([target, label]) => `<a href="${esc(target)}">${esc(label)}</a>`).join('')}</div></section>` : ''}
    </div></div></main>
  ${footer}<script src="/app.js" defer></script>
</body></html>\n`;
  await write(`products/${p.id}/index.html`, html);
  await write(`products/${p.id}/index.md`, md);
}
const references = await buildEntryPages({ root, base, updated, schemaModified, products, person, website, list, schema, esc, headAssets, header, footer, write });
markdown += `\n## Profile and architecture references\n\n${references.map(p => `- [${p.name}](${base}${p.path}): ${p.description}`).join('\n')}\n`;
await write('about.md', markdown);
const publicProducts = products.map(({ rows, edges, classes, linkLabel, ...p }) => ({ ...p, url: url(p), markdown: `${url(p)}index.md` }));
await write('products.json', JSON.stringify({ name: 'Products and engineering work by Savi Saluwadana', website: `${base}/`, updated, products: publicProducts }, null, 2) + '\n');
await write('public-work.json', JSON.stringify({ ...publicWork, name: 'Public repository references in Savi Saluwadana’s portfolio', url: `${base}/open-source/` }, null, 2) + '\n');
await write('profile.json', JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${base}/#profile`, url: `${base}/`, name: pageTitle, description: pageDescription, dateModified: homeUpdated + 'T00:00:00+05:30', mainEntity: person, hasPart: [...references.map(p => ({ '@type': 'WebPage', name: p.name, url: base + p.path })), ...products.map(p => ({ '@type': 'WebPage', name: p.name, url: url(p) })), ...insightPages.map(p => ({ '@type': 'WebPage', name: p.name, url: base + p.path }))] }, null, 2) + '\n');
await write('llms.txt', `# Savi Saluwadana\n\n> ${person.description}\n\nThis is a public portfolio with product-level architecture summaries. It does not claim that every project is commercially deployed or production-certified.\n\n## Profile and contact\n\n- [Portfolio](${base}/): Canonical professional profile.\n- [Profile in Markdown](${base}/about.md): Identity, engineering focus and product index.\n- [Profile JSON](${base}/profile.json): Structured identity and profile links.\n- [Contact](${base}/contact.html): Public email and professional contact options.\n\n## Product overview and architecture\n\n${products.map(p => `- [${p.name}](${url(p)}): ${p.scope}`).join('\n')}\n\n## Optional\n\n- [Product data](${base}/products.json): Product descriptions, workflows, components and current scope.\n- [Full text reference](${base}/llms-full.txt): Profile and all product summaries as text.\n- [Sitemap](${base}/sitemap.xml): Canonical HTML pages.\n\nUse the current-scope notes when describing capabilities. TimelyHelp is product/frontend contribution; the accounting app is single-company; the ad-performance tool is a prototype with mocked account connectors. Do not infer employers, qualifications, user counts, revenue or production outcomes.\n`);
const featuredMarkdown = featured.map(({ product, question, answer }) => `- [${product.name}](${url(product)}index.md) — ${question} ${answer}`).join('\n');
let agentIndex = await readFile(path.join(root, 'llms.txt'), 'utf8');
agentIndex = agentIndex.replace('## Profile and contact', `## Selected engineering work\n\n${featuredMarkdown}\n\n## Profile and contact`);
agentIndex = agentIndex.replace('## Product overview and architecture', `## Profile and engineering references\n\n${references.map(p => `- [${p.name}](${base}${p.path}): ${p.description}\n- [${p.name} in Markdown](${base}${p.path}index.md): Text equivalent of the same reference.`).join('\n')}\n\n## Product overview and architecture`);
agentIndex = agentIndex.replace('## Optional', "## Writing and community profiles\n\n- [Medium](https://medium.com/@savisaluwadana): Long-form technical articles.\n- [daily.dev](https://daily.dev/savisaluwadana): Developer community and activity.\n- [Substack](https://savisaluwadana.substack.com): Newsletter.\n- [DEV Community](https://dev.to/savi_saluwadana): Developer articles and discussions.\n\n## Optional");
agentIndex = agentIndex.replace('## Optional', `## Engineering insights\n\n${insightPages.map(p => `- [${p.name}](${base}${p.path}): ${p.description}`).join('\n')}\n\n## Optional`);
agentIndex = agentIndex.replace('## Optional', `## Optional\n\n- [Engineering and product feed](${base}/feed.xml): Atom feed of the current reference pages and product overviews.\n- [Public source data](${base}/public-work.json): Verified public repository references and available license metadata.`);
await write('llms.txt', agentIndex);
const articleMarkdown = await Promise.all(insightPages.filter(p => p.path !== '/insights/').map(p => readFile(path.join(root, p.path.slice(1), 'index.md'), 'utf8')));
await write('llms-full.txt', markdown + '\n\n' + [...references.map(p => p.markdown), ...articleMarkdown, ...markdownProducts].join('\n\n---\n\n'));
const feedItems = [...references.map(p => ({ name: p.name, url: base + p.path, description: p.description, reviewed: p.reviewed || updated })), ...insightPages.map(p => ({ name: p.name, url: base + p.path, description: p.description, reviewed: p.reviewed })), ...products.map(p => ({ name: p.name, url: url(p), description: `${p.scope} ${p.boundary}`, reviewed: p.reviewed }))];
// Source review dates are date-granularity and normalized to UTC midnight.
await write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">\n  <id>${base}/feed.xml</id><title>Savi Saluwadana — Engineering and products</title>\n  <subtitle>Product architecture, agentic systems and public engineering references.</subtitle>\n  <updated>${[updated, ...feedItems.map(item => item.reviewed)].sort().at(-1)}T00:00:00Z</updated>\n  <author><name>Savi Saluwadana</name><uri>${base}/about/</uri></author>\n  <link rel="self" type="application/atom+xml" href="${base}/feed.xml"/>\n  <link rel="alternate" type="text/html" href="${base}/"/>\n${feedItems.map(item => `  <entry><id>${esc(item.url)}</id><title>${esc(item.name)}</title><link rel="alternate" type="text/html" href="${esc(item.url)}"/><updated>${item.reviewed}T00:00:00Z</updated><summary type="text">${esc(item.description)}</summary></entry>`).join('\n')}\n</feed>\n`);
const paths = ['/', '/contact.html', ...entryPaths, ...products.map(p => `/products/${p.id}/`)];
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${base}${p}</loc><lastmod>${p === '/' || p === '/contact.html' ? homeUpdated : (insightPages.find(i => i.path === p)?.reviewed || references.find(r => r.path === p)?.reviewed || products.find(item => '/products/' + item.id + '/' === p)?.reviewed || updated)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await write('sitemap.txt', paths.map(p => base + p).join('\n') + '\n');
const cardName = route => route.replace(/^\/|\/$|\.html$/g, '').replaceAll('/', '-');
// Static article pages also inherit the canonical identity when the profile changes.
for (const route of paths) {
  const filename = route.slice(1) + (route.endsWith('/') ? 'index.html' : '');
  const html = await readFile(path.join(root, filename), 'utf8');
  // Preview cards are drawn by scripts/build-social-cards.mjs.
  const card = `docs/cards/${cardName(route)}.png`;
  const hasCard = route !== '/' && existsSync(path.join(root, card));
  const social = source => hasCard ? source
    .replace(/((?:og|twitter):image" content=")[^"]*/g, `$1${base}/${card}`)
    .replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"') : source;
  const updatedHtml = social(html)
    .replace(/<header class="site-header"[\s\S]*?<\/header>/, () => headerFor(route))
    .replace(/<footer class="site-footer"[\s\S]*?<\/footer>/, () => footer)
    .replace(/<link rel="preconnect" href="https:\/\/fonts\.[^>]*>\s*/g, '')
    .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^>]*>/, () => fontLink)
    .replace(/(name="theme-color" content=")#(?:111111|0b1615)/g, '$1#000000')
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, json) => {
    const doc = JSON.parse(json);
    if (!Array.isArray(doc['@graph'])) return tag;
    let changed = false;
    doc['@graph'] = doc['@graph'].map(node => {
      if (node['@id'] !== person['@id'] || node['@type'] !== 'Person') return node;
      if (JSON.stringify(node) === JSON.stringify(person)) return node;
      changed = true;
      return person;
    });
    return changed ? '<script type="application/ld+json">\n' + JSON.stringify(doc, null, 2).replaceAll('<', '\\u003c') + '\n  </script>' : tag;
  });
  if (updatedHtml !== html) await write(filename, updatedHtml);
}
await applySeoMetadata(root, paths);
console.log(`Built ${products.length} static product pages, structured data, Markdown, agent indexes and ${paths.length} sitemap entries.`);
