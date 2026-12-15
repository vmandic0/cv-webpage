(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- safe storage ---------- */
  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------- translations ---------- */
  var T = {
    en: {
      'skip': 'Skip to content',
      'nav.about': 'About', 'nav.projects': 'Projects', 'nav.experience': 'Experience',
      'nav.skills': 'Skills', 'nav.education': 'Education', 'nav.contact': 'Contact',
      'aria.lang': 'Switch language to Serbian', 'aria.theme': 'Switch theme', 'aria.close': 'Close', 'aria.menu': 'Open menu',
      'hero.alt': 'Portrait of Vuk Mandić',
      'hero.role': 'Computer Science student · Full-stack developer',
      'hero.pitch': 'I build complete web applications, from database and API design to deployment.',
      'hero.projects': 'Projects', 'hero.cvEn': '<span class="dl">Download </span>CV (EN)', 'hero.cvSr': '<span class="dl">Download </span>CV (SR)',
      'about.title': 'About',
      'about.text': 'Information Systems and IT student at FON, University of Belgrade, focused on building complete web applications, from database and API design to deployment. I developed a personal finance platform (Laravel, React, PostgreSQL, Docker) well beyond its course requirements, built backend features for GDGoC’s HackathonLive app and shipped an online multiplayer game in a 48-hour game jam. I use AI coding tools (Claude Code, GitHub Copilot) as part of my workflow. Looking for an internship or junior developer role.',
      'about.f1': 'Full-stack web apps, end to end', 'about.f2': 'Backend, APIs and databases',
      'about.f3': 'Deployment with Docker and Render', 'about.f4': 'Real-time multiplayer with WebSockets',
      'about.f5': 'AI-assisted development workflow',
      'projects.title': 'Projects', 'contrib': 'My contribution', 'demo.title': 'Demo login',
      'link.demo': 'Live demo', 'link.app': 'Live app',
      'p1.status': 'In active development',
      'p1.a': 'Started as a university project with a classmate; after the course ended I continued developing it on my own and expanded it significantly.',
      'p1.b': 'Built the entire backend: authentication (Laravel Sanctum), transactions with spending limits and notifications, loans with interest calculation, currency conversion (ExchangeRate API), PDF/CSV reports, group savings and image uploads (Cloudinary).',
      'p1.c': 'Fixed security issues (IDOR vulnerabilities, unprotected routes) and handled deployment with Docker and PostgreSQL on Render, including database migrations between providers.',
      'p1.note': 'If login fails the first time, try again: Render hosting is slow when the app has not been used for a while.',
      'p2.status': 'GDGoC, Sep – Dec 2026',
      'p2.a': 'Team project within Google Developer Group on Campus Belgrade: a mobile-friendly companion web app for a hackathon, with a live countdown, schedule, announcements and quests.',
      'p2.b': 'My part was the backend: the announcements API, dependency checks between data models and database seeders.',
      'p3.status': '48h game jam',
      'p3.a': 'Online multiplayer platformer race for 1–4 players with momentum-based movement, power-ups and procedurally generated courses, built in 48 hours by a team of four from different faculties, none with prior game development experience. Non-profit project, theme “BitShift: Old with the new”.',
      'p3.b': 'Authoritative Node.js server running a deterministic 60 Hz simulation shared with the client, with client-side prediction; skin shop using Payten’s test payment environment; Firebase leaderboard.',
      'p3.c': 'My contribution: level and game design, part of the movement mechanics, and merging teammates’ work to keep the codebase consistent.',
      'p3.short': 'Non-profit fan project, no copyright infringement intended. Payments are simulated (Payten test environment, no real money).',
      'p3.disc.title': 'Disclaimer',
      'p3.disc': 'Non-profit fan project made for a 48-hour game jam. Mario, Luigi, Peach and Daisy belong to Nintendo; this game is not affiliated with or endorsed by Nintendo, and no copyright infringement is intended. The shop uses Payten\'s test environment: all payments are simulated and no real money is ever charged.',
      'p3.wake': 'The server may take 30–60 seconds to wake up on the first visit.',
      'p3.play': 'Play',
      'p4.status': 'Personal project',
      'p4.a': 'Investment analysis tool with multiple strategies (pullback, breakout, oversold bounce), position sizing, portfolio risk tracking, trade journal and backtesting.',
      'p5.name': 'Podcast Platform', 'p5.status': 'University project',
      'p5.a': 'YouTube-like podcast platform where videos are added as YouTube links and played directly in the built-in player.',
      'exp.title': 'Experience', 'exp.date': 'Sep 2026 – present',
      'exp.a.role': 'IT team member — Google Developer Group on Campus Belgrade',
      'exp.a.desc': 'Backend development on the HackathonLive app',
      'exp.b.role': 'IT team member — FON Student Investment Club',
      'exp.b.desc': 'Currently taking part in a six-month portfolio management competition.',
      'skills.title': 'Skills', 'skills.lang': 'Languages', 'skills.fw': 'Frameworks', 'skills.data': 'Data',
      'skills.tools': 'Tools', 'skills.other': 'Other',
      'edu.title': 'Education & Certificates',
      'edu.a.name': 'Faculty of Organizational Sciences (FON), University of Belgrade',
      'edu.a.date': '2023 – present', 'edu.a.desc': 'Information Systems and Information Technologies',
      'edu.b.name': 'Electrotechnical School “Nikola Tesla”, Belgrade', 'edu.b.date': 'Finished 2023',
      'edu.b.desc': 'Computer network administrator',
      'cert.title': 'Languages & certificates',
      'cert.en': '<strong>English:</strong> C1 (Cambridge First Certificate, Grade A)',
      'cert.sr': '<strong>Serbian:</strong> native',
      'cert.dl': '<strong>Driving licence:</strong> B, C',
      'cert.cam': 'First Certificate, C1, Grade A', 'cert.elab': 'Bootcamp 2026 (FON / ELAB)',
      'cert.view': 'View certificate ↗',
      'cert.cam.alt': 'Cambridge English First Certificate, C1, Grade A',
      'cert.cam.open': 'Open Cambridge certificate', 'cert.elab.open': 'Open ELAB certificate',
      'cert.elab.alt': 'ELAB Blockchain bootcamp certificate, 2026',
      'contact.title': 'Contact', 'contact.text': 'Looking for an internship or junior developer role. Get in touch.',
      'contact.email': 'Email', 'contact.phone': 'Phone'
    },
    sr: {
      'skip': 'Preskoči na sadržaj',
      'nav.about': 'O meni', 'nav.projects': 'Projekti', 'nav.experience': 'Iskustvo',
      'nav.skills': 'Veštine', 'nav.education': 'Obrazovanje', 'nav.contact': 'Kontakt',
      'aria.lang': 'Promeni jezik na engleski', 'aria.theme': 'Promeni temu', 'aria.close': 'Zatvori', 'aria.menu': 'Otvori meni',
      'hero.alt': 'Portret Vuka Mandića',
      'hero.role': 'Student informacionih tehnologija · Full-stack developer',
      'hero.pitch': 'Pravim kompletne web aplikacije, od dizajna baze podataka i API-ja do deploy-a.',
      'hero.projects': 'Projekti', 'hero.cvEn': '<span class="dl">Preuzmi </span>CV (EN)', 'hero.cvSr': '<span class="dl">Preuzmi </span>CV (SR)',
      'about.title': 'O meni',
      'about.text': 'Student Informacionih sistema i tehnologija na FON-u, Univerzitet u Beogradu, fokusiran na izradu kompletnih web aplikacija, od baze podataka i API-ja do deploy-a. Aplikaciju za lične finansije (Laravel, React, PostgreSQL, Docker) razvio sam znatno iznad zahteva predmeta, radio sam backend funkcionalnosti za GDGoC aplikaciju HackathonLive i u 48 sati napravio online multiplayer igru na game jamu. U radu koristim AI alate za programiranje (Claude Code, GitHub Copilot). Tražim praksu ili junior poziciju.',
      'about.f1': 'Full-stack web aplikacije, od početka do kraja', 'about.f2': 'Backend, API-ji i baze podataka',
      'about.f3': 'Deploy sa Dockerom i Render-om', 'about.f4': 'Multiplayer u realnom vremenu preko WebSockets-a',
      'about.f5': 'Razvoj uz AI alate',
      'projects.title': 'Projekti', 'contrib': 'Moj doprinos', 'demo.title': 'Demo login',
      'link.demo': 'Live demo', 'link.app': 'Live aplikacija',
      'p1.status': 'U aktivnom razvoju',
      'p1.a': 'Počeo je kao fakultetski projekat sa koleginicom; nakon ispita nastavio sam da ga razvijam samostalno i znatno sam ga proširio.',
      'p1.b': 'Napravio sam kompletan backend: autentifikacija (Laravel Sanctum), transakcije sa limitima i obaveštenjima, krediti sa obračunom kamate, konverzija valuta (ExchangeRate API), PDF/CSV izveštaji, grupna štednja i upload slika (Cloudinary).',
      'p1.c': 'Ispravio sam bezbednosne propuste (IDOR ranjivosti, nezaštićene rute) i uradio deploy preko Dockera i PostgreSQL-a na Render-u, uključujući migracije baze između provajdera.',
      'p1.note': 'Ako prijava ne uspe iz prve, probajte opet: Render hosting radi sporo ako se aplikacija nije koristila neko vreme.',
      'p2.status': 'GDGoC, sep – dec 2026',
      'p2.a': 'Timski projekat u okviru Google Developer Group on Campus Belgrade: mobilni web pratilac hakatona sa tajmerom, rasporedom, obaveštenjima i zadacima.',
      'p2.b': 'Moj deo je backend: API za obaveštenja, provere zavisnosti između modela podataka i seeder-i za bazu.',
      'p3.status': 'Game jam (48h)',
      'p3.a': 'Online multiplayer platformer trka za 1–4 igrača sa kretanjem zasnovanim na momentumu, power-up-ovima i proceduralno generisanim stazama, napravljena za 48 sati u timu od četvoro sa različitih fakulteta, bez ranijeg iskustva u game developmentu. Neprofitni projekat, tema „BitShift: Old with the new“.',
      'p3.b': 'Autoritativni Node.js server sa determinističkom simulacijom na 60 Hz koju deli sa klijentom, uz predikciju na klijentu; prodavnica skinova u Payten test okruženju; Firebase tabela rezultata.',
      'p3.c': 'Moj doprinos: dizajn nivoa i game design, deo mehanika kretanja i spajanje (merge) tuđih izmena radi konzistentnosti koda.',
      'p3.short': 'Neprofitni fan projekat, bez namere kršenja autorskih prava. Plaćanja su simulirana (Payten test okruženje, bez pravog novca).',
      'p3.disc.title': 'Disclaimer',
      'p3.disc': 'Neprofitni fan projekat napravljen za game jam od 48 sati. Mario, Luigi, Peach i Daisy pripadaju kompaniji Nintendo; igra nije povezana sa kompanijom Nintendo niti je ona podržava, i ne postoji namera kršenja autorskih prava. Prodavnica koristi Payten test okruženje: sva plaćanja su simulirana i nikada se ne naplaćuje pravi novac.',
      'p3.wake': 'Serveru može biti potrebno 30–60 sekundi da se probudi pri prvom otvaranju.',
      'p3.play': 'Igraj',
      'p4.status': 'Lični projekat',
      'p4.a': 'Alat za analizu investicija sa više strategija (pullback, breakout, oversold bounce), kalkulacijom veličine pozicije, praćenjem rizika portfolija, dnevnikom trgovanja i backtestingom.',
      'p5.name': 'Podcast platforma', 'p5.status': 'Projekat za faks',
      'p5.a': 'Podkast platforma slična YouTube-u; video zapisi se dodaju kao YouTube linkovi i puštaju direktno u ugrađenom plejeru.',
      'exp.title': 'Iskustvo', 'exp.date': 'Sep 2026 – trenutno',
      'exp.a.role': 'Član IT tima — Google Developer Group on Campus Belgrade',
      'exp.a.desc': 'Backend razvoj aplikacije HackathonLive',
      'exp.b.role': 'Član IT tima — Investicioni klub studenata FON-a',
      'exp.b.desc': 'Trenutno učestvujem u šestomesečnom takmičenju u upravljanju portfoliom.',
      'skills.title': 'Veštine', 'skills.lang': 'Programski jezici', 'skills.fw': 'Framework-ovi', 'skills.data': 'Podaci',
      'skills.tools': 'Alati', 'skills.other': 'Ostalo',
      'edu.title': 'Obrazovanje i sertifikati',
      'edu.a.name': 'Fakultet organizacionih nauka (FON), Univerzitet u Beogradu',
      'edu.a.date': '2023 – trenutno', 'edu.a.desc': 'Informacioni sistemi i informacione tehnologije',
      'edu.b.name': 'Elektrotehnička škola „Nikola Tesla“, Beograd', 'edu.b.date': 'Završeno 2023.',
      'edu.b.desc': 'Administrator računarskih mreža',
      'cert.title': 'Jezici i sertifikati',
      'cert.en': '<strong>Engleski:</strong> C1 (Cambridge First Certificate, ocena A)',
      'cert.sr': '<strong>Srpski:</strong> maternji',
      'cert.dl': '<strong>Vozačka dozvola:</strong> B, C',
      'cert.cam': 'First Certificate, C1, ocena A', 'cert.elab': 'Bootcamp 2026 (FON / ELAB)',
      'cert.view': 'Prikaži sertifikat ↗',
      'cert.cam.alt': 'Cambridge English First Certificate, C1, ocena A',
      'cert.cam.open': 'Otvori Cambridge sertifikat', 'cert.elab.open': 'Otvori ELAB sertifikat',
      'cert.elab.alt': 'ELAB Blockchain bootcamp sertifikat, 2026',
      'contact.title': 'Kontakt', 'contact.text': 'Tražim praksu ili junior poziciju. Javite se.',
      'contact.email': 'Mejl', 'contact.phone': 'Telefon'
    }
  };

  var lang = 'en';
  var langBtn = document.getElementById('lang-toggle');
  var themeBtn = document.getElementById('theme-toggle');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lastFocus = null;

  function t(key) { return (T[lang] && T[lang][key]) || T.en[key] || ''; }

  function updateThemeLabel() {
    var light = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-pressed', String(light));
    themeBtn.setAttribute('aria-label', lang === 'sr'
      ? (light ? 'Promeni na tamnu temu' : 'Promeni na svetlu temu')
      : (light ? 'Switch to dark theme' : 'Switch to light theme'));
  }

  function applyLang(l) {
    lang = l === 'sr' ? 'sr' : 'en';
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria'));
      if (v) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      if (el.tagName === 'IMG') el.alt = t(k);
      else el.setAttribute('data-alt', t(k));
    });
    langBtn.textContent = lang === 'en' ? 'SR' : 'EN';
    updateThemeLabel();
    if (menuBtn) setMenu(menuBtn.getAttribute('aria-expanded') === 'true');
  }

  langBtn.addEventListener('click', function () {
    var next = lang === 'en' ? 'sr' : 'en';
    applyLang(next);
    store('lang', next);
  });

  /* ---------- theme ---------- */
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  function syncThemeColor() {
    if (metaTheme) metaTheme.setAttribute('content', root.getAttribute('data-theme') === 'light' ? '#f4fafa' : '#0a1116');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    store('theme', next);
    syncThemeColor();
    updateThemeLabel();
  });
  syncThemeColor();

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    var k = open ? 'aria.close' : 'aria.menu';
    menuBtn.setAttribute('aria-label', t(k));
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setMenu(false); menuBtn.focus();
    }
  });
  window.matchMedia('(min-width:761px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- lightbox (certificates) ---------- */
  function openLightbox(src, alt, w, h) {
    lastFocus = document.activeElement;
    if (w && h) { lightboxImg.width = w; lightboxImg.height = h; }
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.hidden = false;
    lightbox.classList.add('open');
    lightbox.querySelector('.lightbox-close').focus();
  }
  function closeLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.hidden = true;
    lightboxImg.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('.cert-card[data-cert-src]').forEach(function (card) {
    card.addEventListener('click', function () {
      openLightbox(card.dataset.certSrc, card.getAttribute('data-alt'), card.dataset.w, card.dataset.h);
    });
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target !== lightboxImg) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'Tab' && lightbox.classList.contains('open')) {
      e.preventDefault(); /* only focusable element is the close button */
      lightbox.querySelector('.lightbox-close').focus();
    }
  });

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- active nav link ---------- */
  var links = {};
  document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); links[k].removeAttribute('aria-current'); });
          links[en.target.id].classList.add('active');
          links[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) navIo.observe(s);
    });
  }

  /* ---------- init ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  applyLang(load('lang') === 'sr' ? 'sr' : 'en');
})();
