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
    url: 'https://github.com/fpb-electronics',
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

window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {
  nav: { home: 'Home', devices: 'Devices', docs: 'Docs', devlog: 'Devlog', roadmap: 'Roadmap' },
  hero: {
    kicker: 'FIT PER BUDGET // AUDIO, MIDI & LIGHTING LAB',
    title: 'Engineering audio and lighting hardware without paying for the badge.',
    sub: 'Open R&D hub by FPB-Electronics. Designing practical DSP processors, network DMX nodes, stage talkback controllers, and clean analog/digital interfaces.',
    btnDevices: 'Explore All Devices',
    btnDevlog: 'Read: FPB is...'
  },
  home: {
    hwKicker: 'HARDWARE LINEUP',
    hwTitle: 'Featured & In-Development Gear',
    viewAll: 'Full Catalog (9) →',
    logKicker: 'LATEST FROM LAB',
    logTitle: 'Devlog',
    readMore: 'Open Devlog →'
  },
  devicesPage: {
    kicker: 'HARDWARE CATALOG',
    title: 'Devices & Technical Specifications',
    photoPlaceholder: 'PHOTO SLOT // COMING SOON',
    openDocs: 'Open Manual',
    filters: [
      { id: 'all', label: 'All Devices' },
      { id: 'audio', label: 'Audio & DSP' },
      { id: 'control', label: 'Control & MIDI' },
      { id: 'dmx', label: 'DMX Lighting' }
    ]
  },
  devices: [
    {
      id: 'dsp-21',
      category: 'audio',
      featured: true,
      name: 'FPB DSP 2.1',
      rev: 'Rev 1.0',
      statusClass: 'status-beta',
      statusText: 'Beta / Firmware Polish',
      photos: [
        'assets/fpb_dsp_21/fpb_dsp_21_web.webp',
        'assets/fpb_dsp_21/fpb_dsp_21_maket.webp'
      ],
      tags: ['4-Ch Out', '12-Band PEQ', 'Crossover', 'Web UI'],
      short: 'Compact 4-channel digital audio processor for 2.1 speaker systems and active crossovers with zero-app browser control.',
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
      category: 'dmx',
      featured: true,
      name: 'FPB-DMX-Lite',
      rev: 'Rev 1.0',
      statusClass: 'status-proto',
      statusText: 'Prototype / Active',
      photos: [
        'assets/fpb_dmx_lite/fpb_dmx_lite_web.webp',
        'assets/fpb_dmx_lite/IMG_20251222_225809.webp',
        'assets/fpb_dmx_lite/IMG_20251008_175540.webp',
        'assets/fpb_dmx_lite/IMG_20250620_235405.webp',
        'assets/fpb_dmx_lite/IMG_20250618_013524.webp'
      ],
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
      category: 'dmx',
      featured: true,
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
    },
    {
      id: 'piezo-preamp',
      category: 'audio',
      featured: false,
      name: 'FPB Piezo Violin Preamp',
      rev: 'Concept',
      statusClass: 'status-design',
      statusText: 'In Design',
      photos: [],
      tags: ['Ultra High-Z', 'Balanced XLR', '+48V Phantom', 'Low Noise'],
      short: 'Ultra-high-impedance active DI/preamp tailored for piezo violin pickups with +48V phantom power and balanced XLR output.',
      desc: 'Eliminates harshness and low-end loss typical for piezo transducers plugged into standard mixer inputs. Powered directly from console +48V phantom power with clean balanced XLR drive.',
      specs: [
        ['Input Stage', 'Ultra High-Z FET Buffer (1/4" TS)'],
        ['Output', 'Balanced Male XLR (Mic/Line Level)'],
        ['Power Supply', '+48V Phantom Power (P48)'],
        ['Target Instruments', 'Piezo Violin, Cello, Acoustic Pickups']
      ]
    },
    {
      id: 'spdif-bal-dac',
      category: 'audio',
      featured: false,
      name: 'FPB Digital-to-Balanced DAC',
      rev: 'Concept',
      statusClass: 'status-design',
      statusText: 'In Design',
      photos: [],
      tags: ['S/PDIF RCA', 'Balanced TRS', 'Pure Path', 'Low Jitter'],
      short: 'Pure, transparent Coaxial S/PDIF (RCA) to balanced 1/4" TRS analog audio converter without unnecessary DSP coloration.',
      desc: 'Built for clean digital-to-analog conversion between consumer/pro digital sources and studio monitors or active PA systems over long balanced TRS cable runs.',
      specs: [
        ['Digital Input', 'Coaxial S/PDIF (75 Ω RCA)'],
        ['Analog Outputs', '2× Balanced 1/4" TRS Jacks (L / R)'],
        ['Architecture', 'Dedicated Low-Jitter DAC + Differential Out'],
        ['Power Supply', 'Isolated Low-Noise DC Rail']
      ]
    },
    {
      id: 'usb-dac-8ch',
      category: 'audio',
      featured: false,
      name: 'FPB 8-Ch USB DAC',
      rev: 'Concept',
      statusClass: 'status-design',
      statusText: 'R&D / Concept',
      photos: [],
      tags: ['8 Outputs', 'USB Audio', 'Multi-Track', 'Playback'],
      short: '8-channel USB digital-to-analog audio interface engineered for live backing tracks, click routing, and multi-way active setups.',
      desc: 'Provides 8 discrete high-clarity analog output channels over a single USB connection for live playback rigs, theater cue systems, or software-based multi-channel crossovers.',
      specs: [
        ['Output Channels', '8 Discrete Analog Channels'],
        ['Host Interface', 'USB Audio Class (Low-Latency)'],
        ['Use Cases', 'Live Backing Tracks, Click/Cue, Active 4-Way'],
        ['Connectors', 'Balanced TRS / DB25 (TBD)']
      ]
    },
    {
      id: 'guitar-usb-juce',
      category: 'audio',
      featured: false,
      name: 'FPB Guitar USB Preamp',
      rev: 'R&D',
      statusClass: 'status-design',
      statusText: 'Under Evaluation',
      photos: [],
      tags: ['Hi-Z Instrument', 'USB Audio', 'JUCE Companion'],
      short: 'Dedicated Hi-Z guitar preamp with integrated USB audio interface and custom JUCE-based software environment.',
      desc: 'Experimental hardware-software bundle combining an analog instrument front-end, direct USB conversion, and lightweight cross-platform JUCE desktop tools.',
      specs: [
        ['Input', '1/4" Hi-Z Instrument Preamp'],
        ['Interface', 'Integrated USB Audio Stream'],
        ['Software Stack', 'C++ / JUCE Standalone & Plugin Host'],
        ['Status', 'Feasibility & Architecture Study']
      ]
    },
    {
      id: 'md-talkback-osc',
      category: 'control',
      featured: false,
      name: 'FPB MD Talkback Switcher',
      rev: 'Concept',
      statusClass: 'status-design',
      statusText: 'In Design',
      photos: [],
      tags: ['OSC Protocol', 'Wi-Fi + LAN', 'MD Talkback', 'Footswitch'],
      short: 'Stage footswitch/controller for Musical Directors (MD) to route a vocal mic into band IEM talkback or FOH via OSC over Wi-Fi/LAN.',
      desc: 'Allows the Musical Director on stage to instantly toggle a shared vocal microphone between FOH mains and band in-ear monitors (IEM talkback) by sending OSC commands directly to digital mixers.',
      specs: [
        ['Control Protocol', 'OSC (Open Sound Control)'],
        ['Network Interfaces', 'Ethernet (LAN) + Wi-Fi'],
        ['Actuation', 'Silent Heavy-Duty Stage Footswitch + LED'],
        ['Compatibility', 'Behringer X32/Wing, Allen & Heath, QLab, Reaper']
      ]
    },
    {
      id: 'midi-to-ip',
      category: 'control',
      featured: false,
      name: 'FPB MIDI-to-IP Bridge',
      rev: 'Concept',
      statusClass: 'status-design',
      statusText: 'In Design',
      photos: [],
      tags: ['DIN-5 MIDI', 'RTP-MIDI', 'Wi-Fi + LAN', 'Low Latency'],
      short: 'Hardware bridge converting classic 5-pin DIN MIDI hardware to network MIDI over Ethernet and Wi-Fi.',
      desc: 'Connects legacy synthesizers, pedalboards, and stage controllers to modern network rigs over long Ethernet runs or wireless links without USB distance limits.',
      specs: [
        ['Hardware Ports', 'Opto-isolated MIDI IN / OUT (DIN-5)'],
        ['Network', 'Ethernet (LAN) + Wi-Fi'],
        ['Protocols', 'RTP-MIDI (AppleMIDI) / UDP MIDI'],
        ['Configuration', 'Embedded Web UI']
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
        body: 'All network-enabled FPB devices host a built-in configuration server directly on the hardware—no proprietary desktop utilities or mobile apps needed.',
        bullets: [
          'Power up the unit and connect to its Wi-Fi Access Point (AP) or local Ethernet network.',
          'Open any modern browser and navigate to the device IP address.',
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
        id: 'stage',
        title: '4. Stage Audio, OSC & MIDI Gear',
        body: 'Technical documentation and wiring diagrams for upcoming preamps, converters, OSC talkback switchers, and MIDI-to-IP bridges will be published here as prototypes enter testing.',
        bullets: [
          'FPB MD Talkback Switcher: customizable OSC paths for mute groups and aux sends.',
          'FPB Piezo Preamp: standard +48V P48 phantom power requirements.'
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
          'Right now, FPB operates as an open engineering lab. Alongside FPB DSP 2.1 and network DMX nodes, I am designing practical stage problem-solvers: a +48V piezo violin preamp, a clean S/PDIF-to-balanced DAC, an 8-channel USB DAC, an OSC talkback switcher for Musical Directors, and a MIDI-to-IP bridge. No marketing fluff — just schematics, code, and real-world engineering.'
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
          'FPB-DMX-Lite hardware prototype & Art-Net / sACN stack'
        ]
      },
      {
        title: 'In Progress',
        dotColor: 'var(--orange)',
        items: [
          'FPB DSP 2.1 enclosure & power rail refinement',
          'FPB-DMX-Standard PCB design (2 Universes + LAN + PoE)',
          'Bench prototypes for Piezo Preamp & S/PDIF-to-Balanced DAC'
        ]
      },
      {
        title: 'Future R&D',
        dotColor: 'var(--purple)',
        items: [
          'FPB MD Talkback Switcher (OSC over Wi-Fi/LAN) & MIDI-to-IP Bridge',
          '8-Ch USB DAC & Guitar USB Preamp (JUCE ecosystem)',
          'AoIP (Audio over IP) research & wooden-enclosure Edition of DSP 2.1'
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
};
