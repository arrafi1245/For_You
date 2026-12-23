(() => {
  "use strict";

  /* ----------------------------------------------------------------
     1. DATA: 12 Chapters (2023 - 2026, focusing on 2026 recap)
  ---------------------------------------------------------------- */
  const CHAPTERS = [
    {
      id: "praktikum",
      vol: "01",
      tab: "2023",
      title: "Satu Kelompok",
      sub: "BAB 01 / AWAL PERTEMUAN",
      yearLabel: "2023",
      tag: "PRAKTIKUM",
      meta: "2023 / BAB 01 / PRAKTIKUM",
      theme: "ink",
      spineTheme: "ink",
      synopsis: "Tahun 2023 di satu meja praktikum, kita kebagian satu kelompok. Waktu itu belum ada yang tahu kalau pertemuan sederhana itu bakal membawa kita sejauh ini."
    },
    {
      id: "obrolan",
      vol: "02",
      tab: "2023",
      title: "Mulai Berbincang",
      sub: "BAB 02 / OBROLAN RINGAN",
      yearLabel: "2023",
      tag: "PERCAKAPAN",
      meta: "2023 / BAB 02 / PERCAKAPAN",
      theme: "vermilion",
      spineTheme: "vermilion",
      synopsis: "Dari bahasan tugas kelompok, obrolan kita pelan-pelan melebar ke mana saja. Kita sering berbincang tanpa pernah menyangka hubungan ini akan jadi seserius sekarang."
    },
    {
      id: "harapan",
      vol: "03",
      tab: "2024",
      title: "Mengharap Dalam Diam",
      sub: "BAB 03 / DUA TAHUN MENUNGGU",
      yearLabel: "2024",
      tag: "PERASAAN",
      meta: "2024 / BAB 03 / PERASAAN",
      theme: "cream",
      spineTheme: "cream",
      synopsis: "Dari 2023 sampai 2025, sebenarnya aku selalu mengharapkan kamu. Perasaan itu aku simpan sendiri, bukan karena tidak yakin, tapi karena belum saatnya memaksa."
    },
    {
      id: "menghargai",
      vol: "04",
      tab: "2024",
      title: "Demi Menghargai Kamu",
      sub: "BAB 04 / RASA HORMAT",
      yearLabel: "2024",
      tag: "KESABARAN",
      meta: "2024 / BAB 04 / KESABARAN",
      theme: "ink",
      spineTheme: "cobalt",
      synopsis: "Ada banyak waktu aku ingin berbuat lebih, tapi aku memilih menahan diri demi menghargai kamu. Menjaga kenyamananmu selalu lebih penting daripada terburu-buru."
    },
    {
      id: "titiktemu",
      vol: "05",
      tab: "2025",
      title: "Langkah Mendekat",
      sub: "BAB 05 / AKHIR 2025",
      yearLabel: "2025",
      tag: "PERJALANAN",
      meta: "2025 / BAB 05 / PERJALANAN",
      theme: "cream",
      spineTheme: "cream",
      synopsis: "Di penghujung 2025, semua obrolan yang sejak 2023 tidak pernah benar-benar putus itu akhirnya menemukan jalannya menuju kejelasan."
    },
    {
      id: "duabelas",
      vol: "06",
      tab: "2025",
      title: "Dua Belas November",
      sub: "BAB 06 / HARI KITA MULAI",
      yearLabel: "12 NOV 2025",
      tag: "KOMITMEN",
      meta: "12 NOV 2025 / BAB 06 / KOMITMEN",
      theme: "ink",
      spineTheme: "vermilion",
      synopsis: "Tepat pada 12 November 2025, kita memutuskan untuk serius melangkah ke hubungan yang lebih dekat. Tanggal ketika penantian sejak 2023 berubah menjadi cerita kita."
    },
    {
      id: "awal2026",
      vol: "07",
      tab: "2026",
      title: "Awal di 2026",
      sub: "REKAP 2026 / BABAK PERTAMA",
      yearLabel: "2026",
      tag: "JAN - MAR",
      meta: "2026 / BAB 07 / JAN - MAR",
      theme: "ink",
      spineTheme: "ink",
      synopsis: "Memasuki 2026, rasanya berbeda dari tahun-tahun sebelumnya. Kali ini kita menjalani hari bukan lagi dengan diam-diam berharap, tetapi benar-benar berjalan beriringan."
    },
    {
      id: "tawa",
      vol: "08",
      tab: "2026",
      title: "Senang dan Tawa",
      sub: "REKAP 2026 / HARI-HARI BAIK",
      yearLabel: "2026",
      tag: "TAWA",
      meta: "2026 / BAB 08 / TAWA",
      theme: "cream",
      spineTheme: "cream",
      synopsis: "Di 2026 ini banyak sekali momen sederhana yang bikin senang. Obrolan ringan, tawa kecil, dan kehadiranmu yang sering kali cukup untuk menenangkan hari yang panjang."
    },
    {
      id: "hujan",
      vol: "09",
      tab: "2026",
      title: "Melewati Sisi Sedih",
      sub: "REKAP 2026 / BADAI & UJIAN",
      yearLabel: "2026",
      tag: "DUKA",
      meta: "2026 / BAB 09 / DUKA",
      theme: "vermilion",
      spineTheme: "vermilion",
      synopsis: "Menjalani 2026 tidak selalu tentang senangnya saja. Ada juga sedih, salah paham, dan hari-hari berat. Namun kita tetap memilih bertahan dan menjalaninya bersama."
    },
    {
      id: "kurang",
      vol: "10",
      tab: "2026",
      title: "Diterima Apa Adanya",
      sub: "REKAP 2026 / TERIMA KASIH",
      yearLabel: "2026",
      tag: "KETULUSAN",
      meta: "2026 / BAB 10 / KETULUSAN",
      theme: "cream",
      spineTheme: "ink",
      synopsis: "Aku tahu betul aku punya banyak sekali kekurangan. Terima kasih karena selama setahun ini kamu tetap menerima aku apa adanya tanpa membuatku merasa kurang."
    },
    {
      id: "ingatan",
      vol: "11",
      tab: "2026",
      title: "Tersimpan di Ingatan",
      sub: "REKAP 2026 / ARSIP KEPALA",
      yearLabel: "2026",
      tag: "MEMORI",
      meta: "2026 / BAB 11 / MEMORI",
      theme: "ink",
      spineTheme: "cream",
      synopsis: "Tidak banyak momen kita sepanjang setahun ini yang sempat diabadikan lewat foto. Tapi tidak apa-apa, karena setiap cerita dan rasanya selalu aku ingat jelas di kepala."
    },
    {
      id: "setahun",
      vol: "12",
      tab: "2026",
      title: "Satu Tahun Bersama",
      sub: "REKAP 2026 / NOVEMBER 2026",
      yearLabel: "NOV 2026",
      tag: "ANNIVERSARY",
      meta: "NOV 2026 / BAB 12 / ANNIVERSARY",
      theme: "vermilion",
      spineTheme: "cobalt",
      synopsis: "Dari satu kelompok praktikum di 2023, sampai melewati satu tahun penuh sejak 12 November 2025. Terima kasih sudah menemani 2026-ku, dan semoga cerita kita terus berlanjut."
    },
    {
      id: "kredit",
      vol: "13",
      tab: "2026",
      title: "Kredit Akhir",
      sub: "EPILOG / 2026 - 2027",
      yearLabel: "2027",
      tag: "END CREDITS",
      meta: "2026 - 2027 / EPILOG / END CREDITS",
      theme: "cream",
      spineTheme: "ink",
      isCredits: true,
      synopsis: "Ucapan terima kasih untuk 2026 dan halaman awal menuju Tahun Baru 2027."
    }
  ];

  const N = CHAPTERS.length;
  const TOTAL = N * 3;
  const START_INDEX = 0; // Satu Kelompok (2023)
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------
     2. BESPOKE PRINTED DUOTONE SVG GENERATORS
  ---------------------------------------------------------------- */
  const PALETTE = {
    cream: { bg: "#D7C9B0", fg: "#1D1916", accent: "#2A241E", pop: "#9E241B", line: "rgba(29,25,22,0.34)", edge: "rgba(255,246,226,0.36)" },
    cobalt: { bg: "#8F221A", fg: "#EFE3CE", accent: "#1D1916", pop: "#C94735", line: "rgba(239,227,206,0.30)", edge: "rgba(244,225,198,0.28)" },
    ink: { bg: "#1E1B18", fg: "#E8DCC6", accent: "#312924", pop: "#B83326", line: "rgba(232,220,198,0.26)", edge: "rgba(232,220,198,0.22)" },
    vermilion: { bg: "#A4281E", fg: "#EFE3CE", accent: "#241714", pop: "#DDD0B8", line: "rgba(239,227,206,0.32)", edge: "rgba(246,228,200,0.30)" }
  };

  function svgEscape(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function wrapTitleLines(title, maxChars = 11) {
    const words = title.trim().split(/\s+/);
    if (words.length <= 1) return [title];
    const lines = [];
    let current = "";
    for (const word of words) {
      if (!current) {
        current = word;
      } else if ((current + " " + word).length <= maxChars) {
        current += " " + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function coverArt(id, p) {
    switch (id) {
      case "praktikum":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.bg}" stroke="${p.fg}" stroke-width="2"/>
          <g stroke="${p.line}" stroke-width="1">
            <line x1="44" y1="350" x2="430" y2="350"/><line x1="44" y1="410" x2="430" y2="410"/>
            <line x1="44" y1="470" x2="430" y2="470"/><line x1="44" y1="530" x2="430" y2="530"/>
            <line x1="44" y1="590" x2="430" y2="590"/><line x1="44" y1="650" x2="430" y2="650"/>
            <line x1="120" y1="290" x2="120" y2="750"/><line x1="196" y1="290" x2="196" y2="750"/>
            <line x1="272" y1="290" x2="272" y2="750"/><line x1="348" y1="290" x2="348" y2="750"/>
          </g>
          <polygon points="205,365 269,365 269,460 355,665 119,665 205,460" fill="none" stroke="${p.fg}" stroke-width="6"/>
          <polygon points="154,585 320,585 348,660 126,660" fill="${p.pop}"/>
          <rect x="195" y="345" width="84" height="22" fill="${p.accent}"/>
          <circle cx="215" cy="540" r="10" fill="${p.accent}"/>
          <circle cx="260" cy="500" r="7" fill="${p.pop}"/>
          <polygon points="365,330 385,330 375,540" fill="${p.accent}"/>
        `;
      case "obrolan":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <rect x="86" y="360" width="210" height="145" rx="4" fill="${p.fg}"/>
          <polygon points="120,505 155,505 112,550" fill="${p.fg}"/>
          <rect x="178" y="455" width="210" height="145" rx="4" fill="${p.pop}"/>
          <polygon points="354,600 318,600 362,645" fill="${p.pop}"/>
          <g stroke="${p.bg}" stroke-width="4" stroke-linecap="square">
            <line x1="120" y1="680" x2="120" y2="710"/><line x1="145" y1="665" x2="145" y2="720"/>
            <line x1="170" y1="675" x2="170" y2="712"/><line x1="195" y1="655" x2="195" y2="726"/>
            <line x1="220" y1="672" x2="220" y2="715"/><line x1="245" y1="680" x2="245" y2="708"/>
            <line x1="270" y1="660" x2="270" y2="724"/><line x1="295" y1="676" x2="295" y2="712"/>
            <line x1="320" y1="668" x2="320" y2="718"/><line x1="345" y1="682" x2="345" y2="706"/>
          </g>
        `;
      case "harapan":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <rect x="92" y="340" width="290" height="330" fill="${p.bg}" stroke="${p.fg}" stroke-width="3"/>
          <rect x="92" y="570" width="290" height="100" fill="${p.pop}"/>
          <circle cx="286" cy="445" r="56" fill="${p.fg}"/>
          <circle cx="266" cy="435" r="50" fill="${p.bg}"/>
          <line x1="237" y1="340" x2="237" y2="670" stroke="${p.fg}" stroke-width="5"/>
          <line x1="92" y1="505" x2="382" y2="505" stroke="${p.fg}" stroke-width="5"/>
          <rect x="74" y="670" width="326" height="24" fill="${p.fg}"/>
        `;
      case "menghargai":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.bg}" stroke="${p.fg}" stroke-width="2"/>
          <rect x="96" y="310" width="96" height="420" fill="${p.fg}"/>
          <rect x="282" y="310" width="96" height="420" fill="${p.accent}"/>
          <rect x="192" y="492" width="90" height="18" fill="${p.pop}"/>
          <circle cx="144" cy="410" r="24" fill="${p.bg}"/>
          <circle cx="330" cy="410" r="24" fill="${p.bg}"/>
          <line x1="237" y1="310" x2="237" y2="730" stroke="${p.line}" stroke-width="2" stroke-dasharray="8 8"/>
        `;
      case "titiktemu":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.fg}"/>
          <circle cx="237" cy="470" r="88" fill="${p.pop}"/>
          <polygon points="44,750 430,750 264,475 210,475" fill="${p.bg}"/>
          <line x1="237" y1="475" x2="237" y2="750" stroke="${p.accent}" stroke-width="6" stroke-dasharray="22 18"/>
          <line x1="44" y1="750" x2="210" y2="475" stroke="${p.accent}" stroke-width="5"/>
          <line x1="430" y1="750" x2="264" y2="475" stroke="${p.accent}" stroke-width="5"/>
        `;
      case "duabelas":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <rect x="82" y="340" width="310" height="360" fill="${p.bg}" stroke="${p.fg}" stroke-width="3"/>
          <rect x="82" y="340" width="310" height="62" fill="${p.pop}"/>
          <text x="237" y="381" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="22" letter-spacing="6" fill="#EDEBE6">DESEMBER 2025</text>
          <text x="237" y="592" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="188" fill="${p.fg}">12</text>
          <line x1="124" y1="638" x2="350" y2="638" stroke="${p.accent}" stroke-width="4"/>
          <circle cx="132" cy="371" r="7" fill="${p.bg}"/>
          <circle cx="342" cy="371" r="7" fill="${p.bg}"/>
        `;
      case "awal2026":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <circle cx="237" cy="520" r="108" fill="${p.pop}"/>
          <path d="M44 590 Q140 500 245 585 T430 560 L430 750 L44 750 Z" fill="${p.fg}"/>
          <path d="M44 650 Q160 590 270 660 T430 620 L430 750 L44 750 Z" fill="${p.bg}"/>
          <line x1="44" y1="440" x2="430" y2="440" stroke="${p.line}" stroke-width="1"/>
          <line x1="44" y1="400" x2="430" y2="400" stroke="${p.line}" stroke-width="1"/>
        `;
      case "tawa":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.bg}" stroke="${p.fg}" stroke-width="2"/>
          <circle cx="237" cy="520" r="142" fill="${p.accent}"/>
          <circle cx="237" cy="520" r="118" fill="none" stroke="${p.bg}" stroke-width="2"/>
          <circle cx="182" cy="492" r="36" fill="${p.bg}" stroke="${p.fg}" stroke-width="4"/>
          <circle cx="182" cy="492" r="22" fill="${p.pop}"/>
          <circle cx="294" cy="542" r="36" fill="${p.bg}" stroke="${p.fg}" stroke-width="4"/>
          <circle cx="294" cy="542" r="22" fill="${p.fg}"/>
          <rect x="208" y="420" width="66" height="42" transform="rotate(-12 241 441)" fill="${p.bg}" stroke="${p.fg}" stroke-width="2"/>
        `;
      case "hujan":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <g stroke="${p.fg}" stroke-width="2" stroke-opacity="0.55">
            <line x1="90" y1="290" x2="50" y2="520"/><line x1="150" y1="290" x2="90" y2="620"/>
            <line x1="210" y1="290" x2="140" y2="670"/><line x1="270" y1="290" x2="210" y2="600"/>
            <line x1="330" y1="290" x2="265" y2="640"/><line x1="390" y1="290" x2="320" y2="680"/>
            <line x1="430" y1="360" x2="370" y2="700"/>
          </g>
          <path d="M98 565 A139 125 0 0 1 376 565 Z" fill="${p.fg}"/>
          <rect x="233" y="565" width="8" height="122" fill="${p.fg}"/>
          <path d="M237 687 A18 18 0 0 1 201 687" fill="none" stroke="${p.fg}" stroke-width="8"/>
          <circle cx="237" cy="436" r="10" fill="${p.pop}"/>
        `;
      case "kurang":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.bg}" stroke="${p.fg}" stroke-width="2"/>
          <rect x="92" y="388" width="136" height="260" fill="${p.fg}"/>
          <rect x="196" y="458" width="60" height="80" fill="${p.bg}"/>
          <rect x="206" y="468" width="176" height="200" fill="${p.accent}"/>
          <rect x="196" y="468" width="50" height="60" fill="${p.pop}"/>
          <circle cx="152" cy="458" r="14" fill="${p.bg}"/>
          <circle cx="318" cy="596" r="14" fill="${p.bg}"/>
        `;
      case "ingatan":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <rect x="78" y="340" width="318" height="360" fill="${p.bg}" stroke="${p.fg}" stroke-width="3"/>
          <rect x="108" y="370" width="258" height="250" fill="${p.fg}"/>
          <line x1="237" y1="440" x2="237" y2="550" stroke="${p.bg}" stroke-width="2"/>
          <line x1="182" y1="495" x2="292" y2="495" stroke="${p.bg}" stroke-width="2"/>
          <circle cx="237" cy="495" r="34" fill="none" stroke="${p.pop}" stroke-width="3"/>
          <rect x="108" y="646" width="120" height="10" fill="${p.fg}"/>
          <rect x="330" y="646" width="36" height="10" fill="${p.pop}"/>
        `;
      case "kredit":
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}" stroke="${p.fg}" stroke-width="2"/>
          <rect x="64" y="310" width="346" height="420" fill="none" stroke="${p.line}" stroke-width="1"/>
          <circle cx="237" cy="458" r="88" fill="none" stroke="${p.fg}" stroke-width="2.5"/>
          <circle cx="237" cy="458" r="64" fill="none" stroke="${p.line}" stroke-width="1.2" stroke-dasharray="6 6"/>
          <circle cx="237" cy="458" r="24" fill="${p.pop}"/>
          <circle cx="237" cy="396" r="10" fill="${p.bg}"/>
          <circle cx="237" cy="520" r="10" fill="${p.bg}"/>
          <circle cx="175" cy="458" r="10" fill="${p.bg}"/>
          <circle cx="299" cy="458" r="10" fill="${p.bg}"/>
          <line x1="128" y1="600" x2="346" y2="600" stroke="${p.line}" stroke-width="1"/>
          <text x="237" y="646" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="600" font-size="42" letter-spacing="6" fill="#EFE3CE">2027</text>
          <text x="237" y="684" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="13" letter-spacing="4" fill="#CBBBA6">END OF TAPE</text>
        `;
      case "setahun":
      default:
        return `
          <rect x="44" y="290" width="386" height="460" fill="${p.accent}"/>
          <rect x="70" y="388" width="334" height="220" rx="8" fill="${p.bg}" stroke="${p.fg}" stroke-width="3"/>
          <circle cx="164" cy="498" r="56" fill="${p.accent}"/>
          <circle cx="164" cy="498" r="18" fill="${p.bg}"/>
          <circle cx="310" cy="498" r="56" fill="${p.accent}"/>
          <circle cx="310" cy="498" r="18" fill="${p.bg}"/>
          <rect x="164" y="656" width="146" height="44" fill="${p.pop}"/>
          <text x="237" y="687" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="22" letter-spacing="5" fill="${p.accent}">1 TAHUN</text>
        `;
    }
  }

  function buildCoverSVG(item, isPhotoFrame = false) {
    const p = PALETTE[item.theme] || PALETTE.ink;
    const lines = wrapTitleLines(item.title, 11);
    const maxLineLen = Math.max(...lines.map((l) => l.length), 1);
    const baseSize = lines.length === 1 ? 54 : lines.length === 2 ? 48 : 39;
    const titleSize = Math.max(30, Math.min(baseSize, Math.floor(374 / (maxLineLen * 0.72))));
    const lineHeight = Math.round(titleSize * 1.08);
    const totalHeight = (lines.length - 1) * lineHeight;
    const centerBandY = 188 + titleSize * 0.34;
    const startY = centerBandY - totalHeight / 2;
    const titleSvg = lines.map((line, i) =>
      `<text x="237" y="${(startY + i * lineHeight).toFixed(1)}" text-anchor="middle" font-family="Cormorant Garamond, Newsreader, Georgia, serif" font-weight="600" font-size="${titleSize}" letter-spacing="0.5" fill="${p.fg}">${svgEscape(line.toUpperCase())}</text>`
    ).join("");
    const grainId = "cg_" + item.id + (isPhotoFrame ? "_f" : "");
    const vigId = "cv_" + item.id + (isPhotoFrame ? "_f" : "");
    const winId = "cw_" + item.id;
    const bgMaskDef = isPhotoFrame
      ? `<mask id="${winId}">
          <rect width="474" height="900" fill="#fff"/>
          <rect x="44" y="290" width="386" height="460" fill="#000"/>
        </mask>`
      : "";
    const bgLayer = isPhotoFrame
      ? `<g mask="url(#${winId})">
          <rect width="474" height="900" fill="${p.bg}"/>
          <rect width="474" height="900" fill="${p.bg}" filter="url(#${grainId})" opacity="0.45"/>
          <rect width="474" height="900" fill="url(#${vigId})" pointer-events="none"/>
          <rect width="474" height="900" fill="url(#spineCrease)" pointer-events="none"/>
        </g>`
      : `<rect width="474" height="900" fill="${p.bg}"/>
        <rect width="474" height="900" fill="${p.bg}" filter="url(#${grainId})" opacity="0.45"/>`;
    const artLayer = isPhotoFrame
      ? `<rect x="44" y="290" width="386" height="460" fill="none" stroke="${p.line}" stroke-width="1.5"/>`
      : `${coverArt(item.id, p)}
        <rect width="474" height="900" fill="url(#${vigId})" pointer-events="none"/>
        <rect width="474" height="900" fill="url(#spineCrease)" pointer-events="none"/>`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 474 900" width="474" height="900">
      <defs>
        <filter id="${grainId}" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" seed="${Number(item.vol) * 7}" result="noise"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.86  0 0 0 0 0.78  0 0 0 0 0.65  0 0 0 0.24 0" in="noise" result="tint"/>
          <feBlend mode="screen" in="SourceGraphic" in2="tint"/>
        </filter>
        <radialGradient id="${vigId}" cx="50%" cy="46%" r="72%">
          <stop offset="45%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(10,8,6,0.56)"/>
        </radialGradient>
        <linearGradient id="spineCrease" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(255,245,225,0.22)"/>
          <stop offset="4%" stop-color="rgba(0,0,0,0.45)"/>
          <stop offset="9%" stop-color="rgba(255,245,225,0.10)"/>
          <stop offset="14%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="95%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="100%" stop-color="rgba(255,245,225,0.20)"/>
        </linearGradient>
        ${bgMaskDef}
      </defs>
      ${bgLayer}
      <rect x="16" y="16" width="442" height="868" fill="none" stroke="${p.edge}" stroke-width="2" stroke-dasharray="18 6 42 5 9 4"/>
      <rect x="24" y="24" width="426" height="852" fill="none" stroke="${p.line}" stroke-width="1"/>
      <g stroke="${p.line}" stroke-width="1">
        <line x1="44" y1="84" x2="430" y2="84"/>
        <line x1="44" y1="782" x2="430" y2="782"/>
      </g>
      <text x="237" y="64" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="13" letter-spacing="3.5" fill="${p.fg}" opacity="0.88">ARSIP KITA · VOL. ${item.vol}</text>
      ${titleSvg}
      ${artLayer}
      <g opacity="0.22" fill="${p.edge}">
        <rect x="2" y="12" width="4" height="85"/><rect x="3" y="260" width="3" height="110"/>
        <rect x="2" y="610" width="5" height="94"/><rect x="468" y="80" width="4" height="72"/>
        <rect x="469" y="420" width="3" height="130"/><rect x="467" y="760" width="5" height="60"/>
      </g>
      <text x="44" y="828" font-family="Inter Tight, sans-serif" font-weight="600" font-size="15" letter-spacing="2.4" fill="${p.fg}">KITA BERDUA</text>
      <text x="44" y="852" font-family="Inter Tight, sans-serif" font-weight="500" font-size="12.5" letter-spacing="1.8" fill="${p.fg}" opacity="0.82">${svgEscape(item.yearLabel)} / ${svgEscape(item.tag)}</text>
      <rect x="340" y="812" width="90" height="40" fill="none" stroke="${p.fg}" stroke-width="1.8"/>
      <rect x="344" y="816" width="82" height="32" fill="none" stroke="${p.line}" stroke-width="0.9"/>
      <text x="385" y="838" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="15" letter-spacing="2.4" fill="${p.fg}">EDISI</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function buildSpineSVG(item) {
    const p = PALETTE[item.spineTheme] || PALETTE.cream;
    const sgId = "sg_" + item.id;
    const svId = "sv_" + item.id;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 840" width="142" height="840">
      <defs>
        <filter id="${sgId}" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="${Number(item.vol) * 13}" result="noise"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.88  0 0 0 0 0.80  0 0 0 0 0.66  0 0 0 0.25 0" in="noise" result="tint"/>
          <feBlend mode="screen" in="SourceGraphic" in2="tint"/>
        </filter>
        <linearGradient id="${svId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(0,0,0,0.48)"/>
          <stop offset="10%" stop-color="rgba(255,244,220,0.22)"/>
          <stop offset="22%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="78%" stop-color="rgba(0,0,0,0)"/>
          <stop offset="91%" stop-color="rgba(255,244,220,0.16)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.52)"/>
        </linearGradient>
      </defs>
      <rect width="142" height="840" fill="${p.bg}"/>
      <rect width="142" height="840" fill="${p.bg}" filter="url(#${sgId})" opacity="0.48"/>
      <rect x="7" y="7" width="128" height="826" fill="none" stroke="${p.edge}" stroke-width="1.5" stroke-dasharray="16 5 34 6"/>
      <line x1="18" y1="8" x2="18" y2="832" stroke="${p.line}" stroke-width="1"/>
      <line x1="124" y1="8" x2="124" y2="832" stroke="${p.line}" stroke-width="1"/>
      <rect x="30" y="34" width="82" height="82" fill="${p.accent}" stroke="${p.line}" stroke-width="1"/>
      <circle cx="71" cy="75" r="21" fill="${p.pop}"/>
      <line x1="26" y1="140" x2="116" y2="140" stroke="${p.fg}" stroke-width="1.4" opacity="0.8"/>
      <g transform="translate(71, 410) rotate(90)">
        <text x="0" y="10" text-anchor="middle" font-family="Cormorant Garamond, Newsreader, Georgia, serif" font-weight="600" font-size="31" letter-spacing="1.4" fill="${p.fg}">${svgEscape(item.title.toUpperCase())}</text>
      </g>
      <line x1="26" y1="678" x2="116" y2="678" stroke="${p.fg}" stroke-width="1.4" opacity="0.8"/>
      <text x="71" y="718" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="15" letter-spacing="2.2" fill="${p.fg}" opacity="0.9">${svgEscape(item.tab)}</text>
      <rect x="30" y="742" width="82" height="58" fill="none" stroke="${p.fg}" stroke-width="1.8"/>
      <rect x="34" y="746" width="74" height="50" fill="none" stroke="${p.line}" stroke-width="0.8"/>
      <text x="71" y="768" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="12" letter-spacing="2" fill="${p.fg}">EDISI</text>
      <text x="71" y="789" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="600" font-size="12.5" letter-spacing="1.6" fill="${p.fg}" opacity="0.85">V${item.vol}</text>
      <rect width="142" height="840" fill="url(#${svId})" pointer-events="none"/>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const coverUrls = new Map();
  const coverFrameUrls = new Map();
  const spineUrls = new Map();
  const customPhotos = new Map();
  const assetPhotos = new Map();
  const ASSET_DIR = "asset/";
  const ASSET_EXTS = [".jpg", ".jpeg", ".png", ".webp"];

  function getChapterCoverUrl(item) {
    return customPhotos.get(item.id) || assetPhotos.get(item.id) || coverUrls.get(item.id);
  }

  function hasCustomOrAssetPhoto(item) {
    return customPhotos.has(item.id) || assetPhotos.has(item.id);
  }

  function probeAssetPhoto(chapterIdx, extIdx = 0) {
    const item = CHAPTERS[chapterIdx];
    if (item.isCredits) return;
    if (extIdx >= ASSET_EXTS.length) return;
    const src = `${ASSET_DIR}${item.vol}-${item.id}${ASSET_EXTS[extIdx]}`;
    const img = new Image();
    img.onload = () => {
      assetPhotos.set(item.id, src);
      if (!customPhotos.has(item.id)) {
        applyChapterCoverToTapes(chapterIdx);
        if (isOpen && active === chapterIdx) {
          populateDetail(item);
        }
      }
    };
    img.onerror = () => probeAssetPhoto(chapterIdx, extIdx + 1);
    img.src = src;
  }

  CHAPTERS.forEach((item) => {
    coverUrls.set(item.id, buildCoverSVG(item, false));
    coverFrameUrls.set(item.id, buildCoverSVG(item, true));
    spineUrls.set(item.id, buildSpineSVG(item));
  });

  /* ----------------------------------------------------------------
     3. DOM REFERENCES & BUILD 36 VIRTUAL TAPES
  ---------------------------------------------------------------- */
  const shelfWrap = document.getElementById("shelfWrap");
  const stage = document.getElementById("stage");
  const playRing = document.getElementById("playRing");
  const tabIndicator = document.getElementById("tabIndicator");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));
  const capTitleMask = document.getElementById("capTitleMask");
  const capSubMask = document.getElementById("capSubMask");
  const capYearMask = document.getElementById("capYearMask");
  const cursorEl = document.getElementById("cursor");

  const detailDialog = document.getElementById("detailDialog");
  const bookFlipFx = document.getElementById("bookFlipFx");
  const bookFlipShell = document.getElementById("bookFlipShell");
  const bookFlipCover = document.getElementById("bookFlipCover");
  const bookFlipPhoto = document.getElementById("bookFlipPhoto");
  const bookFlipFrame = document.getElementById("bookFlipFrame");
  const bookFlipBack = document.getElementById("bookFlipBack");
  const detailSub = document.getElementById("detailSub");
  const detailTitle = document.getElementById("detailTitle");
  const detailMeta = document.getElementById("detailMeta");
  const detailSynopsis = document.getElementById("detailSynopsis");
  const posterPhoto = document.getElementById("posterPhoto");
  const posterImage = document.getElementById("posterImage");
  const inkBlobs = Array.from(document.querySelectorAll("#inkBlobs circle"));
  const btnAttachPhoto = document.getElementById("btnAttachPhoto");
  const btnResetPhoto = document.getElementById("btnResetPhoto");
  const btnNextChapter = document.getElementById("btnNextChapter");
  const photoInput = document.getElementById("photoInput");

  const letterDialog = document.getElementById("letterDialog");
  const indexDialog = document.getElementById("indexDialog");
  const indexList = document.getElementById("indexList");

  const tapes = [];
  for (let v = 0; v < TOTAL; v++) {
    const chapterIdx = v % N;
    const item = CHAPTERS[chapterIdx];
    const el = document.createElement("div");
    el.className = "tape";
    el.dataset.v = String(v);
    el.dataset.idx = String(chapterIdx);

    const sp = document.createElement("div");
    sp.className = "face sp";
    sp.style.backgroundImage = `url("${spineUrls.get(item.id)}")`;

    const cv = document.createElement("div");
    cv.className = "face cv";

    const cvPhoto = document.createElement("div");
    cvPhoto.className = "cv-photo";

    const cvFrame = document.createElement("div");
    cvFrame.className = "cv-frame";
    cvFrame.style.backgroundImage = `url("${coverUrls.get(item.id)}")`;

    cv.appendChild(cvPhoto);
    cv.appendChild(cvFrame);

    el.appendChild(sp);
    el.appendChild(cv);
    stage.appendChild(el);

    tapes.push({
      el,
      sp,
      cv,
      cvPhoto,
      cvFrame,
      v,
      chapterIdx,
      lift: 0
    });
  }

  /* ----------------------------------------------------------------
     4. GEOMETRY MEASUREMENT
  ---------------------------------------------------------------- */
  let H = 360, ws = 61, d = 190, gap = 11, W = window.innerWidth, VH = window.innerHeight;
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;height:var(--H);width:1px;";
  document.body.appendChild(probe);

  function measure() {
    W = window.innerWidth;
    VH = window.innerHeight;
    H = probe.getBoundingClientRect().height || Math.min(VH * 0.46, W * 0.31);
    ws = H * 142 / 840;
    d = H * 474 / 900;
    gap = H * 0.03;
    stage.style.setProperty("--ws", `${ws}px`);
    stage.style.setProperty("--d", `${d}px`);
    updateTabIndicator();
  }

  /* ----------------------------------------------------------------
     5. STATE & MOTION HELPERS
  ---------------------------------------------------------------- */
  let isLoopMode = false; // Default: linear 2023 - 2026; true only on "SEMUA"
  let s = START_INDEX;
  let T = s;
  let active = START_INDEX;
  let hoverV = -1;
  let mx = W / 2, my = VH / 2;
  let cx = mx, cy = my;
  let tiltX = 0, tiltY = 0;
  let onCover = false;
  let isOpen = false;
  let isAnyDialogOpen = false;
  let isDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartT = 0;
  let lastPointerTarget = null;
  let wheelTimer = null;
  let inkRaf = null;
  let lastFocusEl = null;

  function clampT(val) {
    if (isLoopMode) return val;
    return Math.max(0, Math.min(N - 1, val));
  }

  function computeR(v, pos) {
    if (isLoopMode) {
      let r = (v - pos) % TOTAL;
      if (r < -TOTAL / 2) r += TOTAL;
      if (r > TOTAL / 2) r -= TOTAL;
      return r;
    }
    return v - pos;
  }

  function smoothstep(x) {
    return x * x * (3 - 2 * x);
  }

  function B(r) {
    if (Math.abs(r) < 1) {
      return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
    }
    return r < 0 ? -0.5 : 0.5;
  }

  function mod(a, b) {
    return ((a % b) + b) % b;
  }

  function shortestDelta(targetModIdx) {
    const curMod = mod(Math.round(T), N);
    let diff = targetModIdx - curMod;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    return diff;
  }

  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  function updateNavArrows() {
    const atStart = !isLoopMode && Math.round(T) <= 0;
    const atEnd = !isLoopMode && Math.round(T) >= N - 1;
    btnPrev.disabled = atStart;
    btnNext.disabled = atEnd;
    btnPrev.style.opacity = atStart ? "0.28" : "1";
    btnNext.style.opacity = atEnd ? "0.28" : "1";
  }

  function updateTabIndicator() {
    const activeTabName = isLoopMode ? "SEMUA" : CHAPTERS[active].tab;
    let targetBtn = null;
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === activeTabName;
      btn.classList.toggle("is-active", isMatch);
      if (isMatch) targetBtn = btn;
    });
    if (targetBtn) {
      tabIndicator.style.width = `${targetBtn.offsetWidth}px`;
      tabIndicator.style.transform = `translateX(${targetBtn.offsetLeft}px)`;
    }
    updateNavArrows();
  }

  function swapMaskLine(maskEl, newText, tagName, className, dir) {
    const oldEls = Array.from(maskEl.children);
    const newEl = document.createElement(tagName);
    newEl.className = className;
    newEl.textContent = newText;

    if (reducedMotion) {
      maskEl.innerHTML = "";
      maskEl.appendChild(newEl);
      return;
    }

    oldEls.forEach((el) => {
      if (el.dataset.leaving) return;
      el.dataset.leaving = "1";
      el.style.position = "absolute";
      el.style.left = "0";
      el.style.top = "0";
      const curTransform = getComputedStyle(el).transform;
      const anim = el.animate([
        { transform: curTransform === "none" ? "translateY(0%)" : curTransform },
        { transform: `translateY(${-dir * 105}%)` }
      ], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
      anim.onfinish = () => el.remove();
    });

    maskEl.appendChild(newEl);
    newEl.animate([
      { transform: `translateY(${dir * 105}%)` },
      { transform: "translateY(0%)" }
    ], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  }

  function setActiveChapter(idx, dir) {
    if (idx === active) return;
    active = idx;
    const item = CHAPTERS[idx];
    const dSign = dir >= 0 ? 1 : -1;
    swapMaskLine(capTitleMask, item.title, "h1", "cap-title", dSign);
    swapMaskLine(capSubMask, item.sub, "span", "lbl cap-sub", dSign);
    swapMaskLine(capYearMask, item.yearLabel, "span", "cap-year", dSign);
    updateTabIndicator();
  }

  /* ----------------------------------------------------------------
     6. MAIN RAF LOOP (SINGLE LOOP FOR SHELF, TILT, PLAY RING, CURSOR)
  ---------------------------------------------------------------- */
  let lastTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    // Spring
    const k = reducedMotion ? 1000 : (isDragging ? 18 : 5.2);
    const factor = reducedMotion ? 1 : 1 - Math.exp(-k * dt);
    s += (T - s) * factor;
    if (Math.abs(T - s) < 1e-4) s = T;

    // Normalise loop drift (only in loop mode)
    if (isLoopMode && (s > TOTAL * 4 || s < -TOTAL * 4)) {
      const shift = Math.round(s / TOTAL) * TOTAL;
      s -= shift;
      T -= shift;
    }

    const nearestIdx = isLoopMode
      ? mod(Math.round(s), N)
      : Math.max(0, Math.min(N - 1, Math.round(s)));
    if (nearestIdx !== active) {
      setActiveChapter(nearestIdx, T - s >= 0 ? 1 : -1);
    }

    const shelfCenterY = VH / 2;
    const settled = Math.abs(T - s) < 0.3;

    // Cover hover test for tilt & cursor
    const inCoverX = Math.abs(mx - W / 2) <= 0.55 * d;
    const inCoverY = Math.abs(my - shelfCenterY) <= 0.55 * H;
    onCover = !isAnyDialogOpen && !isDragging && settled && inCoverX && inCoverY;

    let targetTiltY = ((mx - W / 2) / Math.max(1, W)) * 5;
    let targetTiltX = 0;
    if (onCover) {
      targetTiltY = ((mx - W / 2) / (0.55 * d)) * 9;
      targetTiltX = -((my - shelfCenterY) / (H / 2)) * 6;
    }
    const tiltEase = reducedMotion ? 1 : 1 - Math.exp(-7 * dt);
    tiltY += (targetTiltY - tiltY) * tiltEase;
    tiltX += (targetTiltX - tiltX) * tiltEase;

    // Update 36 tapes
    const stepSize = ws + gap;
    const pushExtra = d - ws + 1.6 * gap;
    const liftEase = reducedMotion ? 1 : 1 - Math.exp(-12 * dt);

    for (let i = 0; i < TOTAL; i++) {
      const tape = tapes[i];
      if (!isLoopMode && tape.v >= N) {
        tape.el.style.visibility = "hidden";
        continue;
      }
      const r = computeR(tape.v, s);

      const x = r * stepSize + pushExtra * B(r);
      if (Math.abs(x) > W / 2 + 1.5 * d) {
        tape.el.style.visibility = "hidden";
        continue;
      }
      tape.el.style.visibility = "visible";

      const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
      const liftTarget = (hoverV === tape.v && Math.abs(r) > 0.5 && !isAnyDialogOpen) ? 1 : 0;
      tape.lift += (liftTarget - tape.lift) * liftEase;

      const rotY = -90 * o + tiltY * o;
      const rotX = tiltX * o;
      const rotZ = -4.5 * o;
      const tz = o * 0.2 * H;
      const ty = -o * 0.025 * H - tape.lift * 0.045 * H;

      tape.el.style.transform = `translate3d(${x.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      tape.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
      tape.sp.style.setProperty("--shade", (o * 0.55).toFixed(3));
      tape.cv.style.setProperty("--shade", ((1 - o) * 0.5).toFixed(3));
    }

    // Play ring positioning & scale
    const ringScale = isAnyDialogOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(T - s) * 3));
    playRing.style.left = `${(W / 2 - 0.5 * d - 6).toFixed(1)}px`;
    playRing.style.top = `${(shelfCenterY + 0.36 * H).toFixed(1)}px`;
    playRing.style.transform = `scale(${ringScale.toFixed(3)})`;
    playRing.style.pointerEvents = ringScale > 0.2 ? "auto" : "none";

    // Custom cursor follow & state
    const cEase = reducedMotion ? 1 : 1 - Math.exp(-16 * dt);
    cx += (mx - cx) * cEase;
    cy += (my - cy) * cEase;
    cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

    const overBtn = lastPointerTarget && Boolean(lastPointerTarget.closest("button, a, label, .index-row"));
    cursorEl.classList.toggle("open", onCover && !overBtn);
    cursorEl.classList.toggle("spine", !onCover && !isAnyDialogOpen && hoverV !== -1 && !overBtn);
    cursorEl.classList.toggle("btn", !onCover && Boolean(overBtn));

    requestAnimationFrame(tick);
  }

  /* ----------------------------------------------------------------
     7. CUSTOM PHOTO SYNC PER CHAPTER
  ---------------------------------------------------------------- */
  function applyChapterCoverToTapes(chapterIdx) {
    const item = CHAPTERS[chapterIdx];
    const isPhoto = hasCustomOrAssetPhoto(item);
    const photoUrl = customPhotos.get(item.id) || assetPhotos.get(item.id) || "";
    const frameUrl = isPhoto ? coverFrameUrls.get(item.id) : coverUrls.get(item.id);
    tapes.forEach((t) => {
      if (t.chapterIdx === chapterIdx) {
        if (isPhoto) {
          t.cvPhoto.style.backgroundImage = `url("${photoUrl}")`;
          t.cvPhoto.style.display = "block";
        } else {
          t.cvPhoto.style.backgroundImage = "";
          t.cvPhoto.style.display = "none";
        }
        t.cvFrame.style.backgroundImage = `url("${frameUrl}")`;
      }
    });
  }

  function renderIndexList() {
    indexList.innerHTML = "";
    CHAPTERS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "index-row";
      const hasPhoto = hasCustomOrAssetPhoto(item);
      const label = item.isCredits ? "EPILOG" : `V${item.vol}`;
      btn.innerHTML = `
        <span class="lbl">${label}</span>
        <span class="lbl">${item.tab}</span>
        <span class="index-row-title">${svgEscape(item.title)}</span>
        <span class="lbl index-row-tag">${svgEscape(item.tag)}</span>
        ${hasPhoto ? '<span class="lbl box index-badge">FOTO</span>' : '<span class="lbl index-row-tag">' + svgEscape(item.yearLabel) + '</span>'}
      `;
      btn.addEventListener("click", () => {
        closeSheet(indexDialog, () => {
          T = isLoopMode ? Math.round(T) + shortestDelta(idx) : idx;
          updateNavArrows();
        });
      });
      indexList.appendChild(btn);
    });
  }

  /* ----------------------------------------------------------------
     8. PAPER SHEET EXPANSION & INK-BLOT POSTER REVEAL
  ---------------------------------------------------------------- */
  const BLOB_DELAYS = [0, 120, 220, 300, 360, 420, 180];

  function getActiveCoverRect() {
    let bestTape = tapes[0];
    let bestAbs = Infinity;
    const limit = isLoopMode ? TOTAL : N;
    for (let i = 0; i < limit; i++) {
      const r = computeR(tapes[i].v, s);
      if (Math.abs(r) < bestAbs) {
        bestAbs = Math.abs(r);
        bestTape = tapes[i];
      }
    }
    return bestTape.cv.getBoundingClientRect();
  }

  function insetFromRect(rect) {
    const top = Math.max(0, rect.top);
    const right = Math.max(0, W - rect.right);
    const bottom = Math.max(0, VH - rect.bottom);
    const left = Math.max(0, rect.left);
    return `inset(${top}px ${right}px ${bottom}px ${left}px round 3px)`;
  }

  function startInkReveal() {
    if (inkRaf) cancelAnimationFrame(inkRaf);
    const startTime = reducedMotion ? performance.now() - 5000 : performance.now() + 820;

    function step(now) {
      const elapsed = now - startTime;
      let stillRunning = false;
      for (let i = 0; i < inkBlobs.length; i++) {
        const p = Math.max(0, Math.min(1, (elapsed - BLOB_DELAYS[i]) / 1250));
        const eased = 1 - Math.pow(1 - p, 3);
        inkBlobs[i].setAttribute("r", (eased * 720).toFixed(1));
        if (p < 1) stillRunning = true;
      }
      if (stillRunning && elapsed < 2400) {
        inkRaf = requestAnimationFrame(step);
      }
    }
    inkRaf = requestAnimationFrame(step);
  }

  function populateDetail(item) {
    detailSub.textContent = item.sub;
    detailTitle.textContent = item.title;
    detailMeta.textContent = item.meta;
    detailSynopsis.textContent = item.synopsis;
    const hasCustom = customPhotos.has(item.id);
    const isPhoto = hasCustomOrAssetPhoto(item);
    const photoUrl = customPhotos.get(item.id) || assetPhotos.get(item.id) || "";
    if (isPhoto) {
      posterPhoto.setAttribute("href", photoUrl);
      posterPhoto.style.display = "inline";
      posterImage.setAttribute("href", coverFrameUrls.get(item.id));
    } else {
      posterPhoto.setAttribute("href", "");
      posterPhoto.style.display = "none";
      posterImage.setAttribute("href", coverUrls.get(item.id));
    }
    posterImage.setAttribute("preserveAspectRatio", "none");
    btnResetPhoto.hidden = !hasCustom;
  }

  function syncBookFlipArtwork(item) {
    const isPhoto = hasCustomOrAssetPhoto(item);
    const photoUrl = customPhotos.get(item.id) || assetPhotos.get(item.id) || "";
    const frameUrl = isPhoto ? coverFrameUrls.get(item.id) : coverUrls.get(item.id);
    if (isPhoto) {
      bookFlipPhoto.style.backgroundImage = `url("${photoUrl}")`;
      bookFlipPhoto.style.display = "block";
    } else {
      bookFlipPhoto.style.backgroundImage = "";
      bookFlipPhoto.style.display = "none";
    }
    bookFlipFrame.style.backgroundImage = `url("${frameUrl}")`;
  }

  function positionBookFlipShell(rect) {
    bookFlipShell.style.left = `${rect.left}px`;
    bookFlipShell.style.top = `${rect.top}px`;
    bookFlipShell.style.width = `${rect.width}px`;
    bookFlipShell.style.height = `${rect.height}px`;
    bookFlipShell.style.transformOrigin = "center center";
  }

  function cancelFlipAnimations() {
    bookFlipShell.getAnimations().forEach((a) => a.cancel());
    bookFlipCover.getAnimations().forEach((a) => a.cancel());
    bookFlipBack.getAnimations().forEach((a) => a.cancel());
  }

  function openDetail() {
    if (isAnyDialogOpen) return;
    T = Math.round(T);
    s = T;
    active = isLoopMode ? mod(Math.round(s), N) : Math.max(0, Math.min(N - 1, Math.round(s)));
    const item = CHAPTERS[active];
    if (item.isCredits) {
      openCredits(document.activeElement === document.body ? shelfWrap : document.activeElement);
      return;
    }
    isOpen = true;
    isAnyDialogOpen = true;
    lastFocusEl = document.activeElement;
    populateDetail(item);

    inkBlobs.forEach((c) => c.setAttribute("r", reducedMotion ? "720" : "0"));

    const rect = getActiveCoverRect();
    detailDialog.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
    detailDialog.classList.add("is-visible");
    detailDialog.scrollTop = 0;

    if (reducedMotion) {
      detailDialog.getAnimations().forEach((a) => a.cancel());
      detailDialog.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
      detailDialog.style.transform = "none";
      detailDialog.querySelectorAll(".reveal-item").forEach((el) => {
        el.style.transform = "translateY(0%)";
      });
      startInkReveal();
      document.getElementById("btnCloseDetail").focus();
      return;
    }

    // 1. Expand interior paper sheet in sync with the swinging cover (starts as cover opens)
    detailDialog.getAnimations().forEach((a) => a.cancel());
    detailDialog.animate([
      { clipPath: insetFromRect(rect), transform: "rotate(-4.5deg)", opacity: 0 },
      { clipPath: insetFromRect(rect), transform: "rotate(-2deg)", opacity: 0.25, offset: 0.24 },
      { clipPath: "inset(0px 0px 0px 0px round 0px)", transform: "rotate(0deg)", opacity: 1 }
    ], { duration: 1180, easing: "cubic-bezier(.68,0,.18,1)", fill: "both" });

    // 2. Lift the book first, then swing the 3D cover slowly open from its left spine
    syncBookFlipArtwork(item);
    positionBookFlipShell(rect);
    cancelFlipAnimations();
    bookFlipFx.classList.add("is-active");

    bookFlipShell.animate([
      { transform: "translate3d(0,0,0) scale(1) rotateZ(-4.5deg)", opacity: 1 },
      { transform: "translate3d(0,-10px,90px) scale(1.12) rotateZ(0deg)", opacity: 1, offset: 0.28 },
      { transform: "translate3d(-8px,-18px,130px) scale(1.22) rotateZ(0deg)", opacity: 1, offset: 0.72 },
      { transform: "translate3d(-22px,-26px,150px) scale(1.3) rotateZ(0deg)", opacity: 0 }
    ], { duration: 1380, easing: "cubic-bezier(.24,.78,.24,1)", fill: "both" });

    bookFlipCover.animate([
      { transform: "rotateY(0deg)" },
      { transform: "rotateY(0deg)", offset: 0.22 },
      { transform: "rotateY(-132deg)" }
    ], { duration: 1220, easing: "cubic-bezier(.26,.72,.26,1)", fill: "both" });

    const backAnim = bookFlipBack.animate([
      { transform: "rotateY(180deg)" },
      { transform: "rotateY(180deg)", offset: 0.22 },
      { transform: "rotateY(48deg)" }
    ], { duration: 1220, easing: "cubic-bezier(.26,.72,.26,1)", fill: "both" });

    backAnim.onfinish = () => {
      window.setTimeout(() => {
        if (isOpen) {
          bookFlipFx.classList.remove("is-active");
          cancelFlipAnimations();
        }
      }, 180);
    };

    // 3. Stagger reveal chapter copy once the cover has opened
    const items = detailDialog.querySelectorAll(".reveal-item");
    items.forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([
        { transform: "translateY(110%)" },
        { transform: "translateY(0%)" }
      ], {
        duration: 920,
        delay: 760 + i * 75,
        easing: "cubic-bezier(.2,.8,.2,1)",
        fill: "both"
      });
    });

    startInkReveal();
    document.getElementById("btnCloseDetail").focus();
  }

  function closeDetail(afterClose) {
    if (!isOpen) return;
    if (inkRaf) cancelAnimationFrame(inkRaf);
    const closedItem = CHAPTERS[active];
    const rect = getActiveCoverRect();

    if (reducedMotion) {
      detailDialog.classList.remove("is-visible");
      detailDialog.getAnimations().forEach((a) => a.cancel());
      isOpen = false;
      isAnyDialogOpen = false;
      if (typeof afterClose === "function") afterClose();
      if (lastFocusEl && typeof lastFocusEl.focus === "function") lastFocusEl.focus();
      if (closedItem && closedItem.id === "setahun") {
        markRecapCompleted();
        showCreditsToast();
      }
      return;
    }

    // 1. Fold interior sheet gently back into the book silhouette
    detailDialog.getAnimations().forEach((a) => a.cancel());
    const anim = detailDialog.animate([
      { clipPath: "inset(0px 0px 0px 0px round 0px)", transform: "rotate(0deg)", opacity: 1 },
      { clipPath: insetFromRect(rect), transform: "rotate(-2deg)", opacity: 0.35, offset: 0.72 },
      { clipPath: insetFromRect(rect), transform: "rotate(-4.5deg)", opacity: 0 }
    ], { duration: 1080, easing: "cubic-bezier(.68,0,.22,1)", fill: "both" });

    // 2. Swing the 3D cover shut first, then tuck the closed book back onto the shelf
    syncBookFlipArtwork(closedItem);
    positionBookFlipShell(rect);
    cancelFlipAnimations();
    bookFlipFx.classList.add("is-active");

    bookFlipShell.animate([
      { transform: "translate3d(-18px,-22px,130px) scale(1.24) rotateZ(0deg)", opacity: 0 },
      { transform: "translate3d(-6px,-12px,95px) scale(1.14) rotateZ(0deg)", opacity: 1, offset: 0.25 },
      { transform: "translate3d(0,-6px,60px) scale(1.08) rotateZ(-1.5deg)", opacity: 1, offset: 0.76 },
      { transform: "translate3d(0,0,0) scale(1) rotateZ(-4.5deg)", opacity: 1 }
    ], { duration: 1120, easing: "cubic-bezier(.26,.72,.26,1)", fill: "both" });

    bookFlipCover.animate([
      { transform: "rotateY(-132deg)" },
      { transform: "rotateY(0deg)", offset: 0.78 },
      { transform: "rotateY(0deg)" }
    ], { duration: 1080, easing: "cubic-bezier(.26,.72,.26,1)", fill: "both" });

    bookFlipBack.animate([
      { transform: "rotateY(48deg)" },
      { transform: "rotateY(180deg)", offset: 0.78 },
      { transform: "rotateY(180deg)" }
    ], { duration: 1080, easing: "cubic-bezier(.26,.72,.26,1)", fill: "both" });

    anim.onfinish = () => {
      bookFlipFx.classList.remove("is-active");
      cancelFlipAnimations();
      detailDialog.classList.remove("is-visible");
      detailDialog.getAnimations().forEach((a) => a.cancel());
      isOpen = false;
      isAnyDialogOpen = false;
      if (typeof afterClose === "function") afterClose();
      if (lastFocusEl && typeof lastFocusEl.focus === "function") lastFocusEl.focus();
      if (closedItem && closedItem.id === "setahun") {
        markRecapCompleted();
        showCreditsToast();
      }
    };
  }

  function openSheet(dialogEl, focusBtnId) {
    if (isAnyDialogOpen) return;
    isAnyDialogOpen = true;
    lastFocusEl = document.activeElement;
    if (dialogEl === indexDialog) renderIndexList();
    dialogEl.classList.add("is-visible");
    dialogEl.scrollTop = 0;
    dialogEl.getAnimations().forEach((a) => a.cancel());
    dialogEl.animate([
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)" }
    ], { duration: reducedMotion ? 1 : 700, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
    document.getElementById(focusBtnId).focus();
  }

  function closeSheet(dialogEl, afterClose) {
    dialogEl.getAnimations().forEach((a) => a.cancel());
    const anim = dialogEl.animate([
      { clipPath: "inset(0% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 100% 0%)" }
    ], { duration: reducedMotion ? 1 : 600, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
    anim.onfinish = () => {
      dialogEl.classList.remove("is-visible");
      dialogEl.getAnimations().forEach((a) => a.cancel());
      isAnyDialogOpen = false;
      if (typeof afterClose === "function") afterClose();
      if (lastFocusEl && typeof lastFocusEl.focus === "function") lastFocusEl.focus();
    };
  }

  /* ----------------------------------------------------------------
     9. EVENT LISTENERS
  ---------------------------------------------------------------- */
  window.addEventListener("pointermove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    lastPointerTarget = e.target;
  });

  tapes.forEach((t) => {
    t.el.addEventListener("pointerenter", () => { hoverV = t.v; });
    t.el.addEventListener("pointerleave", () => { if (hoverV === t.v) hoverV = -1; });
  });

  let downTapeEl = null;

  shelfWrap.addEventListener("pointerdown", (e) => {
    if (isAnyDialogOpen) return;
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartT = T;
    downTapeEl = e.target && e.target.closest ? e.target.closest(".tape") : null;
    try {
      shelfWrap.setPointerCapture(e.pointerId);
    } catch (_) { }
  });

  shelfWrap.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 8) dragMoved = true;
    if (dragMoved) {
      T = clampT(dragStartT - dx / (ws + gap));
    }
  });

  function isPointInActiveCover(px, py) {
    const rect = getActiveCoverRect();
    const pad = 10;
    return (
      px >= rect.left - pad &&
      px <= rect.right + pad &&
      py >= rect.top - pad &&
      py <= rect.bottom + pad
    );
  }

  shelfWrap.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    try {
      shelfWrap.releasePointerCapture(e.pointerId);
    } catch (_) { }

    const tappedTape = downTapeEl;
    downTapeEl = null;

    if (dragMoved) {
      T = clampT(Math.round(T));
      updateNavArrows();
      return;
    }

    const hitEl = document.elementFromPoint(e.clientX, e.clientY);
    const tapeEl = tappedTape || (hitEl && hitEl.closest ? hitEl.closest(".tape") : null);

    if (tapeEl) {
      const v = Number(tapeEl.dataset.v);
      const r = computeR(v, s);
      if (Math.abs(r) < 0.55) {
        openDetail();
      } else {
        T = clampT(Math.round(T + r));
        updateNavArrows();
      }
      return;
    }

    if (isPointInActiveCover(e.clientX, e.clientY) || onCover) {
      openDetail();
    }
  });

  shelfWrap.addEventListener("pointercancel", () => {
    isDragging = false;
    downTapeEl = null;
  });

  window.addEventListener("wheel", (e) => {
    if (isAnyDialogOpen) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 1) return;
    T = clampT(T + (delta / (ws + gap)) * 0.5);
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => {
      T = clampT(Math.round(T));
      updateNavArrows();
    }, 160);
  }, { passive: true });

  btnPrev.addEventListener("click", () => {
    T = clampT(Math.round(T) - 1);
    updateNavArrows();
  });
  btnNext.addEventListener("click", () => {
    T = clampT(Math.round(T) + 1);
    updateNavArrows();
  });
  playRing.addEventListener("click", openDetail);

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tName = btn.dataset.tab;
      if (tName === "SEMUA") {
        if (!isLoopMode) {
          isLoopMode = true;
          // Shift into middle copy seamlessly so looping starts from the current chapter
          s += N;
          T += N;
        }
        updateTabIndicator();
        return;
      }
      // Year tab selected: disable looping and navigate linearly within 2023 - 2026
      if (isLoopMode) {
        const curMod = mod(Math.round(s), N);
        s = curMod + (s - Math.round(s));
        T = curMod;
        isLoopMode = false;
      }
      const idx = CHAPTERS.findIndex((c) => c.tab === tName);
      if (idx >= 0) {
        T = idx;
      }
      updateTabIndicator();
    });
  });

  document.getElementById("btnCloseDetail").addEventListener("click", () => closeDetail());
  btnNextChapter.addEventListener("click", () => {
    closeDetail(() => {
      if (isLoopMode || Math.round(T) < N - 1) {
        T = clampT(Math.round(T) + 1);
        updateNavArrows();
      }
    });
  });

  btnAttachPhoto.addEventListener("click", () => photoInput.click());
  photoInput.addEventListener("change", () => {
    const file = photoInput.files && photoInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const item = CHAPTERS[active];
      customPhotos.set(item.id, String(reader.result));
      applyChapterCoverToTapes(active);
      populateDetail(item);
    };
    reader.readAsDataURL(file);
    photoInput.value = "";
  });

  btnResetPhoto.addEventListener("click", () => {
    const item = CHAPTERS[active];
    customPhotos.delete(item.id);
    applyChapterCoverToTapes(active);
    populateDetail(item);
  });

  document.getElementById("btnOpenLetterTop").addEventListener("click", () => openSheet(letterDialog, "btnCloseLetter"));
  document.getElementById("btnOpenLetterFoot").addEventListener("click", () => openSheet(letterDialog, "btnCloseLetter"));
  document.getElementById("btnCloseLetter").addEventListener("click", () => closeSheet(letterDialog));

  document.getElementById("btnOpenIndexFoot").addEventListener("click", () => openSheet(indexDialog, "btnCloseIndex"));
  document.getElementById("btnCloseIndex").addEventListener("click", () => closeSheet(indexDialog));

  /* ----------------------------------------------------------------
     10. END CREDITS & POST-CREDIT SCENE
  ---------------------------------------------------------------- */
  const CREDITS_STORAGE_KEY = "recap_2026_completed";
  const creditsToast = document.getElementById("creditsToast");
  const btnToastCredits = document.getElementById("btnToastCredits");
  const btnDismissToast = document.getElementById("btnDismissToast");
  const btnOpenCredits = document.getElementById("btnOpenCredits");

  const creditsDialog = document.getElementById("creditsDialog");
  const creditsBgSlideA = document.getElementById("creditsBgSlideA");
  const creditsBgSlideB = document.getElementById("creditsBgSlideB");
  const creditsViewport = document.getElementById("creditsViewport");
  const creditsRoll = document.getElementById("creditsRoll");
  const creditsSpecial = document.getElementById("creditsSpecial");
  const creditsInterlude = document.getElementById("creditsInterlude");
  const postCreditScene = document.getElementById("postCreditScene");
  const btnToggleCreditsPause = document.getElementById("btnToggleCreditsPause");
  const btnSkipCredits = document.getElementById("btnSkipCredits");
  const btnCloseCredits = document.getElementById("btnCloseCredits");
  const btnCreditsReplay = document.getElementById("btnCreditsReplay");
  const btnCreditsBack = document.getElementById("btnCreditsBack");
  const btnCreditsReplayInline = document.getElementById("btnCreditsReplayInline");
  const btnCreditsBackInline = document.getElementById("btnCreditsBackInline");
  const creditsStatusHint = document.getElementById("creditsStatusHint");

  let creditsOpen = false;
  let creditsPhase = "closed"; // "closed" | "rolling" | "interlude" | "postcredit"
  let creditsPaused = false;
  let creditsHoldPaused = false;
  let creditsRaf = null;
  let creditsLastTime = 0;
  let creditsY = 0;
  let creditsStartY = 0;
  let creditsEndY = 0;
  let creditsInterludeTimer = null;
  let creditsReturnFocusEl = null;
  let creditsTouchActive = false;
  let creditsTouchStartY = 0;
  let creditsTouchMoved = false;
  let creditsHoldTimer = null;
  let toastDismissed = false;

  // Black & white rotating background slideshow state
  const creditsAssetPhotos = new Map();
  let bgSlideTimer = null;
  let bgSlideList = [];
  let bgSlideIdx = 0;
  let bgActiveSlot = 0; // 0 = A, 1 = B

  function probeCreditsOverridePhoto(chapterIdx, extIdx = 0) {
    const item = CHAPTERS[chapterIdx];
    if (!item || item.isCredits) return;
    if (extIdx >= ASSET_EXTS.length) return;
    const src = `${ASSET_DIR}kredit-${item.vol}${ASSET_EXTS[extIdx]}`;
    const img = new Image();
    img.onload = () => {
      creditsAssetPhotos.set(item.id, src);
    };
    img.onerror = () => probeCreditsOverridePhoto(chapterIdx, extIdx + 1);
    img.src = src;
  }

  function getCreditsBgPhotos() {
    const urls = [];
    CHAPTERS.forEach((ch) => {
      if (ch.isCredits) return;
      const url = creditsAssetPhotos.get(ch.id) || customPhotos.get(ch.id) || assetPhotos.get(ch.id);
      if (url) urls.push(url);
    });
    return urls;
  }

  function showNextBgSlide() {
    if (!bgSlideList.length) return;
    const url = bgSlideList[bgSlideIdx % bgSlideList.length];
    bgSlideIdx = (bgSlideIdx + 1) % bgSlideList.length;

    const incoming = bgActiveSlot === 0 ? creditsBgSlideB : creditsBgSlideA;
    const outgoing = bgActiveSlot === 0 ? creditsBgSlideA : creditsBgSlideB;
    bgActiveSlot = bgActiveSlot === 0 ? 1 : 0;

    incoming.style.backgroundImage = `url("${url}")`;
    incoming.classList.remove("is-active");
    // Force reflow so transition/Ken Burns restarts cleanly
    void incoming.offsetWidth;
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
  }

  function stopBgSlideshow() {
    if (bgSlideTimer) {
      window.clearInterval(bgSlideTimer);
      bgSlideTimer = null;
    }
    creditsBgSlideA.classList.remove("is-active");
    creditsBgSlideB.classList.remove("is-active");
  }

  function startBgSlideshow() {
    stopBgSlideshow();
    bgSlideList = getCreditsBgPhotos();
    if (!bgSlideList.length) return;
    bgSlideIdx = 0;
    bgActiveSlot = 0;
    showNextBgSlide();
    if (reducedMotion || bgSlideList.length <= 1) return;
    bgSlideTimer = window.setInterval(() => {
      if (!creditsOpen) return;
      if (creditsPaused || creditsHoldPaused) return;
      showNextBgSlide();
    }, 5200);
  }

  function markRecapCompleted() {
    try {
      window.localStorage.setItem(CREDITS_STORAGE_KEY, "1");
    } catch (_) {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  function showCreditsToast() {
    if (toastDismissed || creditsOpen) return;
    creditsToast.hidden = false;
    requestAnimationFrame(() => {
      creditsToast.classList.add("is-visible");
    });
  }

  function hideCreditsToast() {
    creditsToast.classList.remove("is-visible");
    window.setTimeout(() => {
      if (!creditsToast.classList.contains("is-visible")) {
        creditsToast.hidden = true;
      }
    }, 360);
  }

  function updateCreditsControlsUI() {
    const isEffectivelyPaused = creditsPaused || creditsHoldPaused;
    btnToggleCreditsPause.textContent = creditsPaused ? "Putar" : "Jeda";
    btnToggleCreditsPause.setAttribute("aria-pressed", String(creditsPaused));
    if (creditsHoldPaused && !creditsPaused) {
      creditsStatusHint.textContent = "Ditahan · Lepas untuk lanjut";
    } else if (isEffectivelyPaused) {
      creditsStatusHint.textContent = "Dijeda · Spasi: Lanjut";
    } else {
      creditsStatusHint.textContent = "Spasi: Jeda · Tahan layar: Berhenti sebentar";
    }
  }

  function measureCreditsMetrics() {
    const viewH = creditsViewport.clientHeight || window.innerHeight;
    const rollH = creditsRoll.offsetHeight || 1200;
    creditsStartY = Math.round(viewH * 0.88);
    creditsEndY = -rollH - 32;
  }

  function applyCreditsTransform() {
    creditsRoll.style.transform = `translate3d(0, ${creditsY.toFixed(1)}px, 0)`;
  }

  function stopCreditsLoop() {
    if (creditsRaf) {
      cancelAnimationFrame(creditsRaf);
      creditsRaf = null;
    }
    if (creditsInterludeTimer) {
      window.clearTimeout(creditsInterludeTimer);
      creditsInterludeTimer = null;
    }
    if (creditsHoldTimer) {
      window.clearTimeout(creditsHoldTimer);
      creditsHoldTimer = null;
    }
  }

  function getCreditsSpeedMultiplier() {
    if (!creditsSpecial) return 1;
    const viewH = creditsViewport.clientHeight || window.innerHeight;
    const viewCenter = viewH * 0.5;
    const rect = creditsSpecial.getBoundingClientRect();
    const specialCenter = rect.top + rect.height * 0.5;
    const dist = Math.abs(specialCenter - viewCenter);
    const zone = Math.max(180, viewH * 0.34);
    if (dist >= zone) return 1;
    const t = dist / zone;
    const smooth = t * t * (3 - 2 * t);
    return 0.42 + smooth * 0.58;
  }

  function enterPostCreditScene() {
    creditsPhase = "postcredit";
    creditsDialog.classList.remove("is-interlude");
    creditsDialog.classList.add("is-postcredit");
    creditsInterlude.setAttribute("aria-hidden", "true");
    postCreditScene.setAttribute("aria-hidden", "false");
    btnCreditsReplay.focus({ preventScroll: true });
  }

  function enterInterludeHold() {
    if (creditsPhase === "interlude" || creditsPhase === "postcredit") return;
    stopCreditsLoop();
    creditsPhase = "interlude";
    creditsHoldPaused = false;
    creditsDialog.classList.remove("is-postcredit");
    creditsDialog.classList.add("is-interlude");
    creditsInterlude.setAttribute("aria-hidden", "false");
    postCreditScene.setAttribute("aria-hidden", "true");
    creditsInterludeTimer = window.setTimeout(() => {
      if (creditsOpen && creditsPhase === "interlude") {
        enterPostCreditScene();
      }
    }, 1350);
  }

  function creditsTick(now) {
    if (!creditsOpen || creditsPhase !== "rolling" || reducedMotion) {
      creditsRaf = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - creditsLastTime) / 1000));
    creditsLastTime = now;

    if (!creditsPaused && !creditsHoldPaused) {
      const baseSpeed = 46; // px per second
      const speed = baseSpeed * getCreditsSpeedMultiplier();
      creditsY -= speed * dt;
      applyCreditsTransform();

      if (creditsY <= creditsEndY) {
        enterInterludeHold();
        return;
      }
    }

    creditsRaf = requestAnimationFrame(creditsTick);
  }

  function startCreditsRoll() {
    stopCreditsLoop();
    creditsPaused = false;
    creditsHoldPaused = false;
    creditsDialog.classList.remove("is-interlude", "is-postcredit");
    creditsInterlude.setAttribute("aria-hidden", "true");
    postCreditScene.setAttribute("aria-hidden", "true");

    if (reducedMotion) {
      creditsPhase = "rolling";
      creditsViewport.scrollTop = 0;
      creditsRoll.style.transform = "none";
      updateCreditsControlsUI();
      return;
    }

    creditsPhase = "rolling";
    measureCreditsMetrics();
    creditsY = creditsStartY;
    applyCreditsTransform();
    updateCreditsControlsUI();
    creditsLastTime = performance.now();
    creditsRaf = requestAnimationFrame(creditsTick);
  }

  function openCredits(triggerEl) {
    if (creditsOpen) return;
    if (isAnyDialogOpen) return;
    hideCreditsToast();
    creditsOpen = true;
    isAnyDialogOpen = true;
    creditsReturnFocusEl = triggerEl || document.activeElement;
    document.body.classList.add("is-credits-open");
    creditsDialog.classList.add("is-visible");
    creditsDialog.setAttribute("aria-hidden", "false");
    fadeShelfMusicOut();
    if (!musicMutedByUser) {
      fadeCreditsMusicIn(true);
    }
    startBgSlideshow();
    startCreditsRoll();
    btnToggleCreditsPause.focus({ preventScroll: true });
  }

  function closeCredits() {
    if (!creditsOpen) return;
    stopCreditsLoop();
    stopBgSlideshow();
    creditsOpen = false;
    creditsPhase = "closed";
    creditsPaused = false;
    creditsHoldPaused = false;
    isAnyDialogOpen = false;
    document.body.classList.remove("is-credits-open");
    creditsDialog.classList.remove("is-visible", "is-interlude", "is-postcredit");
    creditsDialog.setAttribute("aria-hidden", "true");
    creditsInterlude.setAttribute("aria-hidden", "true");
    postCreditScene.setAttribute("aria-hidden", "true");
    fadeCreditsMusicOut();
    if (musicUserEnabled && !musicMutedByUser) {
      fadeShelfMusicIn();
    }
    if (creditsReturnFocusEl && typeof creditsReturnFocusEl.focus === "function") {
      creditsReturnFocusEl.focus();
    }
  }

  function toggleCreditsPause() {
    if (!creditsOpen || creditsPhase !== "rolling" || reducedMotion) return;
    creditsPaused = !creditsPaused;
    updateCreditsControlsUI();
  }

  btnOpenCredits.addEventListener("click", () => openCredits(btnOpenCredits));
  btnToastCredits.addEventListener("click", () => openCredits(btnOpenCredits));
  btnDismissToast.addEventListener("click", () => {
    toastDismissed = true;
    hideCreditsToast();
  });

  btnCloseCredits.addEventListener("click", closeCredits);
  btnCreditsBack.addEventListener("click", closeCredits);
  btnCreditsBackInline.addEventListener("click", closeCredits);
  btnCreditsReplay.addEventListener("click", () => {
    if (!musicMutedByUser) {
      fadeCreditsMusicIn(true);
    }
    startBgSlideshow();
    startCreditsRoll();
    btnToggleCreditsPause.focus({ preventScroll: true });
  });
  btnCreditsReplayInline.addEventListener("click", () => {
    creditsViewport.scrollTo({ top: 0, behavior: "auto" });
  });
  btnSkipCredits.addEventListener("click", () => {
    if (creditsOpen && creditsPhase === "rolling" && !reducedMotion) {
      enterInterludeHold();
    }
  });
  btnToggleCreditsPause.addEventListener("click", toggleCreditsPause);

  // Manual scroll with mouse wheel inside credits viewport
  creditsViewport.addEventListener("wheel", (e) => {
    if (!creditsOpen || creditsPhase !== "rolling" || reducedMotion) return;
    e.preventDefault();
    creditsY -= e.deltaY * 0.9;
    if (creditsY > creditsStartY) creditsY = creditsStartY;
    if (creditsY <= creditsEndY) {
      creditsY = creditsEndY;
      applyCreditsTransform();
      enterInterludeHold();
      return;
    }
    applyCreditsTransform();
  }, { passive: false });

  // Hold-to-pause & touch scroll inside credits viewport
  creditsViewport.addEventListener("pointerdown", (e) => {
    if (!creditsOpen || creditsPhase !== "rolling" || reducedMotion) return;
    if (e.target.closest("button")) return;
    creditsTouchActive = true;
    creditsTouchMoved = false;
    creditsTouchStartY = e.clientY;
    creditsViewport.setPointerCapture(e.pointerId);

    if (e.pointerType === "mouse") {
      creditsHoldPaused = true;
      updateCreditsControlsUI();
    } else {
      creditsHoldTimer = window.setTimeout(() => {
        if (creditsTouchActive && !creditsTouchMoved) {
          creditsHoldPaused = true;
          updateCreditsControlsUI();
        }
      }, 160);
    }
  });

  creditsViewport.addEventListener("pointermove", (e) => {
    if (!creditsTouchActive || !creditsOpen || creditsPhase !== "rolling" || reducedMotion) return;
    const dy = e.clientY - creditsTouchStartY;
    if (Math.abs(dy) > 4) {
      creditsTouchMoved = true;
      if (creditsHoldTimer) {
        window.clearTimeout(creditsHoldTimer);
        creditsHoldTimer = null;
      }
      if (creditsHoldPaused && e.pointerType !== "mouse") {
        creditsHoldPaused = false;
        updateCreditsControlsUI();
      }
      creditsY += dy;
      creditsTouchStartY = e.clientY;
      if (creditsY > creditsStartY) creditsY = creditsStartY;
      if (creditsY <= creditsEndY) {
        creditsY = creditsEndY;
        applyCreditsTransform();
        creditsTouchActive = false;
        enterInterludeHold();
        return;
      }
      applyCreditsTransform();
    }
  });

  function releaseCreditsPointer() {
    creditsTouchActive = false;
    if (creditsHoldTimer) {
      window.clearTimeout(creditsHoldTimer);
      creditsHoldTimer = null;
    }
    if (creditsHoldPaused) {
      creditsHoldPaused = false;
      updateCreditsControlsUI();
    }
  }

  creditsViewport.addEventListener("pointerup", releaseCreditsPointer);
  creditsViewport.addEventListener("pointercancel", releaseCreditsPointer);

  window.addEventListener("keydown", (e) => {
    if (creditsOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCredits();
      } else if ((e.key === " " || e.code === "Space") && creditsPhase === "rolling" && !reducedMotion) {
        if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
        e.preventDefault();
        toggleCreditsPause();
      }
      return;
    }
    if (e.key === "Escape") {
      if (isOpen) closeDetail();
      else if (letterDialog.classList.contains("is-visible")) closeSheet(letterDialog);
      else if (indexDialog.classList.contains("is-visible")) closeSheet(indexDialog);
      return;
    }
    if (isAnyDialogOpen) return;
    if (e.key === "ArrowLeft") { T = clampT(Math.round(T) - 1); updateNavArrows(); }
    else if (e.key === "ArrowRight") { T = clampT(Math.round(T) + 1); updateNavArrows(); }
    else if (e.key === "Enter" && document.activeElement === document.body) openDetail();
  });

  window.addEventListener("resize", () => {
    if (creditsOpen && creditsPhase === "rolling" && !reducedMotion) {
      measureCreditsMetrics();
      if (creditsY > creditsStartY) creditsY = creditsStartY;
      applyCreditsTransform();
    }
  });

  /* ----------------------------------------------------------------
     11. BACKGROUND MUSIC (RAK: bgm-rak.mp3 | KREDIT: bgm-kredit.mp3)
  ---------------------------------------------------------------- */
  const btnToggleMusic = document.getElementById("btnToggleMusic");
  const BGM_SHELF_SRC = "asset/bgm-rak.mp3";
  const BGM_CREDITS_SRC = "asset/bgm-kredit.mp3";
  const BGM_SHELF_VOL = 0.42;
  const BGM_CREDITS_VOL = 0.50;

  const shelfAudio = new Audio(BGM_SHELF_SRC);
  shelfAudio.loop = true;
  shelfAudio.preload = "auto";
  shelfAudio.volume = 0;

  const creditsAudio = new Audio(BGM_CREDITS_SRC);
  creditsAudio.loop = true;
  creditsAudio.preload = "auto";
  creditsAudio.volume = 0;

  let musicAvailable = true;
  let creditsMusicAvailable = true;
  let musicUserEnabled = false;
  let musicMutedByUser = false;
  const fadeRafs = new WeakMap();

  shelfAudio.addEventListener("error", () => {
    musicAvailable = false;
    btnToggleMusic.textContent = "MUSIK: OFF";
    btnToggleMusic.classList.remove("is-playing");
    btnToggleMusic.setAttribute("aria-pressed", "false");
    btnToggleMusic.title = "File asset/bgm-rak.mp3 belum ditemukan. Taruh lagu Laufey - Valentine di asset/bgm-rak.mp3 lalu refresh.";
  });

  creditsAudio.addEventListener("error", () => {
    creditsMusicAvailable = false;
  });

  function updateMusicBtn() {
    const playing = musicUserEnabled && !musicMutedByUser && !shelfAudio.paused;
    btnToggleMusic.textContent = playing ? "MUSIK: ON" : "MUSIK: OFF";
    btnToggleMusic.classList.toggle("is-playing", playing);
    btnToggleMusic.setAttribute("aria-pressed", String(playing));
  }

  function fadeAudioVolume(audioEl, targetVol, durationMs, onDone) {
    const prevRaf = fadeRafs.get(audioEl);
    if (prevRaf) {
      cancelAnimationFrame(prevRaf);
      fadeRafs.delete(audioEl);
    }
    const startVol = audioEl.volume;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t * t * (3 - 2 * t);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
      if (t < 1) {
        fadeRafs.set(audioEl, requestAnimationFrame(step));
      } else {
        fadeRafs.delete(audioEl);
        if (typeof onDone === "function") onDone();
      }
    }
    fadeRafs.set(audioEl, requestAnimationFrame(step));
  }

  function fadeShelfMusicIn() {
    if (!musicAvailable || creditsOpen) return;
    const playPromise = shelfAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          musicUserEnabled = true;
          updateMusicBtn();
          fadeAudioVolume(shelfAudio, BGM_SHELF_VOL, 900);
        })
        .catch(() => {
          updateMusicBtn();
        });
    }
  }

  function fadeShelfMusicOut() {
    if (shelfAudio.paused) return;
    fadeAudioVolume(shelfAudio, 0, 700, () => {
      shelfAudio.pause();
      updateMusicBtn();
    });
  }

  function fadeCreditsMusicIn(restart = false) {
    if (!creditsMusicAvailable || !creditsOpen) return;
    if (restart) {
      try { creditsAudio.currentTime = 0; } catch (_) { }
    }
    creditsAudio.volume = 0;
    const playPromise = creditsAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          fadeAudioVolume(creditsAudio, BGM_CREDITS_VOL, 1200);
        })
        .catch(() => { });
    }
  }

  function fadeCreditsMusicOut() {
    if (creditsAudio.paused) return;
    fadeAudioVolume(creditsAudio, 0, 700, () => {
      creditsAudio.pause();
    });
  }

  btnToggleMusic.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!musicAvailable) return;
    if (shelfAudio.paused || musicMutedByUser) {
      musicMutedByUser = false;
      musicUserEnabled = true;
      fadeShelfMusicIn();
    } else {
      musicMutedByUser = true;
      fadeShelfMusicOut();
    }
  });

  // Softly try to start shelf music on first user gesture (unless muted)
  function tryStartMusicOnce(e) {
    if (e.target && e.target.closest && e.target.closest("#btnToggleMusic")) return;
    if (musicMutedByUser || creditsOpen || !musicAvailable) return;
    if (!musicUserEnabled) {
      fadeShelfMusicIn();
    }
  }
  window.addEventListener("pointerdown", tryStartMusicOnce, { once: true, passive: true });
  window.addEventListener("keydown", tryStartMusicOnce, { once: true, passive: true });

  /* ----------------------------------------------------------------
     12. WARM FLOATING DUST MOTES (BACKGROUND ATMOSPHERE)
  ---------------------------------------------------------------- */
  const dustCanvas = document.getElementById("bgDust");
  if (dustCanvas && !reducedMotion) {
    const ctx = dustCanvas.getContext("2d");
    let dw = 0, dh = 0;
    const dustCount = 46;
    const motes = [];

    function resizeDust() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dw = window.innerWidth;
      dh = window.innerHeight;
      dustCanvas.width = Math.floor(dw * dpr);
      dustCanvas.height = Math.floor(dh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createMote(randomY = true) {
      return {
        x: Math.random() * dw,
        y: randomY ? Math.random() * dh : dh + 10,
        r: 0.7 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 9,
        vy: -(4 + Math.random() * 10),
        alpha: 0.08 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2
      };
    }

    resizeDust();
    for (let i = 0; i < dustCount; i++) motes.push(createMote(true));
    window.addEventListener("resize", resizeDust);

    let dustLast = performance.now();
    function tickDust(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - dustLast) / 1000));
      dustLast = now;

      if (!creditsOpen) {
        ctx.clearRect(0, 0, dw, dh);
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.phase += dt * 0.8;
          m.x += (m.vx + Math.sin(m.phase) * 3.5) * dt;
          m.y += m.vy * dt;

          if (m.y < -12 || m.x < -20 || m.x > dw + 20) {
            motes[i] = createMote(false);
            continue;
          }

          // Slightly brighter near the warm center-top lamp area
          const dx = (m.x - dw * 0.5) / (dw * 0.42);
          const dy = (m.y - dh * 0.44) / (dh * 0.42);
          const glowBoost = Math.max(0.35, 1.15 - Math.sqrt(dx * dx + dy * dy));
          const a = Math.min(0.45, m.alpha * glowBoost);

          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 224, 196, ${a.toFixed(3)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tickDust);
    }
    requestAnimationFrame(tickDust);
  }

  CHAPTERS.forEach((_, idx) => {
    probeAssetPhoto(idx);
    probeCreditsOverridePhoto(idx);
  });
  window.addEventListener("resize", measure);
  measure();
  requestAnimationFrame(tick);
})();
