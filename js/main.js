/* Mariam portfolio: shared header/footer, rendering, project dialog, form.
   Editable content lives in SITE below. */
(() => {
  const SITE = {
    nav: [['index.html', 'Home'], ['about.html', 'About'], ['work.html', 'Work'], ['contact.html', 'Contact']],
    services: [
      ['Social Media Strategy', 'Goals, audience and platform choices shaped into a plan that holds together.'],
      ['Social Media Management', 'Day-to-day publishing and channel upkeep, handled with care.'],
      ['Content Creation', 'Visuals, short-form video and copy built around the brand voice.'],
      ['Content Planning & Calendars', 'Clear calendars that keep posting consistent and purposeful.'],
      ['Community Management', 'Timely, human replies that turn followers into a community.'],
      ['Copywriting & Captions', 'Concise captions that sound like the brand, not a template.'],
      ['Analytics & Performance Reporting', 'Plain-language reports on what is working and what to change next.'],
      ['Digital Marketing', 'Campaign and channel tactics tied to the business goal.']
    ],
    platforms: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'X', 'Pinterest'],
    // Selected projects, built from the supplied profile screenshots.
    // Profile-level figures are reported exactly as captured; no dates are shown in the screenshots.
    projects: [
      {
        id: 1,
        title: 'Manihot Foods: From Local Seller to Visible TikTok Brand',
        brand: 'Manihot Foods',
        cat: 'Social media management · TikTok',
        services: 'Content direction, short-form video, profile optimisation',
        summary: 'A local tapioca business turned its TikTok into a clearer shopfront, using production, packaging and fulfilment content to make the brand easier to trust and buy from.',
        featured: true,
        stats: [['Followers', '16', '44'], ['Profile likes', '396', '1,489']],
        media: {
          before: { src: 'assets/images/manihot-foods-tiktok-before.jpg', alt: 'Manihot Foods TikTok profile before the project, showing 16 followers, 396 likes and a product-led video grid.' },
          after: { src: 'assets/images/manihot-foods-tiktok-after.jpg', alt: 'Manihot Foods TikTok profile after the project, showing 44 followers, 1,489 likes and videos of production, the shop and order packing.' }
        },
        sections: {
          overview: `Manihot Foods is a Nigerian tapioca brand selling premium, ready-to-cook tapioca granules to household and bulk buyers. This project focused on turning a small local TikTok presence into a more credible, active shopfront — one that showed how the product is made, packed and delivered, not just what it looks like on a shelf.`,
          brand: `Manihot Foods produces and sells premium tapioca granules, positioned as a convenient, ready-to-cook staple for homes and bulk buyers. The brand serves customers around Malete and Ilorin, with the later profile also listing Lagos and Kwara State, and handles both retail and bulk orders. Its audience is practical and local: people who already know tapioca and want a reliable supply, plus retailers and event buyers looking for consistent quality.`,
          challenge: `The earlier TikTok capture shows an account with 12 following, 16 followers and 396 likes. The grid is product-led, with packed tapioca, casual creator-style clips and a draft still in the profile. The offer is clear in the bio, but the page gives a new visitor little evidence of scale, process or reliability — the things a food buyer needs before ordering, especially in bulk.`,
          strategy: `The approach was to make the business visible behind the product. Content moved toward the realities of production and fulfilment: the work behind the pack, the shop environment, bulk packing and orders being prepared. The profile was also repositioned around a clearer retail-and-bulk proposition, with locations and a direct email contact kept prominent.`,
          execution: `The refreshed content mix used short-form video to show the product in context — from production and storefront shots to team members packing orders and branded thank-you bags. The visual language stayed simple and documentary, keeping the product and people at the centre rather than relying on polished studio assets. Pinned content and a clearer bio helped new visitors understand the offer quickly.`,
          outcome: `The later capture shows 44 followers and 1,489 profile likes, up from 16 followers and 396 likes in the earlier screenshot. Those are profile-level figures, not a per-post engagement rate, but they show a more active account and a larger visible audience. The content also gives prospective buyers a clearer view of how Manihot Foods operates and fulfils orders.`
        }
      },
      {
        id: 2,
        title: 'Maple Muse: Building Cravings and Credibility on TikTok',
        brand: 'Maple Muse',
        cat: 'Social media management · TikTok',
        services: 'Content refresh, social proof, short-form video',
        summary: 'A content refresh for a small-batch pancake brand, pairing product close-ups with reviews and relatable short-form video to build appetite and credibility.',
        featured: true,
        stats: [['Followers', '54', '58'], ['Profile likes', '581', '949']],
        media: {
          before: { src: 'assets/images/maple-muse-tiktok-before.jpg', alt: 'Maple Muse TikTok profile before the project, showing 54 followers, 581 likes and preparation and packaging videos.' },
          after: { src: 'assets/images/maple-muse-tiktok-after.jpg', alt: 'Maple Muse TikTok profile after the project, showing 58 followers, 949 likes and review-led and product-focused videos.' }
        },
        sections: {
          overview: `Maple Muse is a small-batch mini-pancake brand based in Ilorin, Nigeria, selling soft, fluffy pancakes for pickup and delivery. The project focused on giving the brand a stronger TikTok presence: sharper product presentation, more personality and content designed to turn cravings into orders.`,
          brand: `Maple Muse makes mini pancakes in formats suited to sharing, gifting and casual cravings. The brand sells directly to customers in Ilorin through pickup and delivery, with WhatsApp listed as its ordering contact. Its audience is local, food-led and social: younger buyers who discover products through short-form video and respond to visuals that make the product feel immediate and worth trying.`,
          challenge: `The earlier profile had 54 followers and 581 likes. The content was pleasant and product-focused, but it leaned heavily on preparation shots and packaging. There was limited social proof and little variety in the way the product was framed, so the account had to work harder to create a reason to follow, save or order.`,
          strategy: `The content direction shifted toward appetite, proof and relatability. Reviews and customer reactions were brought forward, product close-ups became more deliberate, and the feed introduced conversational hooks and lifestyle-led frames alongside the making process. The bio was rewritten around a clear promise — soft, fluffy, irresistible — with location, pickup and delivery details and a direct ordering call to action.`,
          execution: `The refreshed grid mixes short review-led posts, cinematic stills, close-up food shots and playful comparison content. Product packaging is shown clearly, but the feed also makes room for people, reactions and everyday contexts. The overall effect is less like a menu and more like a brand with a voice, while keeping ordering simple.`,
          outcome: `The later capture shows 58 followers and 949 profile likes, compared with 54 followers and 581 likes earlier — a modest follower increase and a 63% rise in total profile likes. The available evidence points to stronger engagement from the existing audience rather than a sudden reach spike, which is a credible early-stage result for a local food brand building recognition.`
        }
      },
      {
        id: 3,
        title: 'DewyStyleDiaries: Growing Modest Fashion Discovery on Pinterest',
        brand: 'DewyStyleDiaries',
        cat: 'Social media management · Pinterest',
        services: 'Profile strategy, visual direction, Pinterest discovery',
        summary: 'A Pinterest-led modest fashion account built around saveable outfit inspiration, with a sharper visual identity and a measurable lift in monthly views.',
        featured: true,
        stats: [['Followers', '69', '200'], ['Monthly views', '707K', '1.3M']],
        media: {
          before: { src: 'assets/images/dewystylediaries-pinterest-before.jpg', alt: 'DewyStyleDiaries Pinterest profile before the project, showing 69 followers and 707K monthly views.' },
          after: { src: 'assets/images/dewystylediaries-pinterest-after.jpg', alt: 'DewyStyleDiaries Pinterest profile after the project, showing 200 followers and 1.3M monthly views.' }
        },
        sections: {
          overview: `DewyStyleDiaries is a Pinterest account focused on modest fashion, beauty and student life. The project centred on turning a steady stream of outfit inspiration into a more coherent, discoverable profile — one that could grow monthly views and convert casual browsers into followers.`,
          brand: `DewyStyleDiaries curates modest fashion inspiration, styling ideas and beauty content for a young, style-conscious audience. The profile sits at the intersection of fashion, student life and practical styling, with an Instagram presence under aura_archives34. Pinterest is the primary discovery surface: users search for outfit ideas, save references and return to boards when they need inspiration.`,
          challenge: `The earlier screenshot shows 69 followers, 1 following and 707K monthly views. The account already had meaningful reach, but the profile description was long, the visual feed mixed formats and the proposition was harder to scan. The opportunity was not to chase reach from scratch, but to make the existing traffic easier to understand and follow.`,
          strategy: `The approach focused on Pinterest-native discovery: clear, saveable outfit imagery with a consistent modest-fashion point of view. The profile was simplified into a shorter, keyword-led description, and the pin mix moved toward polished full-look images, coordinated outfits and styling scenarios that translate well into saves and repeat visits.`,
          execution: `The refreshed feed uses studio and location imagery, full-body outfit shots and coordinated looks rather than a mix of unrelated formats. The visual identity is calmer and more editorial, with the clothing and styling doing the work. The profile also keeps the fashion, beauty and student-life positioning visible so new viewers understand the account quickly.`,
          outcome: `The later capture shows 200 followers and 1.3M monthly views, up from 69 followers and 707K monthly views. That is an increase of 131 followers and roughly 593K additional monthly views, with the platform-reported monthly views serving as a reach indicator rather than a follower metric. The profile retained its niche while becoming easier to discover and follow.`
        }
      }
    ],
    // PLACEHOLDER testimonials: replace with genuine client feedback only.
    testimonials: [
      { name: 'Maple Muse', role: 'Client', tag: 'Maple Muse', text: `Working with Maryam has honestly been such a great experience. She’s been one of the best people I’ve had the opportunity to work with. Beyond managing Maple Muse’s social media account, she brings fresh ideas, takes initiative and genuinely pays attention to the growth of the brand.

Her social media audit was insightful, and I’ve seen her suggestions translate into meaningful improvements in how my brand is presented online. I particularly appreciate how she doesn’t just wait for instructions but actively contributes ideas and looks for ways to make things better for Maple muse.

Maryam is creative, intentional, receptive to feedback and genuinely invested in delivering good results. Having someone who understands your brand vision and is willing to grow with your brand makes all the difference. I’m genuinely glad we got to work together.` },
      { name: 'Client name placeholder', role: 'Client role, business name', tag: 'Placeholder', text: 'Placeholder testimonial. Replace with genuine client feedback.' },
      { name: 'Client name placeholder', role: 'Client role, business name', tag: 'Placeholder', text: 'Placeholder testimonial. Replace with genuine client feedback.' }
    ],
    sections: [['overview', 'Project overview'], ['brand', 'The brand or business'], ['challenge', 'The challenge'], ['strategy', 'The strategy'], ['execution', 'Creative execution'], ['outcome', 'Outcome or results']]
  };

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const here = location.pathname.split('/').pop() || 'index.html';
  const linkHtml = ([href, label]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a>`;

  /* Shared header: glassmorphic top bar — MARIAM logo + "Let's work together" */
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <a class="logo" href="index.html" aria-label="MARIAM, home">MARIAM</a>
    <a class="btn btn-primary btn-sm" href="contact.html">Let's work together</a>`;
  document.body.insertBefore(header, $('main'));

  /* Links pill: Home, About, Work, Contact — centre bottom, glassmorphic */
  const nav = document.createElement('nav');
  nav.className = 'site-nav'; nav.id = 'site-nav'; nav.setAttribute('aria-label', 'Primary');
  nav.innerHTML = SITE.nav.map(linkHtml).join('');
  document.body.insertBefore(nav, $('main'));

  /* Shared footer with contact details. */
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="foot-grid">
        <div>
          <p class="foot-name">Sulaiman Mariam Opeyemi</p>
          <p>Social Media Manager &amp; Digital Marketing Specialist</p>
          <p class="tagline">Building connections. Creating impact. Growing brands.</p>
        </div>
        <nav aria-label="Footer">${SITE.nav.map(linkHtml).join('')}</nav>
        <div>
          <p class="foot-label">Contact</p>
          <p><a href="mailto:oniyepoopeyemi878@gmail.com">oniyepoopeyemi878@gmail.com</a></p>
          <p><a href="tel:+2348167706110">+234 816 770 6110</a></p>
        </div>
      </div>
      <p class="copy">&copy; <span data-year></span> Sulaiman Mariam Opeyemi. All rights reserved.</p>
    </div>`;
  $('main').after(footer);

  /* Rendering from SITE */
  const render = (name, html) => { const n = $(`[data-render="${name}"]`); if (n) n.innerHTML = html; };
  render('services', SITE.services.map(([t, d], i) => `<li class="service"><span class="svc-no">${pad(i + 1)}</span><h3>${t}</h3><p>${d}</p></li>`).join(''));
  render('platforms', SITE.platforms.map(p => `<li>${p}</li>`).join(''));
  const card = p => `
    <article class="project">
      <div class="project-media">
        ${['before', 'after'].map(key => `
          <figure class="shot">
            <img src="${p.media[key].src}" alt="${p.media[key].alt}" loading="lazy">
            <figcaption>${key === 'before' ? 'Before' : 'After'}</figcaption>
          </figure>`).join('')}
      </div>
      <p class="eyebrow">${p.cat}</p>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <ul class="project-stats" aria-label="Before and after results">
        ${p.stats.map(([label, before, after]) => `<li><span>${label}</span><strong>${before} <span aria-hidden="true">&rarr;</span> ${after}</strong></li>`).join('')}
      </ul>
      <p class="meta"><span>Services:</span> ${p.services}</p>
      <button class="link-btn" type="button" data-open="${p.id}">View case study</button>
    </article>`;
  render('featured', SITE.projects.filter(p => p.featured).map(card).join(''));
  render('gallery', SITE.projects.map(card).join(''));
  render('testimonials', SITE.testimonials.map(t => `
    <figure class="quote">
      <span class="tag">${t.tag || 'Placeholder'}</span>
      <blockquote>${t.text}</blockquote>
      <figcaption><strong>${t.name}</strong>${t.role}</figcaption>
    </figure>`).join(''));

  /* Project dialog (native <dialog>: focus trap, Esc to close) */
  const dlg = document.createElement('dialog');
  dlg.className = 'project-dialog';
  dlg.setAttribute('aria-labelledby', 'pd-title');
  dlg.innerHTML = `
    <div class="dlg-inner">
      <button class="dlg-close" type="button" aria-label="Close project">&times;</button>
      <p class="eyebrow" id="pd-cat"></p>
      <h2 id="pd-title"></h2>
      <div id="pd-body"></div>
    </div>`;
  document.body.append(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.dlg-close')) dlg.close(); });
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-open]');
    if (!btn) return;
    const p = SITE.projects.find(x => x.id === Number(btn.dataset.open));
    $('#pd-cat', dlg).textContent = p.cat;
    $('#pd-title', dlg).textContent = p.title;
    $('#pd-body', dlg).innerHTML = `
      <div class="case-media">
        ${['before', 'after'].map(key => `
          <figure class="case-shot">
            <figcaption>${key === 'before' ? 'Before' : 'After'}</figcaption>
            <a href="${p.media[key].src}" target="_blank" rel="noopener" aria-label="Open the full-size ${key} screenshot for ${p.brand}">
              <img src="${p.media[key].src}" alt="${p.media[key].alt}">
            </a>
          </figure>`).join('')}
      </div>
      <ul class="case-stats" aria-label="Before and after results">
        ${p.stats.map(([label, before, after]) => `<li><span>${label}</span><strong>${before} <span aria-hidden="true">&rarr;</span> ${after}</strong></li>`).join('')}
      </ul>
      ${SITE.sections.map(([key, label]) =>
        `<section><h3>${label}</h3><p>${p.sections[key]}</p></section>`).join('')}
    `;
    dlg.showModal();
  });

  /* Contact form: validation, then sends only if a form endpoint is configured.
     No success message is shown unless the server confirms receipt. */
  const form = $('#contact-form');
  if (form) {
    const status = $('#form-status');
    const rules = {
      name: [v => v.trim().length >= 2, 'Enter your full name.'],
      email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), 'Enter a valid email address, such as name@example.com.'],
      service: [v => v !== '', 'Choose the service you need.'],
      message: [v => v.trim().length >= 20, 'Add a little more detail (at least 20 characters).']
    };
    const fields = $$('input, select, textarea', form);
    const check = field => {
      const rule = rules[field.name];
      if (!rule) return true;
      const ok = rule[0](field.value);
      field.setAttribute('aria-invalid', String(!ok));
      $('#err-' + field.name, form).textContent = ok ? '' : rule[1];
      return ok;
    };
    const showStatus = (text, type) => { status.textContent = text; status.className = 'form-status ' + type; };
    fields.forEach(f => f.addEventListener('blur', () => check(f)));
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const valid = fields.map(check).every(Boolean);
      if (!valid) {
        fields.find(f => f.getAttribute('aria-invalid') === 'true').focus();
        return showStatus('Please correct the highlighted fields.', 'is-error');
      }
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        return showStatus('This form is not connected yet, so your message has not been sent. Please use the contact details on this page.', 'is-error');
      }
      showStatus('Sending…', 'is-pending');
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        showStatus('Thank you. Your message has been sent.', 'is-success');
      } catch {
        showStatus('Something went wrong and your message was not sent. Please try again.', 'is-error');
      }
    });
  }

  $$('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });
})();
