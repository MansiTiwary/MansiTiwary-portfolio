import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const route = '/landing-pages/vanta-rift.html';
const canonical = new URL('./public/landing-pages/vanta-rift.html', import.meta.url);
async function portfolioDocument(headAssets, base = '/') {
  let html = (await readFile(canonical, 'utf8')).replaceAll('/landing-pages/', base + 'landing-pages/');
  function replace(pattern, value) {
    if (html.search(pattern) < 0) throw new Error(`Vanta Rift source marker missing: ${pattern}`);
    html = html.replace(pattern, () => value);
  }

  replace(/<title>[^<]+<\/title>/, '<title>Mansi Kumari | AI &amp; Data Science</title>');
  replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Projects, education, certifications and leadership from Mansi Kumari, an AI and Data Science student.">');
  replace(/aria-label="Vanta Rift home"/, 'aria-label="Mansi Kumari home"');
  html = html.replaceAll('VΛNTΛ RIFT', 'MANSI KUMARI');
  replace(/<nav aria-label="Main navigation">.*?<\/nav>/, '<nav aria-label="Main navigation"><a href="#world">About Me</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#recognition">Certifications</a><a href="#gameplay">Projects</a><a href="#network">Network</a></nav>');
  replace(/<button class="pill" data-enlist>.*?<\/button>/, '<a class="pill" href="#dispatch">Contact <span>↗</span></a>');
  replace(/id="home" aria-label="Vanta Rift"/, 'id="home" aria-label="Mansi Kumari"');
  replace(/<p class="eyebrow line">.*?<\/p><h1.*?<\/h1><p class="hero-tagline">.*?<\/p>/, '<p class="eyebrow line">Introducing a mind for SAP and AI</p><h1 class="portfolio-name">Mansi<br><em>Kumari</em></h1><p class="hero-tagline portfolio-roles" data-portfolio="roles">Aspiring SAP Consultant</p>');
  replace(/Watch prologue/, 'Explore my work');
  replace(/Scan the Asterion shuttle/, 'Open portfolio highlights');
  replace(/Scan the Asterion(?=<\/span>)/, 'Portfolio highlights');
  replace(/Asterion shuttle scan/, 'Portfolio highlights');
  replace(/Scroll to pilot the crossing/, 'Scroll to explore');
  replace(/Close prologue/, 'Close portfolio introduction');
  replace(/Incoming transmission \/ 001/, 'Portfolio introduction');
  replace(/For a thousand years,<br>the stars were silent\.(?=<\/p>)/, 'I’m Mansi Kumari.<br>I build with AI and data.');
  replace(/const z=\[.*?\];let p=0/, `const z=${JSON.stringify(['I’m Mansi Kumari.<br>I build with AI and data.', 'I build assistants,<br>full-stack apps and dashboards.', 'I lead student initiatives<br>and keep learning by building.'])};let p=0`);
  replace(/Begin the crossing/, 'View projects');
  replace(/t\("#world"\)\.scrollIntoView\(\{behavior:r\.matches\?"instant":"smooth"\}\)/, 't("#gameplay").scrollIntoView({behavior:r.matches?"instant":"smooth"})');
  replace(/<aside class="hero-index".*?<\/aside>/, '');
  replace(/<p class="eyebrow">Vessel scan.*?<a href="#world"/, '<p class="eyebrow">Portfolio scan / 001</p><h2>AT A<br>GLANCE</h2><p>AI and Data Science student, competitive programmer and student leader.</p><dl><div><dt>CodeChef</dt><dd>2,200+ problems</dd></div><div><dt>Coding streak</dt><dd>365+ days</dd></div><div><dt>Leadership</dt><dd>9+ clubs and teams</dd></div></dl><a href="#world"');
  replace(/Continue the crossing/, 'Meet Mansi');
  replace(/01 \/ The fractured frontier/, '01 / About me');
  replace(/<div class="intro-layout">[\s\S]*?(?=<div class="world-view">)/, '<div class="portfolio-content" data-portfolio="about"></div><div class="portfolio-content" data-portfolio="education"></div><div class="portfolio-content portfolio-chapter" data-portfolio="skills"></div>');
  replace(/<div class="world-caption">[\s\S]*?(?=<\/section>)/, '<div data-portfolio="honours"></div></div>');
  replace(/<div class="world-view">/, '<div class="world-view honours-landscape" id="achievements">');
  replace(/<section class="wayfinder chapter"[\s\S]*?<\/section>/, '<section id="network" class="chapter network-chapter" aria-labelledby="network-title"><div data-portfolio="network"></div></section>');
  replace(/<\/section>\s*<section class="gameplay/, '</section>\n<div class="chapter portfolio-content portfolio-chapter" data-portfolio="recognition"></div>\n<section class="gameplay');
  replace(/<section class="gameplay chapter"[\s\S]*?<\/section>/, '<section class="chapter" id="gameplay" aria-labelledby="project-title"><div data-portfolio="projects"></div></section>');
  replace(/<section class="archive chapter"[\s\S]*?<\/section>/, '<section class="chapter" id="memories" aria-labelledby="memories-title"><div data-portfolio="memories"></div></section><div class="chapter portfolio-content portfolio-chapter" data-portfolio="activity"></div>');
  replace(/<dialog id="image-modal"[\s\S]*?<\/dialog>/, '');
  replace(/,h\("\[data-image\]"\)\.forEach\([\s\S]*?(?=\}\)\(\);)/, ';');
  replace(/<section class="dispatch chapter"[\s\S]*?<\/section>/, '<section class="chapter" id="dispatch" aria-labelledby="signal-title"><div data-portfolio="contact"></div></section>');
  replace(/<footer>[\s\S]*?<\/footer>/, '<footer class="signal-footer" data-portfolio="footer"></footer>');
  replace(/<dialog id="enlist-modal"[\s\S]*?<\/dialog>/, '');  replace(/try\{const e=localStorage\.getItem\("vanta-callsign"\).*?(?=const V=)/s, '');
  // Add the constellation layer to the authored canvas and its motion-aware draw loop.
  replace(/i\(M,"drawStars"\)/, `const baseStars = M;
    const paths = [
      [[.10,.21],[.15,.16],[.20,.19],[.23,.13],[.28,.15]],
      [[.64,.24],[.69,.17],[.74,.20],[.78,.13],[.82,.17],[.79,.23],[.74,.20]],
      [[.57,.76],[.61,.69],[.67,.73],[.72,.68]]
    ];
    M = function drawSky(time) {
      baseStars(time);
      const elapsed = time / 1000;
      const scale = Math.min(v, f);
      y.save();
      paths.forEach((path, group) => {
        const points = path.map(([x, z]) => [
          x*v + scale*.026*Math.sin(elapsed*.09 + group + x*4),
          z*f + scale*.019*Math.sin(elapsed*.12 + group + z*6)
        ]);
        y.beginPath();
        points.forEach(([x,z], index) => index ? y.lineTo(x,z) : y.moveTo(x,z));
        y.strokeStyle = "#b8deef";
        y.lineWidth = .8;
        y.globalAlpha = .46;
        y.stroke();
        y.globalAlpha = .94;
        y.fillStyle = "#e0f5ff";
        points.forEach(([x,z]) => { y.beginPath(); y.arc(x,z,1.6,0,Math.PI*2); y.fill(); });
      });
      y.restore();
    };
    i(M,"drawStars")`);
  replace(/<\/head>/, `${headAssets}\n</head>`);
  const meteors = Array.from({ length: 12 }, (_, i) =>
    `<i style="--x:${(i * 37) % 109}%;--cycle:${6 + i % 5}s;--delay:-${(i * 1.71).toFixed(2)}s"></i>`
  ).join('');
  replace(/<\/body>/, `<div class="meteor-sky" aria-hidden="true">${meteors}</div></body>`);
  return html;
}

export function vantaPortfolio() {
  let config;
  return {
    name: 'vanta-portfolio',
    configResolved(resolved) { config = resolved; },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!['/', '/index.html', route].includes(req.url?.split('?')[0])) return next();
        try {
          const html = await portfolioDocument('<script type="module" src="/src/main.tsx"></script>');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(route, html));
        } catch (error) { next(error); }
      });
    },
    async closeBundle() {
      if (config.command !== 'build') return;
      const out = resolve(config.root, config.build.outDir);
      const entry = await readFile(resolve(out, 'index.html'), 'utf8');
      const assets = entry.match(/<script type="module"[^>]*><\/script>|<link rel="stylesheet"[^>]*>/g);
      if (!assets?.length) throw new Error('Portfolio build entry assets are missing');
      const html = await portfolioDocument(assets.join('\n'), config.base);
      await writeFile(resolve(out, 'index.html'), html);
      await writeFile(resolve(out, `.${route}`), html);
    },
  };
}







