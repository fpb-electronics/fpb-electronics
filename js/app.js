document.addEventListener('DOMContentLoaded', () => {
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  let currentLang = localStorage.getItem('fpb_lang') || 'en';
  let currentRoute = (location.hash.replace('#', '') || 'home').split('/')[0];
  let activeCategory = 'all';
  let activeDocId = 'start';
  const devicePhotoIndex = {};

  const header = $('#siteHeader');
  const brand = $('#brand');
  const nav = $('#mainNav');
  const headerRight = $('#headerRight');
  const menuBtn = $('#menuBtn');
  const mobileMenu = $('#mobileMenu');
  const appView = $('#appView');

  function checkNavVisibility() {
    try {
      const headerW = header.clientWidth;
      const brandW = brand.offsetWidth;
      const rightW = headerRight.offsetWidth;
      const navW = nav.scrollWidth;

      if (brandW + navW + rightW + 48 > headerW || window.innerWidth < 820) {
        nav.classList.add('hidden');
        menuBtn.classList.remove('hidden');
      } else {
        nav.classList.remove('hidden');
        menuBtn.classList.add('hidden');
      }
    } catch (e) {}
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(checkNavVisibility, 120);
  });

  function openMobileMenu() {
    mobileMenu.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  window.closeMobileMenu = function () {
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
  };
  menuBtn.addEventListener('click', openMobileMenu);

  function renderSocials() {
    const headerSocials = $('#headerSocials');
    const mobileSocials = $('#mobileSocials');
    const footerGrid = $('#footerSocialGrid');

    const iconHtml = SOCIALS.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener" class="icon-btn" title="${s.name} (${s.handle})" aria-label="${s.name}">
        ${s.svg}
      </a>
    `).join('');

    headerSocials.innerHTML = iconHtml;
    mobileSocials.innerHTML = iconHtml;

    footerGrid.innerHTML = SOCIALS.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener" class="social-card">
        <div>
          <div class="social-card-top">
            <div class="social-icon-wrap">${s.svg}</div>
            <span class="badge-mono">↗</span>
          </div>
          <div class="social-name">${s.name}</div>
          <div class="social-handle">${s.handle}</div>
          <p class="social-desc">${s.desc[currentLang]}</p>
        </div>
      </a>
    `).join('');
  }

  function applyStaticI18n() {
    const dict = window.CONTENT[currentLang];
    document.documentElement.lang = currentLang;

    $$('[data-i18n]').forEach(el => {
      const path = el.dataset.i18n.split('.');
      let val = dict;
      path.forEach(k => { if (val) val = val[k]; });
      if (typeof val === 'string') el.textContent = val;
    });

    $$('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
  }

  function placeholderSvg(label) {
    return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <span class="photo-slot-label">${label}</span>`;
  }
  function renderHome(d) {
    const firstPost = d.devlogPage.posts[0];
    const featuredDevs = d.devices.filter(x => x.featured);

    return `
      <div class="view-animate">
        <section class="hero-box">
          <span class="badge-mono">${d.hero.kicker}</span>
          <h1 class="hero-title">${d.hero.title}</h1>
          <p class="hero-sub">${d.hero.sub}</p>
          <div class="hero-actions">
            <a href="#devices" class="btn btn-primary" data-route="devices">${d.hero.btnDevices}</a>
            <a href="#devlog" class="btn" data-route="devlog">${d.hero.btnDevlog}</a>
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <div>
              <div class="section-kicker">${d.home.hwKicker}</div>
              <h2 class="section-title">${d.home.hwTitle}</h2>
            </div>
            <a href="#devices" class="btn" data-route="devices">${d.home.viewAll}</a>
          </div>
          <div class="cards-grid-3">
            ${featuredDevs.map(dev => {
              const hasPhoto = dev.photos && dev.photos.length > 0;
              const media = hasPhoto
                ? `<img src="${dev.photos[0]}" alt="${dev.name}" loading="lazy">`
                : placeholderSvg(d.devicesPage.photoPlaceholder);

              return `
                <article class="hw-mini-card">
                  <div>
                    <div class="mini-photo-slot">${media}</div>
                    <span class="status-pill ${dev.statusClass}">${dev.statusText}</span>
                    <h3 class="hw-mini-title">${dev.name}</h3>
                    <p class="hw-mini-desc">${dev.short}</p>
                  </div>
                  <div class="tag-row">
                    ${dev.tags.map(t => `<span class="spec-tag">${t}</span>`).join('')}
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <div>
              <div class="section-kicker">${d.home.logKicker}</div>
              <h2 class="section-title">${d.home.logTitle}</h2>
            </div>
            <a href="#devlog" class="btn" data-route="devlog">${d.home.readMore}</a>
          </div>
          <article class="devlog-card">
            <span class="badge-mono">${firstPost.tag}</span>
            <h3 class="devlog-title">${firstPost.title}</h3>
            <p class="devlog-text">${firstPost.paragraphs[0]}</p>
          </article>
        </section>
      </div>
    `;
  }

  function renderDevices(d) {
    const list = activeCategory === 'all'
      ? d.devices
      : d.devices.filter(x => x.category === activeCategory);

    return `
      <div class="view-animate section-block">
        <div class="section-head">
          <div>
            <div class="section-kicker">${d.devicesPage.kicker}</div>
            <h1 class="section-title">${d.devicesPage.title}</h1>
          </div>
        </div>

        <div class="filter-bar">
          ${d.devicesPage.filters.map(f => `
            <button type="button" class="filter-btn ${activeCategory === f.id ? 'active' : ''}" data-cat="${f.id}">
              ${f.label}
            </button>
          `).join('')}
        </div>

        ${list.map(dev => {
          const photos = dev.photos || [];
          const curIdx = devicePhotoIndex[dev.id] || 0;
          const mainMedia = photos.length > 0
            ? `<img src="${photos[curIdx]}" alt="${dev.name}" class="thumb" data-gallery="${dev.id}" data-idx="${curIdx}">`
            : placeholderSvg(d.devicesPage.photoPlaceholder);

          const thumbsHtml = photos.length > 1
            ? `<div class="gallery-thumbs">
                ${photos.map((src, i) => `
                  <button type="button" class="g-thumb ${i === curIdx ? 'active' : ''}" data-dev="${dev.id}" data-idx="${i}">
                    <img src="${src}" alt="${dev.name} ${i + 1}" loading="lazy">
                  </button>
                `).join('')}
              </div>`
            : '';

          return `
            <article class="device-passport">
              <div class="passport-top">
                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                  <h2 class="passport-name">${dev.name}</h2>
                  <span class="badge-mono">${dev.rev}</span>
                </div>
                <span class="status-pill ${dev.statusClass}">${dev.statusText}</span>
              </div>
              <div class="passport-body">
                <div class="gallery-wrap">
                  <div class="photo-slot">${mainMedia}</div>
                  ${thumbsHtml}
                </div>
                <div>
                  <p style="margin:0 0 10px; font-weight:700; color:var(--text-bright); font-size:15px;">${dev.short}</p>
                  <p style="margin:0 0 14px; color:var(--text-muted); font-size:14px;">${dev.desc}</p>
                  <div class="tag-row" style="margin-bottom:16px;">
                    ${dev.tags.map(t => `<span class="spec-tag">${t}</span>`).join('')}
                  </div>
                  <a href="#docs" class="btn" data-route="docs">${d.devicesPage.openDocs} →</a>
                </div>
              </div>
              <div class="specs-table">
                ${dev.specs.map(([k, v]) => `
                  <div class="spec-row">
                    <span>${k}</span>
                    <b>${v}</b>
                  </div>
                `).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }
  function renderDocs(d) {
    const sections = d.docsPage.sections;
    const currentSec = sections.find(s => s.id === activeDocId) || sections[0];
    return `
      <div class="view-animate section-block">
        <div class="section-head">
          <div>
            <div class="section-kicker">${d.docsPage.kicker}</div>
            <h1 class="section-title">${d.docsPage.title}</h1>
          </div>
        </div>
        <div class="docs-layout">
          <aside class="docs-sidebar">
            ${sections.map(sec => `
              <button type="button" class="doc-tab ${sec.id === currentSec.id ? 'active' : ''}" data-doc="${sec.id}">
                ${sec.title}
              </button>
            `).join('')}
          </aside>
          <div class="docs-content">
            <h3>${currentSec.title}</h3>
            <p>${currentSec.body}</p>
            <ul class="docs-list">
              ${currentSec.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  function renderDevlog(d) {
    return `
      <div class="view-animate section-block">
        <div class="section-head">
          <div>
            <div class="section-kicker">${d.devlogPage.kicker}</div>
            <h1 class="section-title">${d.devlogPage.title}</h1>
          </div>
        </div>
        ${d.devlogPage.posts.map(post => `
          <article class="devlog-card">
            <span class="badge-mono">${post.tag}</span>
            <h2 class="devlog-title">${post.title}</h2>
            ${post.paragraphs.map(p => `<p class="devlog-text" style="margin-bottom:12px;">${p}</p>`).join('')}
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderRoadmap(d) {
    return `
      <div class="view-animate section-block">
        <div class="section-head">
          <div>
            <div class="section-kicker">${d.roadmapPage.kicker}</div>
            <h1 class="section-title">${d.roadmapPage.title}</h1>
          </div>
        </div>
        <div class="roadmap-grid">
          ${d.roadmapPage.cols.map(col => `
            <div class="roadmap-col">
              <div class="roadmap-col-head">
                <span style="width:9px; height:9px; border-radius:50%; background:${col.dotColor}; box-shadow:0 0 8px ${col.dotColor};"></span>
                <span>${col.title}</span>
              </div>
              ${col.items.map(item => `<div class="roadmap-item">${item}</div>`).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderView() {
    const d = window.CONTENT[currentLang];
    const validRoutes = ['home', 'devices', 'docs', 'devlog', 'roadmap'];
    if (!validRoutes.includes(currentRoute)) currentRoute = 'home';

    $$('[data-route]').forEach(link => {
      if (link.classList.contains('nav-link') || link.classList.contains('nav-link-mobile')) {
        link.classList.toggle('active', link.dataset.route === currentRoute);
      }
    });

    if (currentRoute === 'home') appView.innerHTML = renderHome(d);
    else if (currentRoute === 'devices') appView.innerHTML = renderDevices(d);
    else if (currentRoute === 'docs') appView.innerHTML = renderDocs(d);
    else if (currentRoute === 'devlog') appView.innerHTML = renderDevlog(d);
    else if (currentRoute === 'roadmap') appView.innerHTML = renderRoadmap(d);

    bindDynamicEvents();
    checkNavVisibility();
  }

  function bindDynamicEvents() {
    $$('[data-route]').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const targetRoute = el.dataset.route;
        if (targetRoute) {
          currentRoute = targetRoute;
          history.replaceState(null, '', '#' + targetRoute);
          renderView();
          closeMobileMenu();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };
    });

    $$('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        activeCategory = btn.dataset.cat;
        renderView();
      };
    });

    $$('.g-thumb').forEach(btn => {
      btn.onclick = () => {
        devicePhotoIndex[btn.dataset.dev] = Number(btn.dataset.idx) || 0;
        renderView();
      };
    });

    $$('.doc-tab').forEach(btn => {
      btn.onclick = () => {
        activeDocId = btn.dataset.doc;
        renderView();
      };
    });

    $$('.thumb').forEach(img => {
      img.onclick = () => {
        const key = img.dataset.gallery;
        const idx = Number(img.dataset.idx) || 0;
        const dev = window.CONTENT[currentLang].devices.find(x => x.id === key);
        if (dev && dev.photos.length) openLightbox(dev.photos, idx, dev.name);
      };
    });
  }

  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem('fpb_lang', currentLang);
      applyStaticI18n();
      renderSocials();
      renderView();
    });
  });

  let lbPhotos = [];
  let lbIdx = 0;
  let lbTitle = '';
  const lightbox = $('#lightbox');
  const lbImage = $('#lbImage');
  const lbCaption = $('#lbCaption');
  const lbCounter = $('#lbCounter');
  const lbPrev = $('#lbPrev');
  const lbNext = $('#lbNext');

  function updateLightbox() {
    lbImage.src = lbPhotos[lbIdx];
    lbCaption.textContent = lbTitle;
    lbCounter.textContent = `${lbIdx + 1} / ${lbPhotos.length}`;
    const multi = lbPhotos.length > 1;
    lbPrev.classList.toggle('hidden', !multi);
    lbNext.classList.toggle('hidden', !multi);
  }

  function openLightbox(photos, idx = 0, title = '') {
    lbPhotos = photos;
    lbIdx = idx;
    lbTitle = title;
    updateLightbox();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  window.closeLightbox = function () {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
    lbImage.src = '';
  };

  lbNext.addEventListener('click', () => {
    if (!lbPhotos.length) return;
    lbIdx = (lbIdx + 1) % lbPhotos.length;
    updateLightbox();
  });
  lbPrev.addEventListener('click', () => {
    if (!lbPhotos.length) return;
    lbIdx = (lbIdx - 1 + lbPhotos.length) % lbPhotos.length;
    updateLightbox();
  });

  document.addEventListener('keydown', e => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lbNext.click();
    if (e.key === 'ArrowLeft') lbPrev.click();
  });

  applyStaticI18n();
  renderSocials();
  renderView();
});
