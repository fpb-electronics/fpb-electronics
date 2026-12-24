const SOCIALS = [
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@fpb_electronics',
    url: 'https://t.me/fpb_electronics',
    desc: {
      en: 'Real-time devlog, bench tests, schematics, and engineering notes.',
      ru: 'Девлог в реальном времени, тесты с рабочего стола, схемы и заметки.'
    },
    svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>`
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@fpb-electronics',
    url: 'https://www.youtube.com/@fpb-electronics',
    desc: {
      en: 'Hardware overviews, Web UI walkthroughs, and audio measurements.',
      ru: 'Обзоры железа, демонстрация веб-интерфейсов и замеры тракта.'
    },
    svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>`
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'fpb-electronics',
    url: 'https://github.com',
    desc: {
      en: 'Open repositories, documentation, utilities, and firmware releases.',
      ru: 'Открытые репозитории, документация, утилиты и релизы прошивок.'
    },
    svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@fpb_electronics',
    url: 'https://www.instagram.com/fpb_electronics',
    desc: {
      en: 'PCB routing snapshots, prototype assembly, and behind-the-scenes.',
      ru: 'Кадры трассировки плат, сборка прототипов и закулисье лаборатории.'
    },
    svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`
  }
];

const CONTENT = {
  en: {
    nav: { home: 'Home', devices: 'Devices', docs: 'Docs', devlog: 'Devlog', roadmap: 'Roadmap' },
    hero: {
      kicker: 'FIT PER BUDGET // AUDIO & LIGHTING LAB',
      title: 'Engineering audio and lighting hardware without paying for the badge.',
      sub: 'Open R&D hub by FPB-Electronics. Designing practical DSP processors, network DMX controllers, and future AoIP tools built around real-world specs, clean browser UI, and honest budgets.',
      btnDevices: 'Explore Devices',
      btnDevlog: 'Read: FPB is...'
    },
    home: {
      hwKicker: 'HARDWARE LINEUP',
      hwTitle: 'Current Devices & Prototypes',
      viewAll: 'All Specifications →',
      logKicker: 'LATEST FROM LAB',
      logTitle: 'Devlog',
      readMore: 'Open Devlog →'
    },
    devicesPage: {
      kicker: 'HARDWARE CATALOG',
      title: 'Devices & Technical Specifications',
      photoPlaceholder: 'HARDWARE PHOTO SLOT // COMING SOON',
      openDocs: 'Open Manual'
    },
    devices: [
      {
        id: 'dsp-21',
        name: 'FPB DSP 2.1',
        rev: 'Rev 1.0',
        statusClass: 'status-beta',
        statusText: 'Beta / Firmware Polish',
        photos: [],
        tags: ['4-Ch Out', '12-Band PEQ', 'Crossover', 'Web UI'],
        short: 'Compact 4-channel digital audio processor for home 2.1 systems and active crossovers with zero-app browser control.',
        desc: 'Designed for accurate 2.1 speaker alignment and room correction without bulky external software. Every output channel features independent routing, 12-band parametric EQ, crossover filters, and time alignment.',
        specs: [
          ['Outputs', '4 Channels (L, R, Sub, Cnt/Aux)'],
          ['Parametric EQ', '12 Bands / ch (Peak, Low/High Shelf)'],
          ['Crossover', 'Bypass, LC, HC (12 / 24 dB/oct)'],
          ['Time Alignment', '0 – 50 ms (0.05 ms step)'],
          ['Control Interface', 'Embedded Web UI (No App Required)'],
          ['Presets & Features', '8 Memory Slots, Link 1&2, Auto-Mute']
        ]
      },
      {
        id: 'dmx-lite',
        name: 'FPB-DMX-Lite',
        rev: 'Rev 1.0',
        statusClass: 'status-proto',
        statusText: 'Prototype / Active',
        photos: [],
        tags: ['1 Universe', 'Wi-Fi Only', 'Art-Net / sACN', 'AP / STA'],
        short: 'Ultra-compact wireless Art-Net and sACN node for mobile rigs and fast lighting setups.',
        desc: 'Built for reliability and instant deployment when running cables is impractical. Supports both Access Point mode for standalone rigs and Station mode for joining existing venue Wi-Fi networks.',
        specs: [
          ['DMX Output', '1 Universe (512 Channels)'],
          ['Network Interface', 'Wi-Fi Only (2.4 GHz)'],
          ['Wi-Fi Modes', 'AP (Hotspot / Recovery) & STA'],
          ['Protocols', 'Art-Net, sACN (E1.31)'],
          ['IP Addressing', 'DHCP (Dynamic) & Static IP'],
          ['Configuration', 'Embedded Web UI + Access Code']
        ]
      },
      {
        id: 'dmx-standard',
        name: 'FPB-DMX-Standard',
        rev: 'Rev 1.0',
        statusClass: 'status-design',
        statusText: 'In Design',
        photos: [],
        tags: ['2 Universes', 'Wi-Fi + LAN', 'PoE', 'Art-Net / sACN'],
        short: 'Venue-ready 2-universe network DMX converter with wired Ethernet and PoE support.',
        desc: 'Expanded dual-universe node engineered for permanent installations and stage racks. Combines wired Ethernet stability and Power over Ethernet (PoE) with wireless backup and configuration.',
        specs: [
          ['DMX Outputs', '2 Universes (1024 Channels)'],
          ['Network Interfaces', 'Ethernet (LAN) + Wi-Fi'],
          ['Power Supply', 'PoE (Power over Ethernet) / DC'],
          ['Wi-Fi Modes', 'AP & STA'],
          ['Protocols', 'Art-Net, sACN (E1.31)'],
          ['Configuration', 'Embedded Web UI + Access Code']
        ]
      }
    ],
    docsPage: {
      kicker: 'REFERENCE & WIKI',
      title: 'Documentation',
      sections: [
        {
          id: 'start',
          title: '1. Quick Start & Web UI',
          body: 'All FPB devices host a built-in configuration server directly on the hardware—no proprietary desktop utilities or mobile apps needed.',
          bullets: [
            'Power up the unit and connect to its Wi-Fi Access Point (AP) or local Ethernet network.',
            'Open any modern browser and navigate to the device IP address shown in your router or recovery label.',
            'Configuration changes on DMX nodes are protected by a configurable Access Code.'
          ]
        },
        {
          id: 'dsp',
          title: '2. FPB DSP 2.1 Guide',
          body: 'Configure stereo satellites and subwoofer integration in real time with immediate acoustic feedback.',
          bullets: [
            'Input Matrix: Route L, R, or summed L+R signals independently to any of the 4 outputs.',
            'Link 1&2: Mirror EQ, crossover, trim, and mute across main Left and Right channels simultaneously.',
            'Presets: Store up to 8 complete system setups for different listening positions or room modes.'
          ]
        },
        {
          id: 'dmx',
          title: '3. DMX Nodes (Lite & Standard)',
          body: 'Seamless integration with lighting consoles and software supporting Art-Net or Streaming ACN (E1.31).',
          bullets: [
            'Select between Art-Net and sACN protocols directly in the Web UI.',
            'Assign independent Universe numbers per DMX output port (1 port on Lite, 2 ports on Standard).',
            'Use AP Recovery mode if venue network credentials change on site.'
          ]
        },
        {
          id: 'pinouts',
          title: '4. Pinouts & Hardware Notes',
          body: 'Hardware pinouts, wiring diagrams, and firmware flashing instructions will be published here alongside Rev 1.0 board releases.',
          bullets: [
            'DMX512 standard 3-pin / 5-pin XLR wiring (Pin 1: GND, Pin 2: Data-, Pin 3: Data+).',
            'PoE power negotiation and isolation notes for FPB-DMX-Standard.'
          ]
        }
      ]
    },
    devlogPage: {
      kicker: 'ENGINEERING NOTES',
      title: 'Devlog',
      posts: [
        {
          id: 'fpb-is',
          tag: 'ENTRY #001 // MANIFESTO',
          title: 'FPB is... Why I started Fit Per Budget Electronics',
          paragraphs: [
            'The pro-audio and stage lighting market has long suffered from a frustrating gap: you either buy cheap boxes with clunky software you cannot trust on a gig, or you overpay heavily for a brand badge despite straightforward components inside.',
            'FPB (Fit Per Budget) started from a simple goal — designing hardware the way I want to use it myself: clean circuit design, fast browser-based control without bloated apps, and honest capability per dollar.',
            'Right now, FPB operates as an open engineering lab. I am polishing firmware for FPB DSP 2.1 and the DMX node lineup while laying the groundwork for future AoIP (Audio over IP) gear. No marketing fluff here — just schematics, code, measurements, and the real journey from breadboard to finished hardware.'
          ]
        }
      ]
    },
    roadmapPage: {
      kicker: 'DEVELOPMENT PIPELINE',
      title: 'Project Roadmap',
      cols: [
        {
          title: 'Done',
          dotColor: 'var(--green)',
          items: [
            'Brand identity & fpb-electronics.com hub',
            'FPB DSP 2.1 real-time Web UI & 12-band PEQ engine',
            'FPB-DMX-Lite firmware & Art-Net / sACN stack'
          ]
        },
        {
          title: 'In Progress',
          dotColor: 'var(--orange)',
          items: [
            'FPB DSP 2.1 hardware enclosure & power rail refinement',
            'FPB-DMX-Standard PCB design (Dual Universe + Ethernet + PoE)',
            'Full technical documentation & wiring diagrams'
          ]
        },
        {
          title: 'Future R&D',
          dotColor: 'var(--purple)',
          items: [
            'AoIP (Audio over IP) & multi-channel network mixer research',
            'Open firmware release pipeline on GitHub',
            'Community feedback & support Telegram bot'
          ]
        }
      ]
    },
    community: {
      kicker: 'CHANNELS & REPOSITORIES',
      title: 'Follow the Engineering Journey'
    },
    footer: {
      note: 'Open R&D Hardware & Firmware Lab'
    }
  },
  ru: {
    nav: { home: 'Главная', devices: 'Устройства', docs: 'Документация', devlog: 'Девлог', roadmap: 'План' },
    hero: {
      kicker: 'FIT PER BUDGET // ЛАБОРАТОРИЯ АУДИО И СВЕТА',
      title: 'Инженерная аудио- и световая электроника без переплаты за шильдик.',
      sub: 'Открытая R&D-лаборатория FPB-Electronics. Проектируем практичные DSP-процессоры, сетевые DMX-контроллеры и будущие AoIP-решения с честными характеристиками, быстрым веб-интерфейсом и адекватным бюджетом.',
      btnDevices: 'Смотреть устройства',
      btnDevlog: 'Читать: FPB — это...'
    },
    home: {
      hwKicker: 'ЛИНЕЙКА ЖЕЛЕЗА',
      hwTitle: 'Текущие устройства и прототипы',
      viewAll: 'Все характеристики →',
      logKicker: 'СВЕЖЕЕ ИЗ ЛАБОРАТОРИИ',
      logTitle: 'Девлог',
      readMore: 'Открыть девлог →'
    },
    devicesPage: {
      kicker: 'КАТАЛОГ ОБОРУДОВАНИЯ',
      title: 'Устройства и технические характеристики',
      photoPlaceholder: 'СЛОТ ПОД ФОТО УСТРОЙСТВА // СКОРО',
      openDocs: 'Инструкция'
    },
    devices: [
      {
        id: 'dsp-21',
        name: 'FPB DSP 2.1',
        rev: 'Rev 1.0',
        statusClass: 'status-beta',
        statusText: 'Бета / Отладка прошивки',
        photos: [],
        tags: ['4 выхода', '12 полос PEQ', 'Кроссовер', 'Web UI'],
        short: 'Компактный 4-канальный цифровой аудиопроцессор для домашних систем 2.1 и активных кроссоверов с управлением из браузера.',
        desc: 'Создан для точной стыковки сателлитов с сабвуфером и рум-коррекции без громоздких программ. На каждом выходе доступны независимая маршрутизация, 12-полосный параметрический эквалайзер, кроссовер и задержки.',
        specs: [
          ['Выходы', '4 канала (L, R, Sub, Cnt/Aux)'],
          ['Параметрический EQ', '12 полос / канал (Peak, Low/High Shelf)'],
          ['Кроссовер', 'Bypass, LC, HC (12 / 24 дБ/окт)'],
          ['Задержка (Delay)', '0 – 50 мс (шаг 0.05 мс)'],
          ['Управление', 'Встроенный Web UI (без приложений)'],
          ['Пресеты и функции', '8 слотов памяти, Link 1&2, Auto-Mute']
        ]
      },
      {
        id: 'dmx-lite',
        name: 'FPB-DMX-Lite',
        rev: 'Rev 1.0',
        statusClass: 'status-proto',
        statusText: 'Прототип / В работе',
        photos: [],
        tags: ['1 вселенная', 'Только Wi-Fi', 'Art-Net / sACN', 'AP / STA'],
        short: 'Ультракомпактный беспроводной Art-Net и sACN узел для мобильных сетапов и быстрого запуска света.',
        desc: 'Спроектирован для ситуаций, где тянуть витую пару долго или неудобно. Поддерживает работу как в режиме собственной точки доступа (AP), так и в режиме подключения к существующей Wi-Fi сети площадки (STA).',
        specs: [
          ['Выход DMX', '1 вселенная (512 каналов)'],
          ['Сетевой интерфейс', 'Только Wi-Fi (2.4 ГГц)'],
          ['Режимы Wi-Fi', 'AP (Точка доступа / Recovery) и STA'],
          ['Протоколы', 'Art-Net, sACN (E1.31)'],
          ['IP-адресация', 'DHCP (динамический) и Static IP'],
          ['Настройка', 'Встроенный Web UI + код доступа']
        ]
      },
      {
        id: 'dmx-standard',
        name: 'FPB-DMX-Standard',
        rev: 'Rev 1.0',
        statusClass: 'status-design',
        statusText: 'В разработке',
        photos: [],
        tags: ['2 вселенные', 'Wi-Fi + LAN', 'PoE', 'Art-Net / sACN'],
        short: 'Концертно-инсталляционный сетевой DMX-конвертер на 2 вселенные с проводным Ethernet и питанием PoE.',
        desc: 'Старшая модель на два DMX-порта для стационарных инсталляций и туровых рэков. Объединяет надёжность проводного Ethernet и питание по витой паре (PoE) с беспроводной настройкой и резервированием.',
        specs: [
          ['Выходы DMX', '2 вселенные (1024 канала)'],
          ['Сетевые интерфейсы', 'Ethernet (LAN) + Wi-Fi'],
          ['Питание', 'PoE (Power over Ethernet) / DC'],
          ['Режимы Wi-Fi', 'AP и STA'],
          ['Протоколы', 'Art-Net, sACN (E1.31)'],
          ['Настройка', 'Встроенный Web UI + код доступа']
        ]
      }
    ],
    docsPage: {
      kicker: 'СПРАВОЧНИК И WIKI',
      title: 'Документация',
      sections: [
        {
          id: 'start',
          title: '1. Быстрый старт и Web UI',
          body: 'Все устройства FPB поднимают собственный веб-сервер настройки прямо на борту — никаких отдельных программ и драйверов ставить не нужно.',
          bullets: [
            'Подайте питание на прибор и подключитесь к его Wi-Fi точке доступа (AP) или локальной сети Ethernet.',
            'Откройте любой браузер и перейдите по IP-адресу устройства.',
            'Сохранение настроек на DMX-контроллерах защищено кодом доступа (Access Code).'
          ]
        },
        {
          id: 'dsp',
          title: '2. Руководство FPB DSP 2.1',
          body: 'Настройка стереопары и согласование сабвуфера в реальном времени без задержек интерфейса.',
          bullets: [
            'Матрица входов: маршрутизация L, R или суммы L+R на любой из 4 выходных каналов.',
            'Режим Link 1&2: синхронная настройка эквалайзера, кроссовера, уровня и Mute для левого и правого каналов.',
            'Пресеты: 8 независимых ячеек памяти под разные задачи или акустику помещения.'
          ]
        },
        {
          id: 'dmx',
          title: '3. DMX-узлы (Lite и Standard)',
          body: 'Совместимость с любыми световыми пультами и софтом, работающими по Art-Net или Streaming ACN (E1.31).',
          bullets: [
            'Выбор протокола Art-Net или sACN в один клик через веб-интерфейс.',
            'Независимое назначение номеров вселенных (Universe) на каждый DMX-порт (1 порт в Lite, 2 порта в Standard).',
            'Режим AP Recovery для быстрого доступа к прибору, если настройки сети площадки изменились.'
          ]
        },
        {
          id: 'pinouts',
          title: '4. Распиновка и схемотехника',
          body: 'Схемы распайки разъёмов, чертежи корпусов и инструкции по обновлению прошивок будут добавлены сюда с выходом плат Rev 1.0.',
          bullets: [
            'Стандартная распиновка DMX512 XLR 3-pin / 5-pin (Pin 1: GND, Pin 2: Data-, Pin 3: Data+).',
            'Особенности питания PoE и гальванической развязки в FPB-DMX-Standard.'
          ]
        }
      ]
    },
    devlogPage: {
      kicker: 'ИНЖЕНЕРНЫЕ ЗАМЕТКИ',
      title: 'Девлог',
      posts: [
        {
          id: 'fpb-is',
          tag: 'ЗАПИСЬ #001 // МАНИФЕСТ',
          title: 'FPB — это... Зачем я начал делать Fit Per Budget Electronics',
          paragraphs: [
            'В мире про-аудио и сценического света давно есть перекос: либо ты покупаешь дешёвые коробки с кривым софтом, которые страшно ставить на площадку, либо платишь втридорога за бренд, хотя внутри стоят понятные и доступные компоненты.',
            'FPB (Fit Per Budget) появился из простого желания проектировать устройства так, как я делал бы их для себя: с предсказуемой схемотехникой, быстрым веб-интерфейсом без костылей и честным функционалом за свои деньги.',
            'Сейчас проект живёт в режиме открытой инженерной лаборатории: я оттачиваю прошивки для FPB DSP 2.1 и DMX-контроллеров, тестирую железо и закладываю фундамент под будущие AoIP-решения. Здесь не будет маркетинговой воды — только схемы, код, измерения и честный путь от макетки до готового прибора.'
          ]
        }
      ]
    },
    roadmapPage: {
      kicker: 'ДОРОЖНАЯ КАРТА',
      title: 'План разработки',
      cols: [
        {
          title: 'Сделано',
          dotColor: 'var(--green)',
          items: [
            'Концепция бренда и запуск хаба fpb-electronics.com',
            'Веб-интерфейс и движок 12-полосного PEQ для FPB DSP 2.1',
            'Базовая прошивка и стек Art-Net / sACN для FPB-DMX-Lite'
          ]
        },
        {
          title: 'В работе',
          dotColor: 'var(--orange)',
          items: [
            'Корпус и финальная разводка питания FPB DSP 2.1',
            'Проектирование платы FPB-DMX-Standard (2 вселенные + LAN + PoE)',
            'Наполнение технической документации и схем подключения'
          ]
        },
        {
          title: 'В планах (R&D)',
          dotColor: 'var(--purple)',
          items: [
            'Исследование и прототипирование AoIP (аудио по сети) и микшера',
            'Публикация открытых утилит и релизов прошивок на GitHub',
            'Telegram-бот для обратной связи и поддержки'
          ]
        }
      ]
    },
    community: {
      kicker: 'КАНАЛЫ И РЕПОЗИТОРИИ',
      title: 'Следить за разработкой'
    },
    footer: {
      note: 'Открытая R&D-лаборатория электроники и прошивок'
    }
  }
};
document.addEventListener('DOMContentLoaded', () => {
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  let currentLang = localStorage.getItem('fpb_lang') || 'en';
  let currentRoute = (location.hash.replace('#', '') || 'home').split('/')[0];
  let activeDocId = 'start';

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
    const dict = CONTENT[currentLang];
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

  function renderHome(d) {
    const firstPost = d.devlogPage.posts[0];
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
            ${d.devices.map(dev => `
              <div class="hw-mini-card">
                <div>
                  <span class="status-pill ${dev.statusClass}">${dev.statusText}</span>
                  <h3 class="hw-mini-title">${dev.name}</h3>
                  <p class="hw-mini-desc">${dev.short}</p>
                </div>
                <div class="tag-row">
                  ${dev.tags.map(t => `<span class="spec-tag">${t}</span>`).join('')}
                </div>
              </div>
            `).join('')}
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
    return `
      <div class="view-animate section-block">
        <div class="section-head">
          <div>
            <div class="section-kicker">${d.devicesPage.kicker}</div>
            <h1 class="section-title">${d.devicesPage.title}</h1>
          </div>
        </div>
        ${d.devices.map(dev => {
          const hasPhoto = dev.photos && dev.photos.length > 0;
          const mediaHtml = hasPhoto
            ? `<img src="${dev.photos[0]}" alt="${dev.name}" class="thumb" data-gallery="${dev.id}">`
            : `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
               <span class="photo-slot-label">${d.devicesPage.photoPlaceholder}</span>`;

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
                <div class="photo-slot">${mediaHtml}</div>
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
    const d = CONTENT[currentLang];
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

    $$('.doc-tab').forEach(btn => {
      btn.onclick = () => {
        activeDocId = btn.dataset.doc;
        renderView();
      };
    });

    $$('.thumb').forEach(img => {
      img.onclick = () => {
        const key = img.dataset.gallery;
        const dev = CONTENT[currentLang].devices.find(x => x.id === key);
        if (dev && dev.photos.length) openLightbox(dev.photos, 0, dev.name);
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
