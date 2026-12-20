const A='assets/images/';
const phone='+1 557 234 1279';
const tel='tel:+15572341279';
const email='admin@t1energysolarllc.com';
const map='https://www.google.com/maps/search/?api=1&query=2116+E+FAIR+AVE+SAINT+LOUIS+MO+63107';
const links=[['About','about.html'],['Services','services.html'],['Resources','resources.html'],['Service & Repair','service.html'],['Contact','contact.html']];
const pageFile=(()=>{const f=location.pathname.split('/').pop();return f||'index.html';})();

const iconPaths={
  phone:'<path d="M6.6 3.8h2.1l1.5 3.9-2 1.2a10.6 10.6 0 0 0 6.9 6.9l1.2-2 3.9 1.5v2.1a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  pin:'<path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
  battery:'<rect x="2.5" y="7.5" width="15" height="9" rx="2"/><path d="M20.5 10v4"/><path d="m10.5 9-2 3h3l-2 3"/>',
  building:'<path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21"/><path d="M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21"/><path d="M8 8h3M8 12h3M8 16h3M2.5 21h19"/>',
  wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L4 17l3 3 5.5-5.5a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.8-.7-.7-2.8 2.6-2.6Z"/>',
  check:'<path d="m5 12.5 4.2 4.2L19 7"/>',
  shield:'<path d="M12 3 5 5.5v5.6c0 4.2 2.9 7.6 7 9.4 4.1-1.8 7-5.2 7-9.4V5.5L12 3Z"/><path d="m9 11.5 2 2 4-4"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  leaf:'<path d="M20 4C10 4 4 9 4 16c0 2 .5 3.5 1 4 3-6 7-8 12-9-4 2-7 5-8.5 10C15 21 20 15 20 4Z"/>'
};
const icon=(name)=>{
  const path=iconPaths[name];
  return path?`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`:'';
};
const arrow=icon('arrow');
const call=(cls='')=>`<a class="button ${cls}" href="${tel}">${icon('phone')}<span>${phone}</span></a>`;
const eyebrow=(text)=>`<p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>${text}</p>`;
const image=(file,alt,cls='',eager=false)=>`<img src="${A+file}" alt="${alt}"${cls?` class="${cls}"`:''}${eager?' fetchpriority="high"':' loading="lazy"'} decoding="async">`;

const header=()=>`<header class="site-header" id="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="T1 Energy Solar LLC home">
      <span class="brand-logo"><img src="assets/logo.png" alt="T1 Energy Solar LLC"></span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      ${links.map(([n,h])=>`<a href="${h}"${pageFile===h?' class="active" aria-current="page"':''}>${n}</a>`).join('')}
      ${call('nav-mobile-call')}
    </nav>
    <div class="header-actions">${call('nav-call')}<button type="button" class="menu-button" id="menu-button" aria-label="Open menu" aria-controls="site-nav" aria-expanded="false"><span></span></button></div>
  </div>
</header>`;

const footer=()=>`<footer class="site-footer">
  <div class="wrap footer-top">
    <div class="footer-brand">
      <span class="brand-logo"><img src="assets/logo.png" alt="T1 Energy Solar LLC"></span>
      <p class="footer-tag">Powering a brighter future.</p>
      <p class="footer-blurb">Solar, storage, and service based in Saint Louis, Missouri. One local team from the first conversation to long-term support.</p>
    </div>
    <div class="footer-col"><h3>Explore</h3><ul>${links.map(([n,h])=>`<li><a href="${h}">${n}</a></li>`).join('')}</ul></div>
    <div class="footer-col"><h3>Reach us</h3><ul><li><a href="${map}" target="_blank" rel="noreferrer">2116 E Fair Ave<br>Saint Louis, MO 63107</a></li><li><a href="${tel}">${phone}</a></li><li><a href="mailto:${email}">${email}</a></li></ul></div>
    <div class="footer-col footer-mini"><h3>Ready to start?</h3><p>Tell us about your roof, your power bill, and what you want out of a system.</p>${call('lime')}</div>
  </div>
  <div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} T1 Energy Solar LLC</span><span>Solar · Storage · Service</span><span>Saint Louis, MO</span></div>
</footer>`;

const pageHero=(eyebrowText,title,copy)=>`<section class="page-hero"><div class="wrap page-hero-inner"><div>${eyebrow(eyebrowText)}<h1>${title}</h1><p class="lead">${copy}</p></div><div class="page-hero-mark" aria-hidden="true">✳</div></div></section>`;

const services=[
  {title:'Residential Solar',kicker:'For your home',file:'residential.jpg',alt:'Rooftop solar array on a hillside home',short:'A system sized around your roof, your usage, and your budget — built to lower your power bill for decades.',body:'We start with your utility bills and a full site assessment: roof condition, shading, orientation, and your main panel. You get a layout, a production estimate, and an itemized price before anyone climbs a ladder.',points:['Site assessment and shade analysis','Permitting and interconnection handled','Roof and electrical planning']},
  {title:'Energy Storage',kicker:'Backup power',file:'storage.jpg',alt:'Home battery unit mounted in a garage',short:'Batteries that bank your daytime production so the lights, the fridge, and the well pump keep running.',body:'Storage turns your array into a backup source. We size the system around the loads you actually care about and wire a protected subpanel so essentials stay on when the grid goes down.',points:['Whole-home or essential-loads backup','Solar-coupled or standalone','Monitoring set up before we leave']},
  {title:'Commercial Solar',kicker:'For your business',file:'commercial.jpg',alt:'Commercial rooftop solar array',short:'Right-sized arrays for businesses, farms, and public facilities that trim operating costs year after year.',body:"For businesses, farms, and public facilities, we model production against your rate schedule and build a phased plan that fits your capital timeline and your roof's remaining life.",points:['Rate-schedule production modeling','Flat-roof, ground-mount, and canopy','Coordination with GCs and engineers']}
];

const posts=[
  ['blog-1.jpg','Getting Started','How much can a Missouri roof really produce?','Panels run on daylight. Here is what a realistic annual estimate looks like for a local roof.','June 12, 2026'],
  ['blog-2.jpg','Post-Install Tips','What your inverter is telling you','Reading production data, spotting an underperforming string, and knowing when to call for service.','May 6, 2026'],
  ['blog-3.jpg','Maintenance','How often should panels be cleaned?','With months between rains, dust and pollen build up on the glass and quietly shave output.','April 3, 2026'],
  ['gallery-barn.jpg','Solar Projects','A barn roof that pays for itself','How an agricultural metal roof became one of the simplest arrays we have built.','March 18, 2026'],
  ['gallery-ground.jpg','Getting Started','When a ground mount beats a rooftop','Shading, roof age, and acreage all point some properties toward a ground-mounted array.','February 11, 2026'],
  ['gallery-office.jpg','Commercial','Sizing an array to a business rate schedule','Demand charges change the math. Here is how we model commercial savings.','January 22, 2026']
];

const facts=[
  ['01','Design first','A plan built around your roof, usage, and budget — not a one-size box.'],
  ['02','One team','From assessment and permitting through installation and service.'],
  ['03','Local roots','Based in Saint Louis and familiar with local utilities and inspectors.']
];

const steps=[
  ['01','Assess','We review your roof, shading, panel, and utility usage, then tell you what actually makes sense.'],
  ['02','Design','You receive a clear layout, a production estimate, and an itemized proposal before work begins.'],
  ['03','Build','Permits, installation, and inspection are coordinated by one accountable team.'],
  ['04','Support','Monitoring and service stay with us for the life of your system.']
];

const tickerItems=['Residential Solar','Energy Storage','Commercial Solar','Service & Repair','Saint Louis, MO'];
const tickerRun=()=>tickerItems.map(t=>`<span>${t}</span><i aria-hidden="true">✳</i>`).join('');
const ticker=()=>`<div class="ticker" aria-hidden="true"><div class="ticker-track">${tickerRun()+tickerRun()}</div></div>`;

const postCards=(items)=>items.map(([file,cat,title,excerpt,date])=>`<article class="post">
  <div class="post-media">${image(file,title)}<span class="post-cat">${cat}</span></div>
  <div class="post-body"><h3>${title}</h3><p>${excerpt}</p><div class="post-meta"><time>${date}</time><span class="post-mark" aria-hidden="true">✳</span></div></div>
</article>`).join('');

const processSection=(eyebrowText='How it works',title='From first call to first kilowatt.',note='A straightforward process with one accountable team at every step.')=>`<section class="section section-dark"><div class="wrap section-head"><div class="section-head-copy">${eyebrow(eyebrowText)}<h2>${title}</h2></div><p class="section-head-note">${note}</p></div><div class="wrap steps">${steps.map(([n,t,d])=>`<div class="step"><span class="step-num">${n}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>`;

const ctaBlock=(title='Ready to power your next step?',copy='Call and tell us about your roof, your power bill, and what you want out of a system. We will come back with a clear, itemized proposal.')=>`<section class="section"><div class="wrap"><div class="cta-panel">${eyebrow('Talk to a real person')}<h2>${title}</h2><p>${copy}</p><div class="cta-actions">${call('lime')}<a class="button ghost-light" href="contact.html">Contact us ${arrow}</a></div></div></div></section>`;

const home=()=>`<section class="hero"><div class="wrap hero-grid">
  <div class="hero-copy">
    ${eyebrow('Solar · Storage · Service — Saint Louis, MO')}
    <h1>Clean energy,<br><span class="hl">built to last.</span></h1>
    <p class="lead">Residential solar, battery storage, and service from a local team that answers the phone and stands behind the work.</p>
    <div class="hero-actions">${call()}<a class="button ghost" href="services.html">Explore services ${arrow}</a></div>
    <div class="hero-proof"><div><b>One team</b><span>Design → install → service</span></div><div><b>Local</b><span>Saint Louis, Missouri</span></div><div><b>Honest</b><span>Clear, itemized proposals</span></div></div>
  </div>
  <div class="hero-visual">
    <figure class="hero-frame">${image('hero-solar.jpg','Rooftop solar panels at sunset above evergreen trees and a coastal bay','',true)}</figure>
    <div class="hero-sticker"><span class="sticker-icon">${icon('sun')}</span><p>Powering a<br>brighter future</p></div>
    <div class="hero-note"><span class="mono">Since day one</span><p>Built with integrity &amp; craftsmanship.</p></div>
  </div>
</div></section>
${ticker()}
<section class="section"><div class="wrap split-head">
  <div class="split-head-copy">${eyebrow('Who we are')}<h2>Your neighbors in energy.</h2></div>
  <div class="split-head-body"><p class="lead">T1 Energy Solar LLC is a Saint Louis–based team helping homeowners and businesses explore solar, storage, and service options that fit their property.</p><p class="muted">Every property is different, so a useful conversation starts with your goals, your roof or site, and your electricity needs. We keep the advice practical and the numbers honest.</p><a class="text-link" href="about.html">More about us ${arrow}</a></div>
</div>
<div class="wrap facts">${facts.map(([n,t,d])=>`<div class="fact"><span class="fact-num">${n}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>
</section>
<section class="section section-tight"><div class="wrap section-head"><div class="section-head-copy">${eyebrow('What we do')}<h2>Three ways to put the sun to work.</h2></div><a class="text-link" href="services.html">All services ${arrow}</a></div>
<div class="wrap bento">${services.map((s,i)=>`<a class="bento-card${i===0?' main':''}" href="services.html">${image(s.file,s.alt)}<div class="bento-body"><span class="bento-num">0${i+1}</span><h3>${s.title}</h3><p>${s.short}</p><span class="bento-arrow" aria-hidden="true">${arrow}</span></div></a>`).join('')}</div>
</section>
${processSection()}
<section class="section"><div class="wrap section-head"><div class="section-head-copy">${eyebrow('Recent projects')}<h2>Work from around Saint Louis.</h2></div><a class="text-link" href="resources.html">Project stories ${arrow}</a></div>
<div class="wrap gallery-grid">
  <figure class="gallery-item g-tall">${image('gallery-crew.jpg','Installers mounting solar panels on a residential roof')}<figcaption>Installers mounting panels on a roof</figcaption></figure>
  <figure class="gallery-item g-wide">${image('gallery-barn.jpg','Solar panels on a red barn roof')}<figcaption>Solar panels on a red barn roof</figcaption></figure>
  <figure class="gallery-item">${image('gallery-ground.jpg','Ground-mounted solar array')}<figcaption>Ground-mounted solar array</figcaption></figure>
  <figure class="gallery-item">${image('gallery-office.jpg','Office building with rooftop solar')}<figcaption>Rooftop solar on an office building</figcaption></figure>
  <figure class="gallery-item g-wide">${image('residential.jpg','Rooftop solar array on a hillside home')}<figcaption>Residential rooftop array</figcaption></figure>
</div></section>
<section class="section manifesto"><div class="wrap">${eyebrow('What we stand for')}<div class="manifesto-grid">
  <article class="manifesto-item"><h2>integrity <span>✳</span></h2><p>Straight answers, honest numbers, and a proposal you can actually read. If solar is not right for your property, we will tell you.</p></article>
  <article class="manifesto-item"><h2>craftsmanship <span>✳</span></h2><p>Clean conduit runs, watertight roof penetrations, and labeled equipment. The work behind the panels is the work that lasts.</p></article>
</div></div></section>
<section class="section"><div class="wrap section-head"><div class="section-head-copy">${eyebrow('Knowledge center')}<h2>Answers before you commit.</h2></div><a class="text-link" href="resources.html">All resources ${arrow}</a></div><div class="wrap post-grid">${postCards(posts.slice(0,3))}</div></section>
${ctaBlock()}`;

const about=()=>`${pageHero('About us','A local team with a long view.','Solar and energy services based in Saint Louis, Missouri.')}
<section class="section"><div class="wrap feature">${image('gallery-crew.jpg','Installers working on a residential roof','feature-media')}<div class="feature-copy">${eyebrow('Our approach')}<h2>Practical energy solutions, carefully built.</h2><p>At T1 Energy Solar LLC, we focus on practical energy solutions for homes and businesses. Every property is different, so a useful conversation starts with your goals, roof or site, and electricity needs.</p><p>Reach out by phone or email to tell us what you are planning. We can discuss solar, storage, and support options for your property — then give you a clear picture of the next steps.</p><div class="hero-actions">${call()}<a class="button ghost" href="contact.html">Contact us ${arrow}</a></div></div></div></section>
<section class="section section-alt"><div class="wrap"><div class="section-head"><div class="section-head-copy">${eyebrow('What guides us')}<h2>Three things we do not compromise on.</h2></div><p class="section-head-note">Good work is more than a good panel. It is how the system is planned, installed, and supported.</p></div><div class="values-grid">${[['shield','Integrity','Straight answers and honest numbers. If solar is not right for your property, we will say so.'],['wrench','Craftsmanship','Clean conduit runs, watertight penetrations, and equipment that is labeled and serviceable.'],['clock','Long view','We build for the decades, not the handoff. Support stays local after the installation.']].map(([i,t,d])=>`<div class="value-card"><span class="value-icon">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${processSection('How we work','A clear path from conversation to commissioning.','One team stays responsible for the outcome — from the first site walk through utility interconnection.')}
${ctaBlock('Let us take a look at your property.','Call or email and tell us what you are planning. We will help you weigh the options and understand what comes next.')}`;

const servicesPage=()=>`${pageHero('Services','Design, build, and support — under one roof.','Residential solar, energy storage, and commercial systems, all handled by one local team.')}
<section class="section"><div class="wrap service-list">${services.map((s,i)=>`<article class="service-row${i%2?' reverse':''}"><div class="service-visual">${image(s.file,s.alt)}<span class="service-tag">0${i+1} / 03</span></div><div class="service-copy">${eyebrow(`0${i+1} — ${s.kicker}`)}<h2>${s.title}</h2><p>${s.body}</p><ul class="check-list">${s.points.map(p=>`<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul><div class="service-actions">${call()}<a class="text-link" href="contact.html">Request a quote ${arrow}</a></div></div></article>`).join('')}</div></section>
${ctaBlock('Not sure which system fits?','Tell us about your roof, your average power bill, and what you want out of a system. We will point you in the right direction.')}`;

const resources=()=>`${pageHero('Resources','Answers before you commit.','Plain-language guides on solar production, storage, and maintenance, plus stories from recent projects.')}
<section class="section"><div class="wrap"><article class="feature-post"><div class="feature-post-media">${image(posts[0][0],posts[0][2])}</div><div class="feature-post-body"><span class="post-cat">${posts[0][1]}</span><h2>${posts[0][2]}</h2><p>${posts[0][3]}</p><div class="feature-post-meta"><time>${posts[0][4]}</time><span>Featured guide</span></div></div></article><div class="post-grid">${postCards(posts.slice(1))}</div></div></section>
${ctaBlock()}`;

const service=()=>`${pageHero('Service & repair',"Service that stays local.",'Support for your system — even if we did not build it. Troubleshooting, inverter replacement, panel removal and reset, and monitoring help.')}
<section class="section"><div class="wrap feature">${image('blog-2.jpg','Technician inspecting an inverter on the side of a house','feature-media')}<div class="feature-copy">${eyebrow('What we can help with')}<h2>Big problems, small fixes, honest answers.</h2><p>Production drops, fault codes, offline monitoring, or a roof that needs work — we can take a look and tell you what is actually going on.</p><div class="service-items">${[['Troubleshooting','Production drops, fault codes, and offline monitoring diagnosed on site.'],['Inverter replacement','Warranty coordination and swap-outs for aging or failed inverters.'],['Remove and reset','Panels removed and reinstalled for roof replacement or repairs.'],['Monitoring setup','Reconnecting your system to Wi-Fi and getting the app working again.'],['Orphaned systems','Left behind by an installer who closed? We can take over support.'],['Annual checkups','Torque checks, visual inspection, and a production review.']].map(([t,d],i)=>`<div class="service-item"><span>0${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div><div class="service-actions">${call()}<span class="muted">to schedule service</span></div></div></div></section>
<section class="section section-alt"><div class="wrap values-grid">${[['wrench','Any system','We support equipment we installed and systems left behind by another company.'],['shield','Clear diagnosis','You get a straight explanation of the issue and the options before work begins.'],['leaf','Local support','Based in Saint Louis, so help is still here when you need it in year eight.']].map(([i,t,d])=>`<div class="value-card"><span class="value-icon">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
${ctaBlock('Something not working right?','Call us and describe what you are seeing. We will help you figure out the next step — even if we did not install the system.')}`;

const contact=()=>`${pageHero('Contact',"Let's talk about your project.",'Give us a call and we will talk through your roof, your power bill, and what a system would actually cost.')}
<section class="section"><div class="wrap contact-grid"><div class="contact-panel">${eyebrow('Talk to a real person')}<h2>Call us about your roof, your bill, your goals.</h2><p>Tell us about your roof, your average power bill, and what you want out of a system. We can discuss the options and the next steps for your project.</p>${call('lime')}<div class="contact-methods"><a href="mailto:${email}">${icon('mail')}<div><small>Email</small><b>${email}</b></div></a><a href="${map}" target="_blank" rel="noreferrer">${icon('pin')}<div><small>Office</small><b>2116 E Fair Ave<br>Saint Louis, MO 63107</b></div></a></div></div><aside class="contact-side"><div class="office-card"><span class="brand-logo"><img src="assets/logo.png" alt="T1 Energy Solar LLC"></span><h3>Visit the office</h3><p>2116 E Fair Ave<br>Saint Louis, MO 63107</p><a class="text-link" href="${map}" target="_blank" rel="noreferrer">Get directions ${arrow}</a></div><div class="contact-note"><h3>Before you call</h3><ul><li>Your average monthly power bill</li><li>The age and condition of your roof</li><li>What you want from a system — savings, backup, or both</li></ul></div></aside></div></section>`;

const render={home,about,services:servicesPage,resources,service,contact};
document.body.innerHTML=`<a class="skip-link" href="#main">Skip to content</a>`+header()+`<main id="main">${(render[document.body.dataset.page]||home)()}</main>`+footer();

const menu=document.getElementById('menu-button');
const siteHeader=document.getElementById('site-header');
const closeMenu=()=>{siteHeader.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu')};
menu.addEventListener('click',()=>{const open=siteHeader.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu')});
document.querySelectorAll('.site-nav a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('scroll',()=>siteHeader.classList.toggle('scrolled',scrollY>12),{passive:true});
