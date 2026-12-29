import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const origin = 'https://www.avunorstudio.store';
const lastmod = '2026-12-24';
let home = readFileSync('public/index.html', 'utf8');
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// Render real contact details into static HTML from public/config.js
const configuration = { window: {} };
runInNewContext(readFileSync('public/config.js', 'utf8'), configuration);
const business = configuration.window.AVUNOR_CONTACT || {};
const contactLinks = [];
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email || '')) {
  contactLinks.push(
    `<a class="button button-inverted" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(business.email)}" target="_blank" rel="noopener noreferrer" aria-label="Email ${escape(business.email)} via Gmail (opens in a new tab)">Email ${escape(business.email)}</a>`
  );
}
const phone = (business.whatsapp || '').replace(/[\s+()-]/g, '');
if (/^[1-9]\d{6,14}$/.test(phone)) {
  contactLinks.push(
    `<a class="button button-inverted-outline" href="https://wa.me/${phone}">WhatsApp ${escape(business.whatsapp)}</a>`
  );
}
if (contactLinks.length) {
  home = home.replace(/<div id="contact-links">[\s\S]*?<\/div>/, `<div id="contact-links">${contactLinks.join('')}</div>`);
}
writeFileSync('public/index.html', home);

const monolithMarkup = home.match(/<div class="monolith-stage"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/)?.[0];
const stageStart = home.indexOf('<div class="monolith-stage"');
const factsStart = home.indexOf('<dl class="hero-facts"');
let heroStageHtml = '';
if (stageStart !== -1 && factsStart !== -1) {
  // Extract the monolith-stage block cleanly
  const slice = home.slice(stageStart, factsStart).trim();
  // Remove trailing closing </div> of .hero-grid
  heroStageHtml = slice.replace(/<\/div>\s*$/, '').trim();
}

const pages = [
  {
    file: 'website-development.html',
    pillar: 'web',
    name: 'Website development',
    title: 'Website Development Services | AVUNOR',
    description: 'Custom website development for startups and businesses worldwide. AVUNOR creates responsive business websites and landing pages. Discuss your project.',
    headline: 'Website development for a clearer digital presence.',
    intro: 'A business website should help visitors understand what you do and take the next step. AVUNOR designs and develops responsive websites, storefronts, and landing pages for startups and businesses worldwide.',
    section: 'Give your business a fast, clear home online.',
    explanation: 'We start with your audience and the questions they need answered. That direction shapes the page structure, content hierarchy, semantic HTML, navigation, and calls to action, whether you are launching your first website or replacing an existing one.',
    offerings: [
      ['Business websites', 'Introduce your business, explain your services, and make contact details easy to find. We organise the essential information into clear pages and sections so visitors and search engines understand your offer immediately.'],
      ['Landing pages', 'Present a product, campaign, or service with a focused message and a clear next step. Content and layout are shaped around the enquiry or action you want visitors to take.'],
      ['Responsive development', 'Build layouts that adapt cleanly across phones, tablets, laptops, and desktop monitors. Navigation, typography, images, and forms are checked across screen sizes before launch.'],
    ],
    preparation: 'Share your business goals, target audience, existing website if you have one, brand assets, required pages, and reference sites you like. We use that brief to agree on the scope, milestones, and required content before engineering starts.',
    faqs: [
      ['Can you work with customers worldwide?', 'Yes. AVUNOR offers website development to customers worldwide. Communication arrangements and delivery milestones are agreed when the project is scoped.'],
      ['Can you redesign an existing website?', 'We can discuss a redesign around your current content, business needs, and the problems you want to solve. Share the current URL and the changes you have in mind.'],
      ['Will the website work on mobile?', 'Responsive layouts are part of our website development approach. The pages and key interactions are checked on phone, tablet, and desktop-sized screens.'],
      ['How are cost and delivery dates decided?', 'They depend on the required pages, design work, content, and functionality. We agree on the project scope before confirming a quotation and delivery plan.'],
    ],
  },
  {
    file: 'mobile-app-development.html',
    pillar: 'mobile',
    name: 'Mobile app development',
    title: 'Mobile App Development Services | AVUNOR',
    description: 'Mobile app development for startups and businesses worldwide. Plan, design, and build iOS and Android app experiences with AVUNOR. Discuss your idea.',
    headline: 'Mobile app development, useful from the first tap.',
    intro: 'Turn a service or product idea into an app experience people understand immediately. AVUNOR offers mobile app design and development for startups and businesses serving customers worldwide.',
    section: 'Start with the journey your users need.',
    explanation: 'An app begins with a clear purpose: who it helps, what they need to complete, and why mobile is the right place for that task. We map the essential journeys before defining screens and development scope.',
    offerings: [
      ['iOS and Android experiences', 'Define the platforms your audience uses and plan a consistent experience around them. The development approach is selected during scoping based on the app’s requirements and constraints.'],
      ['Booking and service apps', 'Plan journeys such as discovering a service, choosing a time, and managing a booking. We identify the screens, information, and business rules needed for the agreed workflow.'],
      ['Product design and development', 'Connect interface design with the functionality behind it. We work through screen flows, interactions, and required integrations, then build and test the agreed version of the app.'],
    ],
    preparation: 'Bring a description of the problem, your intended users, target platforms, essential features, and any existing systems the app must connect to. Sketches or an early prototype help clarify the first release.',
    faqs: [
      ['Can we start with a smaller first version?', 'Yes. We can define an initial version around the core user journey, separating essential features from ideas that can be considered after launch.'],
      ['Do you plan for both iOS and Android?', 'We discuss the platforms your customers need during discovery. The project scope defines which platforms are included and how the app will be developed for them.'],
      ['What needs to be tested before launch?', 'The agreed user journeys, navigation, forms, and integrations need validation, including relevant device and screen-size checks. Testing is planned around the app’s features.'],
      ['Can international businesses work with AVUNOR?', 'Yes. We work with customers worldwide, agreeing on project communication, requirements, and milestones at the start.'],
    ],
  },
  {
    file: 'saas-development.html',
    pillar: 'saas',
    name: 'SaaS development',
    title: 'SaaS Development Services | AVUNOR',
    description: 'SaaS development for startups and businesses worldwide. AVUNOR helps shape MVPs, dashboards, and business tools around real workflows. Discuss your product.',
    headline: 'SaaS development that makes complex work simpler.',
    intro: 'Build software around a problem worth solving. AVUNOR offers SaaS product design and development for startups and businesses worldwide, from an initial MVP to dashboards and focused business tools.',
    section: 'Define the product before expanding it.',
    explanation: 'A useful SaaS product connects customer needs with clear workflows and business rules. We help shape the first release around the work users need to complete rather than an unbounded feature list.',
    offerings: [
      ['MVP development', 'Identify the core customer problem and the smallest useful product scope. We turn those priorities into interface flows and an agreed implementation plan for the first release.'],
      ['Dashboards and business tools', 'Organise the information and actions users need in one interface. A dashboard helps people understand activity and take the next step within the workflows defined for your product.'],
      ['Product iteration', 'Use feedback from an existing version to decide what to improve next. We review usability issues, workflow changes, and additional features before defining the next development scope.'],
    ],
    preparation: 'Share the customer problem, intended users, essential workflows, business rules, and any existing product or prototype. Requirements for data, user access, and integrations should be discussed early so the scope is clear.',
    faqs: [
      ['What is included in a SaaS MVP?', 'That depends on the product. Discovery identifies the essential workflows and features needed for a useful first release; the agreed scope defines what will be built.'],
      ['Can you work on an existing SaaS product?', 'We can discuss improvements to an existing product after reviewing its current workflows, technical setup, and the changes you need.'],
      ['How are features prioritised?', 'We start with the tasks your users need to complete and the problem the product solves. Additional ideas can be grouped into later releases instead of expanding the initial build indefinitely.'],
      ['Do you offer SaaS development worldwide?', 'Yes. AVUNOR serves customers worldwide. Project communication and delivery milestones are agreed during scoping.'],
    ],
  },
];

const contact = home.match(/<section id="contact"[\s\S]*?<\/section>/)?.[0];
if (!contact) throw new Error('Missing shared contact section');

for (const page of pages) {
  const url = origin + '/' + page.file;
  let html = home
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(page.description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escape(page.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escape(page.description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escape(page.title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escape(page.description)}">`)
    .replace(/\s*<script src="reviews\.js" defer><\/script>/, '');

  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  // Remove homepage FAQPage before inserting service-specific entities
  graph['@graph'] = graph['@graph'].filter((item) => item['@type'] !== 'FAQPage');
  const webPage = graph['@graph'].find((item) => item['@type'] === 'WebPage');
  Object.assign(webPage, {
    '@id': url + '#webpage',
    url,
    name: page.title,
    description: page.description,
    dateModified: lastmod,
    mainEntity: { '@id': url + '#service' },
    breadcrumb: { '@id': url + '#breadcrumb' },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.service-detail-hero h1', '.service-lead', '.faq-list summary', '.faq-list details p'],
    },
  });
  graph['@graph'].push(
    {
      '@type': 'Service',
      '@id': url + '#service',
      name: page.name,
      serviceType: page.name,
      url,
      description: page.description,
      areaServed: 'Worldwide',
      provider: { '@id': origin + '/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AVUNOR Studio', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: page.name, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: page.faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }
  );

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(graph)}</script>`
  );

  const stageForPage = heroStageHtml.replace('data-default-pillar="web"', `data-default-pillar="${page.pillar}"`);
  const related = pages
    .filter((other) => other !== page)
    .map((other) => `<a class="related-service-link" href="${other.file}"><span>${other.name}</span><span aria-hidden="true">↗</span></a>`)
    .join('');

  const content = `<main id="main" class="service-detail">
    <section class="service-detail-hero">
      <div class="wrap">
        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
          <a href="/">AVUNOR Studio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${page.name}</span>
        </nav>
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="hero-kicker"><span class="hero-kicker-dot" aria-hidden="true"></span>AVUNOR Studio, for customers worldwide</p>
            <h1>${page.headline}</h1>
            <p class="service-lead">${page.intro}</p>
            <div class="hero-actions">
              <a class="button" href="#contact">Discuss your project</a>
              <a class="button button-outline" href="/#completed-projects">View shipped work</a>
            </div>
          </div>
          ${stageForPage}
        </div>
      </div>
    </section>

    <section class="section band-dark">
      <div class="wrap">
        <div class="section-header">
          <h2>${page.section}</h2>
          <p class="section-intro">${page.explanation}</p>
        </div>
        <div class="service-grid">
          ${page.offerings
            .map(
              ([title, description]) =>
                `<article class="service-card"><h3>${title}</h3><p>${description}</p></article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header">
          <h2>Bring your idea. We shape the scope together.</h2>
          <p class="section-intro">${page.preparation}</p>
        </div>
        <ol class="steps" data-process-grid>
          <li class="step-card" data-process-step><span class="step-number">01</span><h3>Discover</h3><p>Agree on your audience, business goals, and written project scope.</p></li>
          <li class="step-card" data-process-step><span class="step-number">02</span><h3>Design</h3><p>Map the key user journeys and review the monochrome or brand interface direction.</p></li>
          <li class="step-card" data-process-step><span class="step-number">03</span><h3>Build</h3><p>Develop and test the agreed features, sharing progress previews along the way.</p></li>
          <li class="step-card" data-process-step><span class="step-number">04</span><h3>Launch</h3><p>Verify across devices, deploy to production, and hand over the completed project.</p></li>
        </ol>
      </div>
    </section>

    <section class="section band-surface" id="service-faq">
      <div class="wrap">
        <div class="section-header">
          <h2>Common questions about ${page.name.toLowerCase()}.</h2>
          <p class="section-intro">Direct answers on scoping, delivery, and working with AVUNOR Studio worldwide.</p>
        </div>
        <div class="faq-list">
          ${page.faqs
            .map(
              ([question, answer], idx) =>
                `<details${idx === 0 ? ' open' : ''}><summary>${question}</summary><p>${answer}</p></details>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-header">
          <h2>Explore other AVUNOR services.</h2>
          <p class="section-intro">Every service follows the same clear scoping and direct-engineering process.</p>
        </div>
        <nav class="related-services-nav" aria-label="Related services">${related}</nav>
      </div>
    </section>

    ${contact}
  </main>`;

  html = html.replace(/<main id="main">[\s\S]*?<\/main>/, content);
  html = html.replaceAll('href="#" class="brand"', 'href="/" class="brand"');
  for (const anchor of ['services', 'products', 'completed-projects', 'projects', 'approach', 'faq', 'reviews']) {
    html = html.replaceAll(`href="#${anchor}"`, `href="/#${anchor}"`);
  }
  writeFileSync('public/' + page.file, html);
}

// Generate dedicated Products catalog page featuring ClientBrief
const productsPage = {
  file: 'products.html',
  name: 'Products',
  title: 'Products by AVUNOR Studio | ClientBrief',
  description:
    'Software products designed, built, and operated by AVUNOR Studio, featuring ClientBrief for solo freelancers — turn client calls and intake forms into source-cited project briefs and client approvals.',
  faqs: [
    [
      'What is ClientBrief and who is it built for?',
      'ClientBrief (https://www.clientbrief.online/) is an in-house SaaS product built and operated by AVUNOR Studio for solo freelancers. It turns a recorded discovery or kickoff call into a source-cited project brief the client can approve. A team can use an Agency workspace on the same product.',
    ],
    [
      'How does ClientBrief handle client approvals and privacy?',
      'The workspace owner shares a 7-day revocable review link locked to one saved brief version, with their name, logo, and accent color. Clients approve or leave section-level comments without creating an account. Recordings, full transcripts, and internal tasks stay in the workspace.',
    ],
    [
      'How much does ClientBrief cost?',
      'A new workspace starts with a 14-day free trial and 60 recording minutes, with no card required. Solo is US$12 per month for one owner and 200 minutes. Agency is US$29 per workspace per month for a shared team and 600 minutes.',
    ],
    [
      'Can AVUNOR Studio build a custom SaaS product like ClientBrief for our business?',
      'Yes. ClientBrief reflects the same architecture, interface craft, and product discipline we bring to client engagements. Reach out to discuss your SaaS MVP or workflow software scope.',
    ],
  ],
};

{
  const url = origin + '/' + productsPage.file;
  const showcaseMatch = home.match(/<article class="product-showcase"[\s\S]*?<\/article>/)?.[0];
  if (!showcaseMatch) throw new Error('Missing ClientBrief showcase block in public/index.html');
  const productShowcaseForPage = showcaseMatch.replace(
    '<a class="button button-outline" href="products.html">Product details</a>',
    '<a class="button button-outline" href="https://www.clientbrief.online/pricing" target="_blank" rel="noopener noreferrer">View pricing</a>'
  );

  let html = home
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(productsPage.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(productsPage.description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escape(productsPage.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escape(productsPage.description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escape(productsPage.title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escape(productsPage.description)}">`)
    .replace(/\s*<script src="reviews\.js" defer><\/script>/, '');

  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  graph['@graph'] = graph['@graph'].filter((item) => item['@type'] !== 'FAQPage');
  const webPage = graph['@graph'].find((item) => item['@type'] === 'WebPage');
  Object.assign(webPage, {
    '@id': url + '#webpage',
    url,
    name: productsPage.title,
    description: productsPage.description,
    dateModified: lastmod,
    mainEntity: { '@id': origin + '/#clientbrief' },
    breadcrumb: { '@id': url + '#breadcrumb' },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.service-detail-hero h1', '.service-lead', '.faq-list summary', '.faq-list details p'],
    },
  });
  graph['@graph'].push(
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AVUNOR Studio', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: productsPage.name, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': url + '#faq',
      mainEntity: productsPage.faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }
  );

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(graph)}</script>`
  );

  const productsContent = `<main id="main" class="service-detail">
    <section class="service-detail-hero">
      <div class="wrap">
        <nav class="breadcrumb-nav" aria-label="Breadcrumb">
          <a href="/">AVUNOR Studio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Products</span>
        </nav>
        <div class="hero-copy">
          <p class="hero-kicker"><span class="hero-kicker-dot" aria-hidden="true"></span>In-house software by AVUNOR Studio</p>
          <h1>Software products built and operated by AVUNOR Studio.</h1>
          <p class="service-lead">Alongside custom client builds, we design, engineer, and run our own focused SaaS tools built around real operational workflows.</p>
          <div class="hero-actions">
            <a class="button" href="https://www.clientbrief.online/" target="_blank" rel="noopener noreferrer">Open ClientBrief <span aria-hidden="true">↗</span></a>
            <a class="button button-outline" href="#contact">Build a custom SaaS with us</a>
          </div>
        </div>
      </div>
    </section>

    <section id="clientbrief" class="section band-surface" aria-labelledby="clientbrief-page-heading">
      <div class="wrap">
        <div class="section-header">
          <div>
            <h2 id="clientbrief-page-heading">ClientBrief</h2>
            <p class="section-intro">A workspace for solo freelancers. A team can upgrade the same workspace to Agency. Live at clientbrief.online.</p>
          </div>
          <a class="section-meta-link" href="https://www.clientbrief.online/how-it-works" target="_blank" rel="noopener noreferrer">See how it works ↗</a>
        </div>
        ${productShowcaseForPage}
      </div>
    </section>

    <section class="section band-dark" aria-labelledby="cb-capabilities-heading">
      <div class="wrap">
        <div class="section-header">
          <h2 id="cb-capabilities-heading">Designed for a freelancer’s client handoff, not a raw meeting dump.</h2>
          <p class="section-intro">Every requirement links back to an exact transcript timestamp or intake answer, and clients only see explicitly shared versions.</p>
        </div>
        <div class="service-grid">
          <article class="service-card">
            <h3>Transcription &amp; verification</h3>
            <p>Upload MP3, WAV, M4A, MP4, or WebM calls up to 250 MB and 60 minutes with fixed English or automatic multi-language detection. Review speakers and jump to exact timestamps before generating outputs.</p>
          </article>
          <article class="service-card">
            <h3>Source-cited briefs &amp; scope tracking</h3>
            <p>Generate editable project briefs, decisions, action items, and follow-up drafts from a specialty template. Diff saved versions, search project memory, and compare later calls against approved baselines.</p>
          </article>
          <article class="service-card">
            <h3>White-label approvals &amp; exports</h3>
            <p>Share 7-day revocable links under your name, logo, and accent color. Collect section-level client comments and sign-offs without requiring client accounts, then export Branded Brief PDFs, Change Order PDFs, Markdown, CSV, or TXT.</p>
          </article>
        </div>

        <div class="scope-matrix-wrap">
          <div class="scope-matrix-head">
            <h3>ClientBrief plans &amp; workspace limits</h3>
            <p>Solo is one owner. Agency is a shared workspace, not a per-seat fee.</p>
          </div>
          <div class="table-scroll">
            <table class="scope-table">
              <thead>
                <tr>
                  <th scope="col">Plan</th>
                  <th scope="col">Price</th>
                  <th scope="col">Recording allowance</th>
                  <th scope="col">Included</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Free trial</th>
                  <td data-label="Price">US$0 for 14 days (no card required)</td>
                  <td data-label="Recording allowance">60 shared minutes across the workspace</td>
                  <td data-label="Included">Full workflow: multi-language transcription, cited briefs, version diffs, custom templates, 7-day white-label approval links, and exports.</td>
                </tr>
                <tr>
                  <th scope="row">Solo</th>
                  <td data-label="Price">US$12 / month</td>
                  <td data-label="Recording allowance">200 minutes per monthly term</td>
                  <td data-label="Included">One owner, specialty templates, cited briefs, client approval links, and Change Order PDFs.</td>
                </tr>
                <tr>
                  <th scope="row">Agency Workspace</th>
                  <td data-label="Price">US$29 per workspace / month</td>
                  <td data-label="Recording allowance">600 shared minutes per monthly term</td>
                  <td data-label="Included">Multiple agency seats, white-label portals, Branded Brief &amp; Change Order PDFs, project memory search, and scope-change tracking.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="cb-workflow-heading">
      <div class="wrap">
        <div class="section-header">
          <h2 id="cb-workflow-heading">From discovery recording to signed-off brief.</h2>
          <p class="section-intro">Four checkpoints keep internal review separate from client-visible deliverables.</p>
        </div>
        <ol class="steps" data-process-grid>
          <li class="step-card" data-process-step><span class="step-number">01</span><h3>Upload or collect intake</h3><p>Add a recorded client call up to 250 MB / 60 minutes alongside optional pre-call client intake answers.</p></li>
          <li class="step-card" data-process-step><span class="step-number">02</span><h3>Verify transcript</h3><p>Search speakers and phrases, play audio from any cited timestamp, and save speaker or wording fixes first.</p></li>
          <li class="step-card" data-process-step><span class="step-number">03</span><h3>Draft &amp; diff versions</h3><p>Generate source-cited briefs from a template, edit them before sharing, and inspect inline diffs across saved versions.</p></li>
          <li class="step-card" data-process-step><span class="step-number">04</span><h3>Approve &amp; export</h3><p>Share a 7-day revocable white-label link for section comments and client approval, then export branded PDFs.</p></li>
        </ol>
      </div>
    </section>

    <section class="section band-surface" id="product-faq">
      <div class="wrap">
        <div class="section-header">
          <h2>Common questions about ClientBrief.</h2>
          <p class="section-intro">Direct answers on workflow, client privacy, pricing, and custom SaaS builds.</p>
        </div>
        <div class="faq-list">
          ${productsPage.faqs
            .map(
              ([question, answer], idx) =>
                `<details${idx === 0 ? ' open' : ''}><summary>${question}</summary><p>${answer}</p></details>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${contact}
  </main>`;

  html = html.replace(/<main id="main">[\s\S]*?<\/main>/, productsContent);
  html = html.replaceAll('href="#" class="brand"', 'href="/" class="brand"');
  for (const anchor of ['services', 'products', 'completed-projects', 'projects', 'approach', 'faq', 'reviews']) {
    html = html.replaceAll(`href="#${anchor}"`, anchor === 'products' ? 'href="#clientbrief"' : `href="/#${anchor}"`);
  }
  writeFileSync('public/' + productsPage.file, html);
}

// 1. Sitemap (five canonical HTML URLs with lastmod freshness)
const urls = [origin + '/', ...pages.map((page) => origin + '/' + page.file), origin + '/' + productsPage.file];
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);

// 2. Machine-readable /services.md (Markdown mirror for AI agents & content negotiation)
const servicesMd = `# AVUNOR Studio — Services & Scoping Guide

> AVUNOR Studio ("Your vision. Built.") is a design and marketing studio founded by Sai Sharaan serving startups and businesses worldwide. We design and build custom websites, iOS and Android mobile apps, and focused SaaS MVPs from written scope to launch.

- Canonical website: ${origin}/
- Disambiguation: Independent studio based in India (avunorstudio.store); unrelated to avunor.com (Taiwan) and Avinor (Norway).
- Email: ${business.email || 'avunorstudio@gmail.com'}
- WhatsApp / Phone: ${business.whatsapp || '+91 94420 41516'}
- GitHub: https://github.com/Avunor-studio
- Repository: https://github.com/Avunor-studio/website
- Area served: Worldwide (remote collaboration)
- Last updated: ${lastmod}

## Core Services

| Discipline | Best suited for | Core deliverables | Starting inputs |
| --- | --- | --- | --- |
| Website development | Businesses launching online, refreshing a site, or opening a storefront | Information architecture, responsive pages, SEO metadata, structured data, deployment | Goals, required pages, existing URL, brand assets |
| Mobile app development | Service businesses and startups delivering recurring tasks on phones | Mapped screen flows, mobile UI, core integrations, device testing | Audience, iOS/Android priority, core user journey |
| SaaS development | Founders validating an MVP or teams replacing spreadsheets with dedicated tools | First-release workflow architecture, role-based dashboards, iterative engineering | Customer problem, user roles, data rules, prototype |

${pages
  .map(
    (page) => `## ${page.name}

URL: ${origin}/${page.file}

${page.intro}

${page.offerings.map(([title, desc]) => `- **${title}**: ${desc}`).join('\n')}

**How to prepare:** ${page.preparation}`
  )
  .join('\n\n')}

## Studio Products

- **ClientBrief** (Live, Built & Operated by AVUNOR Studio): Workspace for solo freelancers that turns recorded client calls and intake forms into source-cited project briefs, version diffs, scope-change comparisons, and client approvals. A team can use an Agency workspace on the same product — https://www.clientbrief.online/ (Overview: ${origin}/products.html)

## Shipped Client Work

- **Anime Max** (Completed, Live): E-commerce store for anime merchandise, figurines, and collectibles — https://www.animemax.shop/
- **AstroVision** (Completed, Live): Custom astrology website — https://www.astrovision.world/
- **SSM Transport** (Completed, Live): Tipper transport and building materials supply website — https://ssm-transport.in/

Note: Concept explorations shown on the homepage (Form Studio, Dayly, Pulse) are illustrative design studies and are explicitly labelled separately from client work.

## Pricing & Scoping Policy

AVUNOR Studio quotes every project from a written scope agreed during discovery rather than fixed generic tiers. Share your goals, required pages or user journeys, integrations, and timeline via email (${business.email || 'avunorstudio@gmail.com'}) or WhatsApp (${business.whatsapp || '+91 94420 41516'}) to receive scoping questions, milestones, and a written quotation before development begins.
`;
writeFileSync('public/services.md', servicesMd);

// 3. /llms.txt (llmstxt.org compliant directory for AI systems)
const llmsTxt = `# AVUNOR Studio

> AVUNOR Studio is a design and marketing studio building custom websites, iOS and Android mobile apps, and focused SaaS MVPs from written scope to launch. Tagline: "Your vision. Built."

## Primary Pages

- [Home](${origin}/): Overview of AVUNOR Studio, core disciplines, service comparison matrix, shipped client work, process, and direct-answer FAQs.
- [Website Development](${origin}/website-development.html): Custom business websites, landing pages, and responsive web development worldwide.
- [Mobile App Development](${origin}/mobile-app-development.html): iOS and Android product design, booking and service apps, and focused first releases.
- [SaaS Development](${origin}/saas-development.html): MVP product development, operational dashboards, and workflow iteration.
- [Studio Products](${origin}/products.html): In-house software built and operated by AVUNOR Studio, featuring ClientBrief (https://www.clientbrief.online/).

## Machine-Readable Resources

- [Services & Scoping Guide (Markdown)](${origin}/services.md): Plain-Markdown overview of services, deliverables, real client work, and scoping policy.
- [Full Site Knowledge Bundle](${origin}/llms-full.txt): Complete site copy, service specifications, and all FAQs in one plain-text Markdown file.
- [AI Catalog](${origin}/.well-known/ai-catalog.json): Structured manifest of AVUNOR Studio's agent-readable endpoints.
- [XML Sitemap](${origin}/sitemap.xml): Canonical indexable HTML URLs.

## Verified Business Facts

- Name: AVUNOR Studio (also known as AVUNOR)
- Disambiguation: Independent design and marketing studio founded by Sai Sharaan in India (avunorstudio.store); unrelated to avunor.com (Taiwan) and Avinor (Norway).
- Area served: Worldwide
- Email: ${business.email || 'avunorstudio@gmail.com'}
- Phone / WhatsApp: ${business.whatsapp || '+91 94420 41516'}
- In-house SaaS product: ClientBrief (https://www.clientbrief.online/) — workspace for solo freelancers that turns calls and intake into source-cited briefs and client approvals. Teams can use an Agency workspace on the same product
- Live client project: Anime Max (https://www.animemax.shop/) — completed anime merchandise e-commerce store
- Live client project: AstroVision (https://www.astrovision.world/) — completed astrology website
- Live client project: SSM Transport (https://ssm-transport.in/) — completed tipper transport and building materials supply website
- GitHub: https://github.com/Avunor-studio
- Repository: https://github.com/Avunor-studio/website
- Last updated: ${lastmod}
`;
writeFileSync('public/llms.txt', llmsTxt);

// 4. /llms-full.txt (Single-request complete knowledge bundle)
const homeFaqGraph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find(
  (item) => item['@type'] === 'FAQPage'
);
const homeFaqsMd = (homeFaqGraph?.mainEntity || [])
  .map((q) => `### ${q.name}\n\n${q.acceptedAnswer.text}`)
  .join('\n\n');

const serviceFaqsMd = pages
  .map(
    (page) =>
      `## ${page.name} — FAQs\n\n${page.faqs.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}`
  )
  .join('\n\n');

const llmsFullTxt = `${servicesMd}

## Studio Process

1. **Discover**: Review business goals, audience, and constraints, then agree on a written scope and milestone schedule.
2. **Design**: Map essential user journeys and shape high-contrast interfaces before engineering begins.
3. **Build**: Engineer the agreed features cleanly, sharing working progress previews at each milestone.
4. **Launch**: Verify responsive layouts, technical SEO, and core user journeys across devices, then deploy and hand over full access.

## Homepage FAQs

${homeFaqsMd}

${serviceFaqsMd}
`;
writeFileSync('public/llms-full.txt', llmsFullTxt);

// 5. /.well-known/ai-catalog.json (AgentReady AI Catalog manifest)
mkdirSync('public/.well-known', { recursive: true });
const aiCatalog = {
  schema_version: '0.1',
  name: 'AVUNOR Studio',
  url: origin + '/',
  description: 'Design and marketing studio building custom websites, mobile apps, and SaaS MVPs from written scope to launch for startups and businesses worldwide.',
  updated: lastmod,
  contact: {
    email: business.email || 'avunorstudio@gmail.com',
    telephone: '+919442041516',
  },
  resources: [
    { type: 'llms-txt', url: origin + '/llms.txt', media_type: 'text/plain' },
    { type: 'llms-full-txt', url: origin + '/llms-full.txt', media_type: 'text/plain' },
    { type: 'markdown-mirror', url: origin + '/services.md', media_type: 'text/markdown' },
    { type: 'sitemap', url: origin + '/sitemap.xml', media_type: 'application/xml' },
  ],
  pages: urls.map((u) => ({ url: u, media_type: 'text/html' })),
};
writeFileSync('public/.well-known/ai-catalog.json', JSON.stringify(aiCatalog, null, 2) + '\n');

console.log('Generated three service pages, products page, five-page sitemap, llms.txt, llms-full.txt, services.md, and .well-known/ai-catalog.json.');
